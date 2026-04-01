import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, numeric, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull().default(""),
  lastName: text("last_name").notNull().default(""),
  password: text("password").notNull(),
});

export const transactionTypeEnum = pgEnum("transaction_type", ["Credit", "Debit", "Personal"]);
export const transactionStatusEnum = pgEnum("transaction_status", ["Completed", "Pending", "Failed"]);

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  sub: text("sub").notNull().default(""),
  type: transactionTypeEnum("type").notNull().default("Debit"),
  status: transactionStatusEnum("status").notNull().default("Completed"),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  icon: text("icon").notNull().default("👤"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const cardNetworkEnum = pgEnum("card_network", ["Visa", "Mastercard"]);
export const cardTypeEnum = pgEnum("card_type", ["virtual", "physical"]);

export const cards = pgTable("cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  label: text("label").notNull().default("Personal Card"),
  lastFour: varchar("last_four", { length: 4 }).notNull(),
  expiry: varchar("expiry", { length: 7 }).notNull(),
  network: cardNetworkEnum("network").notNull().default("Visa"),
  cardType: cardTypeEnum("card_type").notNull().default("physical"),
  balance: numeric("balance", { precision: 12, scale: 2 }).notNull().default("0"),
  isLocked: boolean("is_locked").notNull().default(false),
  color: text("color").notNull().default("#3328bf"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  firstName: true,
  lastName: true,
  password: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).pick({
  userId: true,
  name: true,
  sub: true,
  type: true,
  status: true,
  amount: true,
  icon: true,
});

export const insertCardSchema = createInsertSchema(cards).pick({
  userId: true,
  label: true,
  lastFour: true,
  expiry: true,
  network: true,
  cardType: true,
  balance: true,
  color: true,
});

export const loginSchema = z.object({
  usernameOrEmail: z.string().min(1, "Username or email is required"),
  password: z.string().min(1, "Password is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LoginInput = z.infer<typeof loginSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Card = typeof cards.$inferSelect;
export type InsertCard = z.infer<typeof insertCardSchema>;
