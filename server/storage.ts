import { eq, desc } from "drizzle-orm";
import { db } from "./db";
import {
  users, transactions, cards,
  type User, type InsertUser,
  type Transaction, type InsertTransaction,
  type Card, type InsertCard,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getTransactions(userId: string): Promise<Transaction[]>;
  createTransaction(tx: InsertTransaction): Promise<Transaction>;

  getCards(userId: string): Promise<Card[]>;
  createCard(card: InsertCard): Promise<Card>;
  updateCardLock(cardId: string, isLocked: boolean): Promise<Card | undefined>;
}

export class DrizzleStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getTransactions(userId: string): Promise<Transaction[]> {
    return db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async createTransaction(tx: InsertTransaction): Promise<Transaction> {
    const [created] = await db.insert(transactions).values(tx).returning();
    return created;
  }

  async getCards(userId: string): Promise<Card[]> {
    return db.select().from(cards).where(eq(cards.userId, userId)).orderBy(cards.createdAt);
  }

  async createCard(card: InsertCard): Promise<Card> {
    const [created] = await db.insert(cards).values(card).returning();
    return created;
  }

  async updateCardLock(cardId: string, isLocked: boolean): Promise<Card | undefined> {
    const [updated] = await db
      .update(cards)
      .set({ isLocked })
      .where(eq(cards.id, cardId))
      .returning();
    return updated;
  }
}

export const storage = new DrizzleStorage();

export async function seedUserData(userId: string): Promise<void> {
  const existing = await db.select().from(transactions).where(eq(transactions.userId, userId));
  if (existing.length > 0) return;

  const sampleTransactions: InsertTransaction[] = [
    { userId, name: "Transfer from Alex", sub: "Invoice payment", type: "Credit", status: "Completed", amount: "-1299.00", icon: "👤" },
    { userId, name: "Salary Deposit", sub: "October payroll", type: "Debit", status: "Completed", amount: "4500.00", icon: "💰" },
    { userId, name: "Monthly Subscription", sub: "Design software", type: "Debit", status: "Completed", amount: "-14.99", icon: "📱" },
    { userId, name: "Dana Airlines", sub: "Conference travel", type: "Credit", status: "Completed", amount: "-680.00", icon: "✈️" },
    { userId, name: "Cash Withdrawal", sub: "ATM withdrawal", type: "Personal", status: "Failed", amount: "-200.00", icon: "🏧" },
    { userId, name: "Grocery Store", sub: "Food & Essentials", type: "Debit", status: "Completed", amount: "-87.50", icon: "🛒" },
    { userId, name: "Client Payment", sub: "Freelance project", type: "Debit", status: "Pending", amount: "3200.00", icon: "💼" },
    { userId, name: "Netflix", sub: "Monthly subscription", type: "Debit", status: "Completed", amount: "-15.99", icon: "🎬" },
  ];

  await db.insert(transactions).values(sampleTransactions);

  const existingCards = await db.select().from(cards).where(eq(cards.userId, userId));
  if (existingCards.length === 0) {
    await db.insert(cards).values([
      { userId, label: "Personal Card", lastFour: "4589", expiry: "08/28", network: "Visa", cardType: "physical", balance: "12480.00", color: "#3328bf" },
      { userId, label: "Virtual Card", lastFour: "1290", expiry: "11/26", network: "Mastercard", cardType: "virtual", balance: "3200.00", color: "#6600ff" },
    ]);
  }
}
