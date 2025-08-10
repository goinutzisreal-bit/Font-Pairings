import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const fontPairings = pgTable("font_pairings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  heading: json("heading").$type<{
    name: string;
    family: string;
    category: string;
  }>().notNull(),
  subheading: json("subheading").$type<{
    name: string;
    family: string;
    category: string;
  }>().notNull(),
  body: json("body").$type<{
    name: string;
    family: string;
    category: string;
  }>().notNull(),
  description: text("description").notNull(),
});

export const insertFontPairingSchema = createInsertSchema(fontPairings).omit({
  id: true,
});

export type InsertFontPairing = z.infer<typeof insertFontPairingSchema>;
export type FontPairing = typeof fontPairings.$inferSelect;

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
