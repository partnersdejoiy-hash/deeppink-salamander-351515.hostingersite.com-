import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable, sellersTable } from "@workspace/db";
import { eq, ilike, and, sql } from "drizzle-orm";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  const params = parsed.success ? parsed.data : {};

  const conditions = [];
  if (params.category) conditions.push(eq(productsTable.category, params.category));
  if (params.section) conditions.push(eq(productsTable.section, params.section));
  if (params.seller_id) conditions.push(eq(productsTable.sellerId, params.seller_id));
  if (params.search) conditions.push(ilike(productsTable.name, `%${params.search}%`));

  const limit = params.limit ?? 20;
  const offset = params.offset ?? 0;

  const [products, sellers] = await Promise.all([
    db.select().from(productsTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .limit(limit)
      .offset(offset)
      .orderBy(sql`${productsTable.createdAt} DESC`),
    db.select().from(sellersTable),
  ]);

  const sellerMap = new Map(sellers.map((s) => [s.id, s]));

  const total = await db
    .select({ count: sql<number>`count(*)` })
    .from(productsTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);

  const enriched = products.map((p) => {
    const seller = sellerMap.get(p.sellerId);
    return {
      ...p,
      price: Number(p.price),
      originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
      rating: Number(p.rating),
      sellerName: seller?.storeName ?? "Unknown Seller",
      sellerRating: seller ? Number(seller.rating) : 4.0,
    };
  });

  return res.json({ products: enriched, total: Number(total[0]?.count ?? 0) });
});

router.post("/", async (req, res) => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const data = parsed.data;
  const [product] = await db.insert(productsTable).values({
    name: data.name,
    description: data.description,
    price: String(data.price),
    originalPrice: data.originalPrice ? String(data.originalPrice) : null,
    imageUrl: data.imageUrl ?? "",
    category: data.category,
    sellerId: data.sellerId,
    deliveryType: data.deliveryType,
    inStock: data.inStock ?? true,
    isDigital: data.isDigital ?? false,
    section: data.section ?? null,
  }).returning();

  const seller = await db.select().from(sellersTable).where(eq(sellersTable.id, product.sellerId)).limit(1);

  return res.status(201).json({
    ...product,
    price: Number(product.price),
    originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
    rating: Number(product.rating),
    sellerName: seller[0]?.storeName ?? "Unknown Seller",
    sellerRating: seller[0] ? Number(seller[0].rating) : 4.0,
  });
});

router.get("/stats/summary", async (_req, res) => {
  const [total, trending, newArrivals, digital, byCat] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(productsTable),
    db.select({ count: sql<number>`count(*)` }).from(productsTable).where(eq(productsTable.section, "trending")),
    db.select({ count: sql<number>`count(*)` }).from(productsTable).where(eq(productsTable.section, "new_arrivals")),
    db.select({ count: sql<number>`count(*)` }).from(productsTable).where(eq(productsTable.isDigital, true)),
    db.select({ category: productsTable.category, count: sql<number>`count(*)` })
      .from(productsTable)
      .groupBy(productsTable.category),
  ]);

  return res.json({
    totalProducts: Number(total[0]?.count ?? 0),
    trending: Number(trending[0]?.count ?? 0),
    newArrivals: Number(newArrivals[0]?.count ?? 0),
    digital: Number(digital[0]?.count ?? 0),
    categories: byCat.map((c) => ({ name: c.category, count: Number(c.count) })),
  });
});

router.get("/:id", async (req, res) => {
  const parsed = GetProductParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, parsed.data.id)).limit(1);
  if (!product) return res.status(404).json({ error: "Not found" });

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, product.sellerId)).limit(1);

  return res.json({
    ...product,
    price: Number(product.price),
    originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
    rating: Number(product.rating),
    sellerName: seller?.storeName ?? "Unknown Seller",
    sellerRating: seller ? Number(seller.rating) : 4.0,
  });
});

router.put("/:id", async (req, res) => {
  const idParsed = UpdateProductParams.safeParse({ id: Number(req.params.id) });
  const bodyParsed = UpdateProductBody.safeParse(req.body);
  if (!idParsed.success || !bodyParsed.success) return res.status(400).json({ error: "Invalid" });

  const data = bodyParsed.data;
  const [product] = await db.update(productsTable).set({
    name: data.name,
    description: data.description,
    price: data.price ? String(data.price) : undefined,
    originalPrice: data.originalPrice ? String(data.originalPrice) : undefined,
    imageUrl: data.imageUrl,
    category: data.category,
    deliveryType: data.deliveryType,
    inStock: data.inStock,
    isDigital: data.isDigital,
    section: data.section ?? null,
  }).where(eq(productsTable.id, idParsed.data.id)).returning();

  if (!product) return res.status(404).json({ error: "Not found" });

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, product.sellerId)).limit(1);
  return res.json({
    ...product,
    price: Number(product.price),
    rating: Number(product.rating),
    sellerName: seller?.storeName ?? "Unknown Seller",
    sellerRating: seller ? Number(seller.rating) : 4.0,
  });
});

router.delete("/:id", async (req, res) => {
  const parsed = DeleteProductParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  await db.delete(productsTable).where(eq(productsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
