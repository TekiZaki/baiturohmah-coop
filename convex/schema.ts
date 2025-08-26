import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // 1. Income & Expenses
  transactions: defineTable({
    date: v.string(), // ISO string format for easy sorting
    name: v.string(),
    description: v.string(),
    income: v.optional(v.number()),
    expense: v.optional(v.number()),
  }).index("by_date", ["date"]),

  // 2. Loans (Accounts Receivable)
  loans: defineTable({
    name: v.string(),
    loanAmount: v.number(),
    installments: v.number(), // 1-10
    payments: v.array(
      v.object({
        date: v.string(),
        amount: v.number(),
      })
    ),
  }).index("by_name", ["name"]),

  // 3. Savings (Mandatory & Voluntary)
  savings: defineTable({
    name: v.string(),
    type: v.union(v.literal("Wajib"), v.literal("Sukarela")), // Mandatory, Voluntary
    month: v.string(), // e.g., "Januari 2024"
    amount: v.number(),
    notes: v.optional(v.string()),
  }).index("by_month_and_type", ["month", "type"]),

  // 4. Infaq (Charity)
  infaq: defineTable({
    type: v.union(v.literal("Pemasukan"), v.literal("Pengeluaran")), // Income, Expense
    date: v.string(),
    description: v.string(),
    name: v.optional(v.string()), // Donator name or expense recipient
    amount: v.number(),
  }).index("by_date", ["date"]),
});
