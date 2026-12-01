"use server"

import { createHash, randomBytes } from "node:crypto"
import { and, desc, eq, or } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { requireEmployee } from "@/lib/employee"
import { db } from "@/lib/db"
import { businessInvoices, businessRequests } from "@/lib/db/schema"
import { stripe } from "@/lib/stripe"

const statusSchema = z.enum(["new", "contacted", "completed"])
const invoiceSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(254),
  description: z.string().trim().min(5).max(220),
  amount: z.string().trim().regex(/^\d{1,6}(?:\.\d{1,2})?$/),
})

export type InvoiceActionState = { error?: string; token?: string; invoiceId?: string; description?: string; amountCents?: number } | null

export async function updateBusinessRequestStatus(formData: FormData) {
  const employee = await requireEmployee()
  const id = z.string().uuid().safeParse(formData.get("id"))
  const status = statusSchema.safeParse(formData.get("status"))
  if (!id.success || !status.success) return

  await db.update(businessRequests)
    .set({ status: status.data })
    .where(and(
      eq(businessRequests.id, id.data),
      or(eq(businessRequests.userId, employee.id), eq(businessRequests.userId, "public-intake")),
    ))
  revalidatePath("/portal")
}

export async function createInvoice(_previous: InvoiceActionState, formData: FormData): Promise<InvoiceActionState> {
  const employee = await requireEmployee()
  const parsed = invoiceSchema.safeParse({
    customerName: formData.get("customerName"),
    customerEmail: formData.get("customerEmail"),
    description: formData.get("description"),
    amount: formData.get("amount"),
  })

  if (!parsed.success) return { error: "Enter a valid customer, description, email, and amount." }

  const amountCents = Math.round(Number(parsed.data.amount) * 100)
  if (!Number.isSafeInteger(amountCents) || amountCents < 100 || amountCents > 10_000_000) {
    return { error: "The quote must be between $1.00 and $100,000.00." }
  }

  const token = randomBytes(32).toString("base64url")
  const tokenHash = createHash("sha256").update(token).digest("hex")

  try {
    const [invoice] = await db.insert(businessInvoices).values({
      userId: employee.id,
      tokenHash,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail.toLowerCase(),
      description: parsed.data.description,
      amountCents,
      currency: "usd",
    }).returning({ id: businessInvoices.id })

    revalidatePath("/portal")
    return { token, invoiceId: invoice.id, description: parsed.data.description, amountCents }
  } catch (error) {
    console.error("[invoices] Could not create employee invoice", error)
    return { error: "We could not create that payment link. Please try again." }
  }
}

export async function rotateInvoicePaymentLink(_previous: InvoiceActionState, formData: FormData): Promise<InvoiceActionState> {
  const employee = await requireEmployee()
  const id = z.string().uuid().safeParse(formData.get("invoiceId"))
  if (!id.success) return { error: "That invoice could not be found." }

  const [invoice] = await db.select().from(businessInvoices).where(and(
    eq(businessInvoices.id, id.data),
    eq(businessInvoices.userId, employee.id),
    eq(businessInvoices.status, "open"),
  )).limit(1)

  if (!invoice) return { error: "That invoice is no longer available to update." }

  try {
    if (invoice.stripeSessionId) {
      const session = await stripe.checkout.sessions.retrieve(invoice.stripeSessionId)
      if (session.payment_status === "paid" || session.status === "complete") {
        return { error: "This invoice has a completed payment session. Refresh the portal before changing its link." }
      }
      if (session.status === "open") await stripe.checkout.sessions.expire(session.id)
    }

    const token = randomBytes(32).toString("base64url")
    const tokenHash = createHash("sha256").update(token).digest("hex")
    await db.update(businessInvoices).set({ tokenHash, stripeSessionId: null }).where(and(
      eq(businessInvoices.id, invoice.id),
      eq(businessInvoices.userId, employee.id),
      eq(businessInvoices.status, "open"),
    ))

    revalidatePath("/portal")
    return { token, invoiceId: invoice.id, description: invoice.description, amountCents: invoice.amountCents }
  } catch (error) {
    console.error("[invoices] Could not refresh payment link", error)
    return { error: "We could not refresh that payment link. Please try again." }
  }
}

export async function getEmployeeRequests(userId: string) {
  return db.select().from(businessRequests).where(or(
    eq(businessRequests.userId, userId),
    eq(businessRequests.userId, "public-intake"),
  )).orderBy(desc(businessRequests.createdAt)).limit(100)
}

export async function getEmployeeInvoices(userId: string) {
  return db.select().from(businessInvoices).where(eq(businessInvoices.userId, userId)).orderBy(desc(businessInvoices.createdAt)).limit(50)
}
