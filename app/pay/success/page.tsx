import type { Metadata } from "next"
import { and, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { businessInvoices } from "@/lib/db/schema"
import { stripe } from "@/lib/stripe"

export const metadata: Metadata = { title: "Payment confirmation" }

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id: sessionId } = await searchParams
  let paid = false

  if (sessionId && /^cs_(?:test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      const invoiceId = session.metadata?.invoiceId
      if (session.status === "complete" && session.payment_status === "paid" && invoiceId) {
        const [updated] = await db.update(businessInvoices).set({ status: "paid" }).where(and(
          eq(businessInvoices.id, invoiceId),
          eq(businessInvoices.stripeSessionId, session.id),
          eq(businessInvoices.status, "open"),
        )).returning({ id: businessInvoices.id })
        paid = Boolean(updated)
      }
    } catch (error) {
      console.error("[checkout] Could not verify Stripe return", error)
    }
  }

  return (
    <main className="page wrap">
      <section className="form-card card" aria-labelledby="payment-confirmed-title">
        <div className="eyebrow">Al-Islam MD payment</div>
        <h1 id="payment-confirmed-title">{paid ? "Payment confirmed." : "We’re checking your payment."}</h1>
        <p>{paid ? "Thank you. Your payment was verified with Stripe, and the team will follow up about your project." : "If Stripe completed your payment, its receipt email is the confirmation. The team will follow up if anything needs attention."}</p>
        <a className="button" href="/">Return to the website</a>
      </section>
    </main>
  )
}
