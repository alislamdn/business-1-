import { createHash } from "node:crypto"
import { and, eq } from "drizzle-orm"
import { NextResponse } from "next/server"
import { z } from "zod"
import { db } from "@/lib/db"
import { businessInvoices } from "@/lib/db/schema"
import { stripe } from "@/lib/stripe"

const checkoutSchema = z.object({ token: z.string().regex(/^[A-Za-z0-9_-]{40,60}$/) })

function appOrigin(request: Request) {
  const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  if (deploymentHost) return new URL(deploymentHost.startsWith("http") ? deploymentHost : `https://${deploymentHost}`).origin
  return new URL(request.url).origin
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = checkoutSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "This payment link is invalid." }, { status: 400 })

  const tokenHash = createHash("sha256").update(parsed.data.token).digest("hex")
  const [invoice] = await db.select().from(businessInvoices).where(eq(businessInvoices.tokenHash, tokenHash)).limit(1)

  if (!invoice || invoice.status !== "open") {
    return NextResponse.json({ error: "This invoice is no longer available for payment." }, { status: 404 })
  }

  try {
    let idempotencyKey = `invoice-${invoice.id}-${tokenHash}`

    if (invoice.stripeSessionId) {
      const previousSession = await stripe.checkout.sessions.retrieve(invoice.stripeSessionId)
      if (previousSession.payment_status === "paid" || previousSession.status === "complete") {
        await db.update(businessInvoices).set({ status: "paid" }).where(and(
          eq(businessInvoices.id, invoice.id),
          eq(businessInvoices.tokenHash, tokenHash),
        ))
        return NextResponse.json({ error: "This invoice has already been paid." }, { status: 409 })
      }
      if (previousSession.status === "open" && previousSession.url) {
        return NextResponse.json({ url: previousSession.url })
      }
      idempotencyKey = `${idempotencyKey}-${previousSession.id}`
    }

    const origin = appOrigin(request)
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{
        price_data: {
          currency: invoice.currency,
          product_data: {
            name: "Al-Islam MD project invoice",
            description: invoice.description,
          },
          unit_amount: invoice.amountCents,
        },
        quantity: 1,
      }],
      customer_email: invoice.customerEmail,
      client_reference_id: invoice.id,
      metadata: { invoiceId: invoice.id },
      success_url: `${origin}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pay/${parsed.data.token}?cancelled=1`,
    }, { idempotencyKey })

    if (!session.url) return NextResponse.json({ error: "Stripe could not create a checkout link." }, { status: 502 })

    await db.update(businessInvoices).set({ stripeSessionId: session.id }).where(and(
      eq(businessInvoices.id, invoice.id),
      eq(businessInvoices.tokenHash, tokenHash),
      eq(businessInvoices.status, "open"),
    ))

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error("[checkout] Stripe session could not be created", error)
    return NextResponse.json({ error: "Secure checkout is temporarily unavailable. Please try again." }, { status: 503 })
  }
}
