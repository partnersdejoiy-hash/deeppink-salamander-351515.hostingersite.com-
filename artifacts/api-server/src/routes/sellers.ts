import { Router } from "express";
import { db } from "@workspace/db";
import { sellersTable, staffTable, rolesTable, productsTable, ordersTable } from "@workspace/db";
import { eq, ilike, sql } from "drizzle-orm";
import {
  ListSellersQueryParams,
  CreateSellerBody,
  GetSellerParams,
  ListSellerStaffParams,
  AddSellerStaffParams,
  AddSellerStaffBody,
  GetSellerDashboardParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const parsed = ListSellersQueryParams.safeParse(req.query);
  const params = parsed.success ? parsed.data : {};

  const limit = params.limit ?? 20;
  const offset = params.offset ?? 0;

  const conditions = [];
  if (params.search) conditions.push(ilike(sellersTable.storeName, `%${params.search}%`));

  const sellers = await db.select().from(sellersTable).limit(limit).offset(offset);
  const total = await db.select({ count: sql<number>`count(*)` }).from(sellersTable);

  const enriched = sellers.map((s) => ({
    ...s,
    rating: Number(s.rating),
    categories: JSON.parse(s.categories as string ?? "[]"),
  }));

  return res.json({ sellers: enriched, total: Number(total[0]?.count ?? 0) });
});

router.post("/", async (req, res) => {
  const parsed = CreateSellerBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const data = parsed.data;
  const [seller] = await db.insert(sellersTable).values({
    storeName: data.storeName,
    description: data.description,
    ownerName: data.ownerName,
    email: data.email,
    logoUrl: data.logoUrl,
    categories: JSON.stringify(data.categories ?? []),
  }).returning();

  return res.status(201).json({
    ...seller,
    rating: Number(seller.rating),
    categories: JSON.parse(seller.categories as string ?? "[]"),
  });
});

router.get("/:id/dashboard", async (req, res) => {
  const parsed = GetSellerDashboardParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const sellerId = parsed.data.id;

  const [orders, products, totalRevenue] = await Promise.all([
    db.select().from(ordersTable).where(eq(ordersTable.sellerId, sellerId)).limit(5).orderBy(sql`${ordersTable.createdAt} DESC`),
    db.select().from(productsTable).where(eq(productsTable.sellerId, sellerId)).limit(5),
    db.select({ total: sql<number>`sum(total_amount)` }).from(ordersTable).where(eq(ordersTable.sellerId, sellerId)),
  ]);

  const allOrders = await db.select().from(ordersTable).where(eq(ordersTable.sellerId, sellerId));
  const pendingOrders = allOrders.filter((o) => o.status === "pending").length;

  const revenueByMonth = [
    { month: "Oct", revenue: 45000 },
    { month: "Nov", revenue: 62000 },
    { month: "Dec", revenue: 89000 },
    { month: "Jan", revenue: 71000 },
    { month: "Feb", revenue: 95000 },
    { month: "Mar", revenue: 110000 },
  ];

  const seller = await db.select().from(sellersTable).where(eq(sellersTable.id, sellerId)).limit(1);

  return res.json({
    totalRevenue: Number(totalRevenue[0]?.total ?? 0),
    totalOrders: allOrders.length,
    totalProducts: products.length,
    pendingOrders,
    recentOrders: orders.map((o) => ({
      ...o,
      totalAmount: Number(o.totalAmount),
      sellerName: seller[0]?.storeName ?? "Store",
      productName: "Product",
    })),
    revenueByMonth,
    topProducts: products.map((p) => ({
      ...p,
      price: Number(p.price),
      rating: Number(p.rating),
      sellerName: seller[0]?.storeName ?? "Store",
      sellerRating: Number(seller[0]?.rating ?? 4.5),
    })),
  });
});

router.get("/:id/staff", async (req, res) => {
  const parsed = ListSellerStaffParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const staffMembers = await db.select().from(staffTable).where(eq(staffTable.sellerId, parsed.data.id));
  const roles = await db.select().from(rolesTable);
  const roleMap = new Map(roles.map((r) => [r.id, r]));

  const enriched = staffMembers.map((s) => {
    const role = roleMap.get(s.roleId);
    return {
      ...s,
      roleName: role?.name ?? "Viewer",
      permissions: JSON.parse(role?.permissions as string ?? "[]"),
    };
  });

  return res.json({ staff: enriched, total: enriched.length });
});

router.post("/:id/staff", async (req, res) => {
  const idParsed = AddSellerStaffParams.safeParse({ id: Number(req.params.id) });
  const bodyParsed = AddSellerStaffBody.safeParse(req.body);
  if (!idParsed.success || !bodyParsed.success) return res.status(400).json({ error: "Invalid" });

  const data = bodyParsed.data;
  const [member] = await db.insert(staffTable).values({
    sellerId: idParsed.data.id,
    name: data.name,
    email: data.email,
    roleId: data.roleId,
  }).returning();

  const [role] = await db.select().from(rolesTable).where(eq(rolesTable.id, member.roleId)).limit(1);

  return res.status(201).json({
    ...member,
    roleName: role?.name ?? "Viewer",
    permissions: JSON.parse(role?.permissions as string ?? "[]"),
  });
});

router.get("/:id", async (req, res) => {
  const parsed = GetSellerParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) return res.status(400).json({ error: "Invalid id" });

  const [seller] = await db.select().from(sellersTable).where(eq(sellersTable.id, parsed.data.id)).limit(1);
  if (!seller) return res.status(404).json({ error: "Not found" });

  return res.json({
    ...seller,
    rating: Number(seller.rating),
    categories: JSON.parse(seller.categories as string ?? "[]"),
  });
});

export default router;
