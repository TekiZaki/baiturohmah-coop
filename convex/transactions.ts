import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  handler: async (ctx) => {
    return await ctx.db.query("transactions").order("desc").collect();
  },
});

export const create = mutation({
  args: {
    date: v.string(),
    name: v.string(),
    description: v.string(),
    income: v.optional(v.number()),
    expense: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("transactions", args);
  },
});
