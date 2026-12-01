"use client"

import { useState } from "react"

export function PaymentCheckoutButton({ token }: { token: string }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  async function beginCheckout() {
    setPending(true)
    setError("")

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || typeof result?.url !== "string") {
        throw new Error(typeof result?.error === "string" ? result.error : "Checkout is unavailable right now.")
      }
      window.location.assign(result.url)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Checkout is unavailable right now.")
      setPending(false)
    }
  }

  return (
    <div className="form-actions">
      <button className="button" type="button" onClick={beginCheckout} disabled={pending}>
        {pending ? "Connecting to Stripe…" : "Continue to secure checkout"}
      </button>
      {error && <p className="status-message error" role="alert">{error}</p>}
    </div>
  )
}
