# SageVault — Fintech Platform

## Overview
A premium fintech web platform with a public landing page and a full user dashboard. Built with React + Vite (frontend) and Express + TypeScript (backend).

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS, Recharts, Radix UI, Wouter (routing)
- **Backend**: Express.js, TypeScript, tsx
- **Database**: PostgreSQL via Replit built-in DB, Drizzle ORM
- **Auth**: Username/email + password (SHA-256 hashed, salted), stored in localStorage via UserContext

## Architecture
- `client/` — React SPA served via Vite dev server in dev, Express static in prod
- `server/` — Express API server (port 5000, listens on 0.0.0.0)
- `shared/schema.ts` — Drizzle ORM schema shared between client and server
- `server/db.ts` — PostgreSQL connection via node-postgres pool
- `server/storage.ts` — DrizzleStorage implements IStorage interface for all DB operations
- `server/routes.ts` — REST API routes

## Database Tables
- **users** — id (uuid), username, email, firstName, lastName, password (hashed)
- **transactions** — id, userId (FK), name, sub, type (Credit/Debit/Personal), status (Completed/Pending/Failed), amount (numeric), icon, createdAt
- **cards** — id, userId (FK), label, lastFour, expiry, network (Visa/Mastercard), balance, isLocked, color, createdAt

## API Endpoints
- `POST /api/auth/register` — create user + seed sample data
- `POST /api/auth/login` — authenticate user + seed if needed
- `GET  /api/transactions/:userId` — list user's transactions (newest first)
- `POST /api/transactions` — create a transaction
- `GET  /api/cards/:userId` — list user's cards
- `POST /api/cards` — create a card
- `PATCH /api/cards/:cardId/lock` — toggle card lock state

## Seeding
On first login/register, `seedUserData(userId)` auto-inserts 8 sample transactions and 2 cards if none exist.

## Brand
- Primary: `#3328bf`, Accent: `#6600ff`, Dark BG: `#0d0d1a`

## Key Commands
- `npm run dev` — start dev server
- `npm run db:push` — sync schema to database
- `npm run build` — production build
