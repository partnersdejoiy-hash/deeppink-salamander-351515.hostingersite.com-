import { Router } from "express";
import { db } from "@workspace/db";
import { sellersTable, productsTable, ordersTable, servicesTable, categoriesTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/stats", async (_req, res) => {
  const [totalSellers, totalProducts, totalOrders, totalServices, activeCategories, gmv, topCategories] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(sellersTable),
    db.select({ count: sql<number>`count(*)` }).from(productsTable),
    db.select({ count: sql<number>`count(*)` }).from(ordersTable),
    db.select({ count: sql<number>`count(*)` }).from(servicesTable),
    db.select({ count: sql<number>`count(*)` }).from(categoriesTable),
    db.select({ total: sql<number>`coalesce(sum(total_amount), 0)` }).from(ordersTable),
    db.select({ name: productsTable.category, count: sql<number>`count(*)` })
      .from(productsTable)
      .groupBy(productsTable.category)
      .orderBy(sql`count(*) DESC`)
      .limit(5),
  ]);

  return res.json({
    totalSellers: Number(totalSellers[0]?.count ?? 0),
    totalProducts: Number(totalProducts[0]?.count ?? 0),
    totalOrders: Number(totalOrders[0]?.count ?? 0),
    totalServices: Number(totalServices[0]?.count ?? 0),
    activeCategories: Number(activeCategories[0]?.count ?? 0),
    gmv: Number(gmv[0]?.total ?? 0),
    topCategories: topCategories.map((c) => ({
      name: c.name,
      count: Number(c.count),
      revenue: Number(c.count) * 1500,
    })),
  });
});

export default router;
