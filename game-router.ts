import { z } from "zod";
import { createRouter, publicQuery, authedQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { eq, desc, sql } from "drizzle-orm";
import {
  coinflipGames,
  jackpotGames,
  jackpotEntries,
  upgraderBets,
  rouletteBets,
  crashGames,
  crashBets,
  marketplaceListings,
  transactions,
  mm2Trades,
  chatMessages,
  mm2Items,
  users,
} from "db/schema";

export const gameRouter = createRouter({
  // Coinflip
  coinflipList: publicQuery.query(async () => {
    const db = getDb();
    const games = await db.select().from(coinflipGames).orderBy(desc(coinflipGames.createdAt)).limit(50);
    return games;
  }),
  coinflipCreate: authedQuery
    .input(z.object({ itemId: z.number(), value: z.number(), side: z.enum(["heads", "tails"]) }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(coinflipGames).values({
        creatorId: ctx.user.id,
        itemId: input.itemId,
        value: String(input.value),
        side: input.side,
        serverSeed: Math.random().toString(36).substring(2),
        status: "waiting",
      });
      return result;
    }),
  coinflipJoin: authedQuery
    .input(z.object({ gameId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      await db
        .update(coinflipGames)
        .set({ joinerId: ctx.user.id, status: "active" })
        .where(eq(coinflipGames.id, input.gameId));
      return { success: true };
    }),

  // Jackpot
  jackpotList: publicQuery.query(async () => {
    const db = getDb();
    const pools = await db.select().from(jackpotGames).orderBy(desc(jackpotGames.createdAt)).limit(20);
    return pools;
  }),
  jackpotJoin: authedQuery
    .input(z.object({ jackpotId: z.number(), itemId: z.number(), value: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      await db.insert(jackpotEntries).values({
        jackpotId: input.jackpotId,
        userId: ctx.user.id,
        itemId: input.itemId,
        value: String(input.value),
      });
      await db
        .update(jackpotGames)
        .set({ totalValue: sql`${jackpotGames.totalValue} + ${input.value}` })
        .where(eq(jackpotGames.id, input.jackpotId));
      return { success: true };
    }),

  // Upgrader
  upgraderCreate: authedQuery
    .input(
      z.object({
        itemId: z.number(),
        targetItemId: z.number(),
        chance: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(upgraderBets).values({
        userId: ctx.user.id,
        itemId: input.itemId,
        targetItemId: input.targetItemId,
        chance: String(input.chance),
        serverSeed: Math.random().toString(36).substring(2),
      });
      return result;
    }),
  upgraderHistory: publicQuery.query(async () => {
    const db = getDb();
    const bets = await db.select().from(upgraderBets).orderBy(desc(upgraderBets.createdAt)).limit(50);
    return bets;
  }),

  // Roulette
  rouletteHistory: publicQuery.query(async () => {
    const db = getDb();
    const spins = await db.select().from(rouletteBets).orderBy(desc(rouletteBets.createdAt)).limit(50);
    return spins;
  }),
  rouletteBet: authedQuery
    .input(
      z.object({
        amount: z.number(),
        betType: z.enum(["red", "black", "green", "even", "odd", "number"]),
        betNumber: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(rouletteBets).values({
        userId: ctx.user.id,
        amount: String(input.amount),
        betType: input.betType,
        betNumber: input.betNumber,
        serverSeed: Math.random().toString(36).substring(2),
      });
      return result;
    }),

  // Crash
  crashHistory: publicQuery.query(async () => {
    const db = getDb();
    const games = await db.select().from(crashGames).orderBy(desc(crashGames.createdAt)).limit(50);
    return games;
  }),
  crashBet: authedQuery
    .input(z.object({ gameId: z.number(), amount: z.number(), autoCashout: z.number().optional() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(crashBets).values({
        gameId: input.gameId,
        userId: ctx.user.id,
        amount: String(input.amount),
        autoCashout: input.autoCashout ? String(input.autoCashout) : null,
      });
      return result;
    }),

  // Marketplace
  marketplaceList: publicQuery.query(async () => {
    const db = getDb();
    const listings = await db
      .select()
      .from(marketplaceListings)
      .where(eq(marketplaceListings.status, "active"))
      .orderBy(desc(marketplaceListings.createdAt))
      .limit(100);
    return listings;
  }),
  marketplaceCreate: authedQuery
    .input(z.object({ itemId: z.number(), price: z.number(), currency: z.enum(["usd", "btc", "eth", "ltc"]) }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(marketplaceListings).values({
        sellerId: ctx.user.id,
        itemId: input.itemId,
        price: String(input.price),
        currency: input.currency,
      });
      return result;
    }),
  marketplaceBuy: authedQuery
    .input(z.object({ listingId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      await db
        .update(marketplaceListings)
        .set({ buyerId: ctx.user.id, status: "sold", soldAt: new Date() })
        .where(eq(marketplaceListings.id, input.listingId));
      return { success: true };
    }),

  // Transactions
  transactionList: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const txs = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, ctx.user.id))
      .orderBy(desc(transactions.createdAt))
      .limit(50);
    return txs;
  }),
  transactionCreate: authedQuery
    .input(z.object({ type: z.enum(["deposit", "withdraw"]), currency: z.enum(["btc", "eth", "ltc", "usdt"]), amount: z.number(), address: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(transactions).values({
        userId: ctx.user.id,
        type: input.type,
        currency: input.currency,
        amount: String(input.amount),
        address: input.address,
      });
      return result;
    }),

  // MM2 Items
  mm2ItemList: publicQuery.query(async () => {
    const db = getDb();
    const items = await db.select().from(mm2Items).orderBy(desc(mm2Items.value));
    return items;
  }),
  mm2TradeCreate: authedQuery
    .input(z.object({ type: z.enum(["deposit", "withdraw"]), itemId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(mm2Trades).values({
        userId: ctx.user.id,
        type: input.type,
        itemId: input.itemId,
      });
      return result;
    }),

  // Chat
  chatList: publicQuery.query(async () => {
    const db = getDb();
    const messages = await db.select().from(chatMessages).orderBy(desc(chatMessages.createdAt)).limit(100);
    return messages;
  }),
  chatSend: authedQuery
    .input(z.object({ message: z.string().min(1).max(500) }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(chatMessages).values({
        userId: ctx.user.id,
        username: ctx.user.name || "Anonymous",
        message: input.message,
      });
      return result;
    }),

  // Leaderboard
  leaderboard: publicQuery.query(async () => {
    const db = getDb();
    const leaderboardUsers = await db
      .select()
      .from(users)
      .orderBy(desc(users.totalWagered))
      .limit(100);
    return leaderboardUsers;
  }),

  // Admin
  adminStats: adminQuery.query(async () => {
    const db = getDb();
    const userCount = await db.select({ count: sql<number>`count(*)` }).from(users);
    const totalWagered = await db.select({ total: sql<number>`sum(${users.totalWagered})` }).from(users);
    return {
      totalUsers: userCount[0]?.count || 0,
      totalWagered: totalWagered[0]?.total || 0,
    };
  }),
  adminUsers: adminQuery.query(async () => {
    const db = getDb();
    const allUsers = await db.select().from(users).orderBy(desc(users.createdAt)).limit(200);
    return allUsers;
  }),
  adminPendingTransactions: adminQuery.query(async () => {
    const db = getDb();
    const pending = await db
      .select()
      .from(transactions)
      .where(eq(transactions.status, "pending"))
      .orderBy(desc(transactions.createdAt));
    return pending;
  }),
});
