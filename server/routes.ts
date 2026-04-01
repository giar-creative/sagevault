import type { Express } from "express";
import { createServer, type Server } from "http";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { storage, seedUserData } from "./storage";
import { insertUserSchema, loginSchema, insertTransactionSchema, insertCardSchema } from "@shared/schema";

function hashPassword(password: string, salt: string): string {
  return createHash("sha256").update(`${password}:${salt}`).digest("hex");
}

function createSalt(): string {
  return randomBytes(16).toString("hex");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register (Sign Up)
  app.post("/api/auth/register", async (req, res) => {
    const result = insertUserSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid input", errors: result.error.flatten() });
    }

    const { username, email, firstName, lastName, password } = result.data;

    const existingByUsername = await storage.getUserByUsername(username);
    if (existingByUsername) {
      return res.status(409).json({ message: "Username already taken" });
    }

    const existingByEmail = await storage.getUserByEmail(email);
    if (existingByEmail) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const salt = createSalt();
    const hashedPassword = `${salt}:${hashPassword(password, salt)}`;

    const user = await storage.createUser({
      username,
      email,
      firstName,
      lastName,
      password: hashedPassword,
    });

    await seedUserData(user.id);

    return res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });
  });

  // Login
  app.post("/api/auth/login", async (req, res) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const { usernameOrEmail, password } = result.data;

    let user = await storage.getUserByUsername(usernameOrEmail);
    if (!user) {
      user = await storage.getUserByEmail(usernameOrEmail);
    }

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const [salt, storedHash] = user.password.split(":");
    const inputHash = hashPassword(password, salt);

    const storedBuf = Buffer.from(storedHash, "hex");
    const inputBuf = Buffer.from(inputHash, "hex");

    const match = storedBuf.length === inputBuf.length && timingSafeEqual(storedBuf, inputBuf);

    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    await seedUserData(user.id);

    return res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });
  });

  // Get transactions for a user
  app.get("/api/transactions/:userId", async (req, res) => {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "userId required" });
    const txs = await storage.getTransactions(userId);
    return res.json(txs);
  });

  // Create a transaction
  app.post("/api/transactions", async (req, res) => {
    const result = insertTransactionSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid input", errors: result.error.flatten() });
    }
    const tx = await storage.createTransaction(result.data);
    return res.status(201).json(tx);
  });

  // Get cards for a user
  app.get("/api/cards/:userId", async (req, res) => {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "userId required" });
    const userCards = await storage.getCards(userId);
    return res.json(userCards);
  });

  // Create a card
  app.post("/api/cards", async (req, res) => {
    const result = insertCardSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid input", errors: result.error.flatten() });
    }
    const card = await storage.createCard(result.data);
    return res.status(201).json(card);
  });

  // Toggle card lock
  app.patch("/api/cards/:cardId/lock", async (req, res) => {
    const { cardId } = req.params;
    const { isLocked } = req.body;
    if (typeof isLocked !== "boolean") {
      return res.status(400).json({ message: "isLocked must be a boolean" });
    }
    const card = await storage.updateCardLock(cardId, isLocked);
    if (!card) return res.status(404).json({ message: "Card not found" });
    return res.json(card);
  });

  return httpServer;
}
