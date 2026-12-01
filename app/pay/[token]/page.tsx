import type { Metadata } from "next"
import { createHash } from "node:crypto"
import { and, eq } from "drizzle-orm"
import { PaymentCheckoutButton } from "@/components/payment-checkout-button"
import { db } from "@/lib/db"
import { businessInvoices } from "@/lib/db/schema"

export const metadata: Metadata = { title: "Secure project payment" }

function currency(amountCents: number, code: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: code.toUpperCase() }).format(amountCents / 100)
}

export default async function PayInvoicePage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>
  searchParams: Promise<{ cancelled?: string }>
}) {
  const [{ token }, query] = await Promise.all([params, searchParams])
  const safeToken = /^[A-Za-z0-9_-]{40,60}$/.test(token)
  const tokenHash = safeToken ? createHash("sha256").update(token).digest("hex") : ""
  const [invoice] = safeToken
    ? await db.select().from(businessInvoices).where(eq(businessInvoices.tokenHash, tokenHash)).limit(1)
    : []

  if (!invoice) {
    return (
      <main className="page wrap">
        <section className="form-card card">
          <div className="eyebrow">Al-Islam MD payment</div>
          <h1>Payment link unavailable.</h1>
          <p className="muted">This link may have expired or been refreshed. Contact the team for a current link.</p>
          <a className="button" href="/request">Contact the team</a>
        </section>
      </main>
    )
  }

  return (
    <main className="page wrap">
      <header className="page-heading">
        <div className="eyebrow">Secure project payment</div>
        <h1>Complete your approved quote.</h1>
        <p>This payment link was issued by Al-Islam MD Developing Company. The quote amount is fixed by the company.</p>
      </header>
      <section className="form-card card" aria-labelledby="invoice-title">
        <div className="payment-summary">
          <strong id="invoice-title">{invoice.description}</strong>
          <span>{invoice.customerName}</span>
          <p style={{ margin: "12px 0 0", font: "600 28px/1.1 var(--display)" }}>{currency(invoice.amountCents, invoice.currency)}</p>
        </div>
        {invoice.status === "paid" ? (
          <p className="status-message" role="status">This invoice has already been paid. Thank you.</p>
        ) : invoice.status !== "open" ? (
          <p className="status-message error">This invoice is no longer available for payment.</p>
        ) : (
          <>
            {query.cancelled === "1" && <p className="status-message" role="status">Checkout was canceled. You can safely try again.</p>}
            <p className="muted" style={{ marginTop: 18 }}>Your card details are collected by Stripe Checkout and are never stored on this site.</p>
            <PaymentCheckoutButton token={token} />
          </>
        )}
      </section>
    </main>
  )
}
