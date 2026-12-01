import { index, integer, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core"

export const businessRequests = pgTable(
  "business_requests",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("userId").notNull(),
    customerName: text("customerName").notNull(),
    customerEmail: text("customerEmail").notNull(),
    requestType: text("requestType").notNull(),
    service: text("service").notNull(),
    notes: text("notes").notNull(),
    preferredAt: timestamp("preferredAt", { withTimezone: true }),
    status: text("status").notNull().default("new"),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({ userCreatedIndex: index("business_requests_user_created_idx").on(table.userId, table.createdAt) }),
)

export const businessInvoices = pgTable(
  "business_invoices",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("userId").notNull(),
    tokenHash: text("tokenHash").notNull(),
    customerName: text("customerName").notNull(),
    customerEmail: text("customerEmail").notNull(),
    description: text("description").notNull(),
    amountCents: integer("amountCents").notNull(),
    currency: text("currency").notNull().default("usd"),
    status: text("status").notNull().default("open"),
    stripeSessionId: text("stripeSessionId"),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userCreatedIndex: index("business_invoices_user_created_idx").on(table.userId, table.createdAt),
    tokenHashUnique: uniqueIndex("business_invoices_token_hash_idx").on(table.tokenHash),
  }),
)
