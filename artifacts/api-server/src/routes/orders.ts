import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable, sellersTable, productsTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import {
  ListOrdersQueryParams,
  CreateOrderBody,
  GetOrderParams,
  UpdateOrderStatusParams,
  UpdateOrderStatusBody,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const parsed = ListOrdersQueryParams.safeParse(req.query);
  const params = parsed.success ? parsed.data : {};

  const limit = params.limit ?? 20;
  const offset = params.offset ?? 0;

  const conditions = [];
  if (params.seller_id) conditions.push(eq(ordersTable.sellerId, params.seller_id));
  if (params.buyer_email) conditions.push(eq(ordersTable.buyerEmail, params.buyer_email));
  if (params.status) conditions.push(eq(ordersTable.status, params.status));

  const orders = await db.select().from(ordersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .limit(limit)
    .offset(offset)
    .orderBy(sql`${ordersTable.createdAt} DESC`);

  const total = await db.select({ count: sql<number>`count(*)` }).from(ordersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);

  const sellerIds = [...new Set(orders.map((o) => o.sellerId))];
  const productIds = [...new Set(orders.map((o) => o.productId))];

  const [sellers, products] = await Promise.all([
    sellerIds.length > 0 ? db.select().from(sellersTable) : Promise.resolve([]),
    productIds.length > 0 ? db.select().from(productsTable) : Promise.resolve([]),
  ]);

  const sellerMap = new Map(sellers.map((s) => [s.id, s]));
  const productMap = new Map(products.map((p) => [p.id, p]));

  const enriched = orders.map((o) => ({
    ...o,
    totalAmount: Number(o.totalAmount),
    sellerName: sellerMap.get(o.sellerId)?.storeName ?? "Unknown",
    productName: productMap.get(o.productId)?.name ?? "Unknown",
  }));

  return res.json({ orders: enriched, total: Number(total[0]?.count ?? 0) });
});

router.post("/", async (req, res) => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const data = parsed.data;
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, data.productId)).limit(1);
  const totalAmount = product ? Number(product.price) * data.quantity : 0;

  const [order] = await db.insert(ordersTable).values({
    buyerName: data.buyerName,
    buyerEmail: data.buyerEmail,
    sellerId: data.sellerId,
    productId: data.productId,
    quantity: data.quantity,
    totalAmount: String(totalAmount),
    deliveryAddress: data.deliveryAddress,
    status: "pending",
    trackingId: `TRK${Date.now()}`,
  }).returning();

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, order.sellerId)).limit(1);

  return res.status(201).json({
    ...order,
    totalAmount: Number(order.totalAmount),
    sellerName: seller?.storeName ?? "Unknown",
    productName: product?.name ?? "Unknown",
  });
});

router.get("/:id", async (req, res) => {
  const parsed = GetOrderParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, parsed.data.id)).limit(1);
  if (!order) return res.status(404).json({ error: "Not found" });

  const [seller, product] = await Promise.all([
    db.select().from(sellersTable).where(eq(sellersTable.id, order.sellerId)).limit(1),
    db.select().from(productsTable).where(eq(productsTable.id, order.productId)).limit(1),
  ]);

  return res.json({
    ...order,
    totalAmount: Number(order.totalAmount),
    sellerName: seller[0]?.storeName ?? "Unknown",
    productName: product[0]?.name ?? "Unknown",
  });
});

router.patch("/:id", async (req, res) => {
  const idParsed = UpdateOrderStatusParams.safeParse({ id: Number(req.params.id) });
  const bodyParsed = UpdateOrderStatusBody.safeParse(req.body);
  if (!idParsed.success || !bodyParsed.success) return res.status(400).json({ error: "Invalid" });

  const [order] = await db.update(ordersTable)
    .set({ status: bodyParsed.data.status, updatedAt: new Date() })
    .where(eq(ordersTable.id, idParsed.data.id))
    .returning();

  if (!order) return res.status(404).json({ error: "Not found" });

  const [seller, product] = await Promise.all([
    db.select().from(sellersTable).where(eq(sellersTable.id, order.sellerId)).limit(1),
    db.select().from(productsTable).where(eq(productsTable.id, order.productId)).limit(1),
  ]);

  return res.json({
    ...order,
    totalAmount: Number(order.totalAmount),
    sellerName: seller[0]?.storeName ?? "Unknown",
    productName: product[0]?.name ?? "Unknown",
  });
});

export default router;
