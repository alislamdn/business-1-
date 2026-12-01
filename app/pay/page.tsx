import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Pay an approved quote" }

export default function PayPage() {
  return (
    <main className="page wrap">
      <header className="page-heading">
        <div className="eyebrow">Secure payments</div>
        <h1>Pay an approved quote.</h1>
        <p>Payments are available through a unique link issued by our team after your project details and quote are confirmed.</p>
      </header>
      <section className="form-card card">
        <div className="payment-summary">
          <strong>Have a payment link?</strong>
          <p>Open the secure link sent to you by Al-Islam MD. The checkout amount is fixed to your approved quote.</p>
        </div>
        <p className="muted" style={{ marginTop: 22 }}>Need a quote or a current link? <Link className="text-link" href="/request">Send us a request</Link>.</p>
      </section>
    </main>
  )
}
