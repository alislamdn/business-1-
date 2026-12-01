"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth/client"

export function VerificationForm({ initialEmail = "" }: { initialEmail?: string }) {
  const router = useRouter()
  const [email, setEmail] = useState(initialEmail)
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const [busy, setBusy] = useState(false)

  async function sendCode() {
    setBusy(true)
    setMessage("")
    setIsError(false)

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" })
      if (result.error) throw new Error("Unable to send a code. Check the email address and try again.")
      setMessage("If the address is eligible, a verification code has been sent.")
    } catch {
      setIsError(true)
      setMessage("Unable to send a code. Check the email address and try again.")
    } finally {
      setBusy(false)
    }
  }

  async function verify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage("")
    setIsError(false)

    try {
      const result = await authClient.emailOtp.verifyEmail({ email, otp })
      if (result.error) throw new Error("That code could not be verified.")
      const session = await authClient.getSession()
      if (session.data?.user?.emailVerified) {
        router.push("/portal")
        router.refresh()
        return
      }
      setMessage("Email verified. Sign in to continue to the employee portal.")
    } catch {
      setIsError(true)
      setMessage("That code could not be verified. Request a new code and try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="verification-box">
      <form className="auth-form" onSubmit={verify}>
        <div className="field">
          <label htmlFor="verify-email">Work email</label>
          <input id="verify-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required />
        </div>
        <div className="field">
          <label htmlFor="verify-code">Email verification code</label>
          <input id="verify-code" value={otp} onChange={(event) => setOtp(event.target.value)} inputMode="numeric" autoComplete="one-time-code" maxLength={8} required />
        </div>
        <div className="form-actions">
          <button className="button" type="submit" disabled={busy || !email || !otp}>{busy ? "Verifying…" : "Verify email"}</button>
          <button className="link-button" type="button" disabled={busy || !email} onClick={sendCode}>Send a new code</button>
        </div>
        {message && <p className={`status-message${isError ? " error" : ""}`} role={isError ? "alert" : "status"}>{message}</p>}
      </form>
    </div>
  )
}
