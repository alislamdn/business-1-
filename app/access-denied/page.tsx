import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Access unavailable" }

export default function AccessDeniedPage() {
  return (
    <main className="auth-layout">
      <section className="auth-card card" aria-labelledby="access-title">
        <div className="eyebrow">Employee access</div>
        <h1 id="access-title">This account isn&apos;t authorized.</h1>
        <p>Use a verified address on the employee allowlist, or ask an administrator to review your access.</p>
        <Link className="button" href="/auth/sign-in">Return to sign in</Link>
      </section>
    </main>
  )
}
