import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Checkout canceled" }

export default function PaymentCancelPage() {
  return (
    <main className="page wrap">
      <section className="form-card card">
        <div className="eyebrow">Al-Islam MD payment</div>
        <h1>Checkout wasn&apos;t completed.</h1>
        <p className="muted">No payment confirmation was received. Use your secure quote link to try again, or contact our team if you need help.</p>
        <Link className="button" href="/request">Contact the team</Link>
      </section>
    </main>
  )
}
