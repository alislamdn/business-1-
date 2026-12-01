import type { Metadata } from "next"
import { AuthForm } from "@/components/auth-form"

export const metadata: Metadata = { title: "Employee sign in" }

export default function SignInPage() {
  return (
    <main className="auth-layout">
      <section className="auth-card card" aria-labelledby="sign-in-title">
        <div className="eyebrow">Al-Islam MD team</div>
        <h1 id="sign-in-title">Welcome back.</h1>
        <p>Sign in with your verified, approved employee email to view client requests and payment links.</p>
        <AuthForm mode="sign-in" />
      </section>
    </main>
  )
}
