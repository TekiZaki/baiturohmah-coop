import { query } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  args: {
    type: v.optional(v.union(v.literal("Wajib"), v.literal("Sukarela"))),
  },
  handler: async (ctx, args) => {
    if (args.type) {
      return await ctx.db
        .query("savings")
        .filter((q) => q.eq(q.field("type"), args.type))
        .collect();
    }
    return await ctx.db.query("savings").collect();
  },
});
