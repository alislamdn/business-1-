"use client"

import { useActionState, useState } from "react"
import { createInvoice, type InvoiceActionState } from "@/app/portal/actions"

function PaymentLinkResult({ state }: { state: NonNullable<InvoiceActionState> }) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    if (!state.token) return
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/pay/${state.token}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  function emailCustomer() {
    if (!state.token) return
    const link = `${window.location.origin}/pay/${state.token}`
    window.location.href = `mailto:?subject=${encodeURIComponent("Your Al-Islam MD project quote")}&body=${encodeURIComponent(`Here is your secure project payment link: ${link}`)}`
  }

  if (!state.token || !state.amountCents) return null

  return (
    <div className="status-message" role="status">
      <strong>Secure payment link ready</strong>
      <p>{state.description} · ${(state.amountCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })} USD</p>
      <code>/pay/{state.token}</code>
      <div className="form-actions">
        <button className="button secondary" type="button" onClick={copyLink}>{copied ? "Copied" : "Copy payment link"}</button>
        <button className="link-button" type="button" onClick={emailCustomer}>Email customer</button>
      </div>
    </div>
  )
}

export function InvoiceCreator() {
  const [state, formAction, pending] = useActionState(createInvoice, null)

  return (
    <section className="panel card" aria-labelledby="invoice-create-title">
      <h2 id="invoice-create-title">Create an approved quote link</h2>
      <p className="muted">Set the amount agreed with the customer. The amount is stored server-side and cannot be changed on the checkout page.</p>
      <form className="auth-form" action={formAction}>
        <div className="field">
          <label htmlFor="invoice-customer-name">Customer name</label>
          <input id="invoice-customer-name" name="customerName" autoComplete="name" minLength={2} maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="invoice-customer-email">Customer email</label>
          <input id="invoice-customer-email" name="customerEmail" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="field">
          <label htmlFor="invoice-description">Project or invoice description</label>
          <input id="invoice-description" name="description" minLength={5} maxLength={220} required />
        </div>
        <div className="field">
          <label htmlFor="invoice-amount">Agreed amount (USD)</label>
          <input id="invoice-amount" name="amount" type="number" inputMode="decimal" min="1.00" max="100000.00" step="0.01" placeholder="500.00" required />
        </div>
        {state?.error && <p className="status-message error" role="alert">{state.error}</p>}
        <button className="button" type="submit" disabled={pending}>{pending ? "Creating link…" : "Create secure payment link"}</button>
      </form>
      {state?.token && <PaymentLinkResult key={state.token} state={state} />}
    </section>
  )
}
