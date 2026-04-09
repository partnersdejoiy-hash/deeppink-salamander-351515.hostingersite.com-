import { Router } from "express";
import { db } from "@workspace/db";
import { servicesTable, sellersTable } from "@workspace/db";
import { eq, ilike, and, sql } from "drizzle-orm";
import {
  ListServicesQueryParams,
  CreateServiceBody,
  GetServiceParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const parsed = ListServicesQueryParams.safeParse(req.query);
  const params = parsed.success ? parsed.data : {};

  const limit = params.limit ?? 20;
  const offset = params.offset ?? 0;

  const conditions = [];
  if (params.category) conditions.push(eq(servicesTable.category, params.category));
  if (params.search) conditions.push(ilike(servicesTable.title, `%${params.search}%`));

  const services = await db.select().from(servicesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .limit(limit)
    .offset(offset);

  const total = await db.select({ count: sql<number>`count(*)` }).from(servicesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);

  const sellers = await db.select().from(sellersTable);
  const sellerMap = new Map(sellers.map((s) => [s.id, s]));

  const enriched = services.map((s) => {
    const seller = sellerMap.get(s.sellerId);
    return {
      ...s,
      price: Number(s.price),
      rating: Number(s.rating),
      sellerName: seller?.storeName ?? "Unknown",
      sellerRating: seller ? Number(seller.rating) : 4.0,
    };
  });

  return res.json({ services: enriched, total: Number(total[0]?.count ?? 0) });
});

router.post("/", async (req, res) => {
  const parsed = CreateServiceBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const data = parsed.data;
  const [service] = await db.insert(servicesTable).values({
    title: data.title,
    description: data.description,
    category: data.category,
    sellerId: data.sellerId,
    price: String(data.price),
    priceType: data.priceType,
    imageUrl: data.imageUrl,
    deliveryDays: data.deliveryDays,
  }).returning();

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, service.sellerId)).limit(1);

  return res.status(201).json({
    ...service,
    price: Number(service.price),
    rating: Number(service.rating),
    sellerName: seller?.storeName ?? "Unknown",
    sellerRating: seller ? Number(seller.rating) : 4.0,
  });
});

router.get("/:id", async (req, res) => {
  const parsed = GetServiceParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const [service] = await db.select().from(servicesTable).where(eq(servicesTable.id, parsed.data.id)).limit(1);
  if (!service) return res.status(404).json({ error: "Not found" });

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, service.sellerId)).limit(1);

  return res.json({
    ...service,
    price: Number(service.price),
    rating: Number(service.rating),
    sellerName: seller?.storeName ?? "Unknown",
    sellerRating: seller ? Number(seller.rating) : 4.0,
  });
});

export default router;
