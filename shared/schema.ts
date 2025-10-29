import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const architecturalDrawings = pgTable("architectural_drawings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  style: text("style").notNull(),
  bedrooms: integer("bedrooms").notNull(),
  bathrooms: integer("bathrooms").notNull(),
  additionalRooms: text("additional_rooms").array().notNull().default(sql`ARRAY[]::text[]`),
  colorScheme: text("color_scheme").notNull(),
  specialFeatures: text("special_features").array().notNull().default(sql`ARRAY[]::text[]`),
  viewType: text("view_type").notNull(),
  imageUrl: text("image_url").notNull(),
  prompt: text("prompt").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertDrawingSchema = createInsertSchema(architecturalDrawings).omit({
  id: true,
  createdAt: true,
});

export const generateDrawingRequestSchema = createInsertSchema(architecturalDrawings).omit({
  id: true,
  createdAt: true,
  imageUrl: true,
  prompt: true,
});

export type InsertDrawing = z.infer<typeof insertDrawingSchema>;
export type GenerateDrawingRequest = z.infer<typeof generateDrawingRequestSchema>;
export type Drawing = typeof architecturalDrawings.$inferSelect;
