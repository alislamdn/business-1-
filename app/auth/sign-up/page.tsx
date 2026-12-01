import type { Metadata } from "next"
import { AuthForm } from "@/components/auth-form"

export const metadata: Metadata = { title: "Create employee account" }

export default function SignUpPage() {
  return (
    <main className="auth-layout">
      <section className="auth-card card" aria-labelledby="sign-up-title">
        <div className="eyebrow">Employee access</div>
        <h1 id="sign-up-title">Create your account.</h1>
        <p>Registration is restricted to addresses on the company allowlist and requires email verification.</p>
        <AuthForm mode="sign-up" />
      </section>
    </main>
  )
}
