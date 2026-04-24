import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  decimal,
  boolean,
  bigint,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  balance: decimal("balance", { precision: 18, scale: 8 }).default("0").notNull(),
  affiliateCode: varchar("affiliateCode", { length: 20 }).unique(),
  affiliateEarnings: decimal("affiliateEarnings", { precision: 18, scale: 8 }).default("0").notNull(),
  totalWagered: decimal("totalWagered", { precision: 18, scale: 8 }).default("0").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const mm2Items = mysqlTable("mm2_items", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  image: varchar("image", { length: 500 }).notNull(),
  rarity: mysqlEnum("rarity", ["common", "uncommon", "rare", "legendary", "godly", "ancient", "chromatic"]).notNull(),
  value: decimal("value", { precision: 12, scale: 2 }).notNull(),
  type: mysqlEnum("type", ["knife", "gun", "misc"]).default("knife").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MM2Item = typeof mm2Items.$inferSelect;

export const userInventory = mysqlTable("user_inventory", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  acquiredAt: timestamp("acquiredAt").defaultNow().notNull(),
  isListed: boolean("isListed").default(false).notNull(),
});

export const coinflipGames = mysqlTable("coinflip_games", {
  id: serial("id").primaryKey(),
  creatorId: bigint("creatorId", { mode: "number", unsigned: true }).notNull(),
  joinerId: bigint("joinerId", { mode: "number", unsigned: true }),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  value: decimal("value", { precision: 12, scale: 2 }).notNull(),
  side: mysqlEnum("side", ["heads", "tails"]).notNull(),
  winnerId: bigint("winnerId", { mode: "number", unsigned: true }),
  status: mysqlEnum("status", ["waiting", "active", "completed", "cancelled"]).default("waiting").notNull(),
  result: mysqlEnum("result", ["heads", "tails"]),
  serverSeed: varchar("serverSeed", { length: 255 }),
  clientSeed: varchar("clientSeed", { length: 255 }),
  nonce: int("nonce").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
});

export const jackpotGames = mysqlTable("jackpot_games", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  minValue: decimal("minValue", { precision: 12, scale: 2 }).notNull(),
  maxValue: decimal("maxValue", { precision: 12, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["waiting", "rolling", "completed"]).default("waiting").notNull(),
  winnerId: bigint("winnerId", { mode: "number", unsigned: true }),
  totalValue: decimal("totalValue", { precision: 12, scale: 2 }).default("0").notNull(),
  serverSeed: varchar("serverSeed", { length: 255 }),
  timerSeconds: int("timerSeconds").default(120).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
});

export const jackpotEntries = mysqlTable("jackpot_entries", {
  id: serial("id").primaryKey(),
  jackpotId: bigint("jackpotId", { mode: "number", unsigned: true }).notNull(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  value: decimal("value", { precision: 12, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const upgraderBets = mysqlTable("upgrader_bets", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  targetItemId: bigint("targetItemId", { mode: "number", unsigned: true }).notNull(),
  chance: decimal("chance", { precision: 5, scale: 2 }).notNull(),
  won: boolean("won"),
  status: mysqlEnum("status", ["pending", "won", "lost"]).default("pending").notNull(),
  serverSeed: varchar("serverSeed", { length: 255 }),
  clientSeed: varchar("clientSeed", { length: 255 }),
  nonce: int("nonce").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const rouletteBets = mysqlTable("roulette_bets", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
  betType: mysqlEnum("betType", ["red", "black", "green", "even", "odd", "number"]).notNull(),
  betNumber: int("betNumber"),
  result: int("result"),
  won: boolean("won"),
  payout: decimal("payout", { precision: 18, scale: 8 }).default("0"),
  serverSeed: varchar("serverSeed", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const crashGames = mysqlTable("crash_games", {
  id: serial("id").primaryKey(),
  multiplier: decimal("multiplier", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["waiting", "active", "crashed"]).default("waiting").notNull(),
  serverSeed: varchar("serverSeed", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
});

export const crashBets = mysqlTable("crash_bets", {
  id: serial("id").primaryKey(),
  gameId: bigint("gameId", { mode: "number", unsigned: true }).notNull(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
  autoCashout: decimal("autoCashout", { precision: 10, scale: 2 }),
  cashedOutAt: decimal("cashedOutAt", { precision: 10, scale: 2 }),
  won: boolean("won").default(false),
  payout: decimal("payout", { precision: 18, scale: 8 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const marketplaceListings = mysqlTable("marketplace_listings", {
  id: serial("id").primaryKey(),
  sellerId: bigint("sellerId", { mode: "number", unsigned: true }).notNull(),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  price: decimal("price", { precision: 18, scale: 8 }).notNull(),
  currency: mysqlEnum("currency", ["usd", "btc", "eth", "ltc"]).default("usd").notNull(),
  status: mysqlEnum("status", ["active", "sold", "cancelled"]).default("active").notNull(),
  buyerId: bigint("buyerId", { mode: "number", unsigned: true }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  soldAt: timestamp("soldAt"),
});

export const transactions = mysqlTable("transactions", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  type: mysqlEnum("type", ["deposit", "withdraw"]).notNull(),
  currency: mysqlEnum("currency", ["btc", "eth", "ltc", "usdt"]).notNull(),
  amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "cancelled"]).default("pending").notNull(),
  txHash: varchar("txHash", { length: 255 }),
  address: varchar("address", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export const mm2Trades = mysqlTable("mm2_trades", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  type: mysqlEnum("type", ["deposit", "withdraw"]).notNull(),
  itemId: bigint("itemId", { mode: "number", unsigned: true }).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "cancelled"]).default("pending").notNull(),
  botName: varchar("botName", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export const chatMessages = mysqlTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const races = mysqlTable("races", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  prizePool: decimal("prizePool", { precision: 18, scale: 8 }).default("0").notNull(),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate").notNull(),
  status: mysqlEnum("status", ["upcoming", "active", "completed"]).default("upcoming").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const raceEntries = mysqlTable("race_entries", {
  id: serial("id").primaryKey(),
  raceId: bigint("raceId", { mode: "number", unsigned: true }).notNull(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  wagered: decimal("wagered", { precision: 18, scale: 8 }).default("0").notNull(),
  rank: int("rank"),
  prize: decimal("prize", { precision: 18, scale: 8 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
