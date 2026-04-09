import { pgTable, serial, text, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const servicesTable = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  sellerId: integer("seller_id").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  priceType: text("price_type").notNull().default("fixed"),
  imageUrl: text("image_url"),
  deliveryDays: integer("delivery_days").notNull().default(7),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("4.0"),
  reviewCount: integer("review_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertServiceSchema = createInsertSchema(servicesTable).omit({ id: true });
export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof servicesTable.$inferSelect;
