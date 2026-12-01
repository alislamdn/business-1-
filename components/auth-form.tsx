"use client"

import Link from "next/link"
import { useActionState } from "react"
import { signInEmployee, signUpEmployee } from "@/app/auth/actions"
import { VerificationForm } from "@/components/verification-form"

type Props = { mode: "sign-in" | "sign-up" }

export function AuthForm({ mode }: Props) {
  const action = mode === "sign-in" ? signInEmployee : signUpEmployee
  const [state, formAction, pending] = useActionState(action, null)

  if (mode === "sign-up" && state?.success && state.email) {
    return (
      <div>
        <p className="status-message" role="status">Check the inbox for {state.email} for a verification code.</p>
        <VerificationForm initialEmail={state.email} />
      </div>
    )
  }

  return (
    <>
      <form className="auth-form" action={formAction}>
        {mode === "sign-up" && (
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" minLength={2} maxLength={80} required />
          </div>
        )}
        <div className="field">
          <label htmlFor={`${mode}-email`}>Work email</label>
          <input id={`${mode}-email`} name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="field">
          <label htmlFor={`${mode}-password`}>Password</label>
          <input
            id={`${mode}-password`}
            name="password"
            type="password"
            autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
            minLength={mode === "sign-up" ? 12 : 1}
            maxLength={128}
            required
          />
          {mode === "sign-up" && <small>Use at least 12 characters.</small>}
        </div>
        {state?.error && <p className="status-message error" role="alert">{state.error}</p>}
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Please wait…" : mode === "sign-up" ? "Create employee account" : "Sign in"}
        </button>
      </form>
      {mode === "sign-in" ? (
        <details className="verify-details">
          <summary>Verify an existing account</summary>
          <VerificationForm />
        </details>
      ) : (
        <p className="muted" style={{ marginTop: 18 }}>Only verified addresses on the employee allowlist can register or open the portal.</p>
      )}
      <div className="auth-links">
        {mode === "sign-in" ? <span>New employee?</span> : <span>Already registered?</span>}
        <Link href={mode === "sign-in" ? "/auth/sign-up" : "/auth/sign-in"}>
          {mode === "sign-in" ? "Create an account" : "Sign in"}
        </Link>
      </div>
    </>
  )
}
