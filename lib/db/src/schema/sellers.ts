import { pgTable, serial, text, integer, numeric, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sellersTable = pgTable("sellers", {
  id: serial("id").primaryKey(),
  storeName: text("store_name").notNull(),
  description: text("description"),
  ownerName: text("owner_name").notNull(),
  email: text("email").notNull().unique(),
  logoUrl: text("logo_url"),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("4.5"),
  totalSales: integer("total_sales").notNull().default(0),
  isVerified: boolean("is_verified").notNull().default(false),
  categories: text("categories").notNull().default("[]"),
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
});

export const insertSellerSchema = createInsertSchema(sellersTable).omit({ id: true });
export type InsertSeller = z.infer<typeof insertSellerSchema>;
export type Seller = typeof sellersTable.$inferSelect;
