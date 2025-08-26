import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Get all loans and calculate derived values
export const get = query({
  handler: async (ctx) => {
    const loans = await ctx.db.query("loans").collect();
    return loans.map((loan) => {
      const totalPaid = loan.payments.reduce((sum, p) => sum + p.amount, 0);
      return {
        ...loan,
        totalPaid,
        remainingBalance: loan.loanAmount - totalPaid,
      };
    });
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    loanAmount: v.number(),
    installments: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("loans", { ...args, payments: [] });
  },
});

export const addPayment = mutation({
  args: {
    loanId: v.id("loans"),
    amount: v.number(),
    date: v.string(),
  },
  handler: async (ctx, { loanId, amount, date }) => {
    const loan = await ctx.db.get(loanId);
    if (!loan) throw new Error("Loan not found");

    const newPayments = [...loan.payments, { date, amount }];
    await ctx.db.patch(loanId, { payments: newPayments });
  },
});
