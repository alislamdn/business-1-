"use client"

import { useActionState, useState } from "react"
import { rotateInvoicePaymentLink } from "@/app/portal/actions"

export function InvoiceLinkManager({ invoiceId }: { invoiceId: string }) {
  const [state, formAction, pending] = useActionState(rotateInvoicePaymentLink, null)
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    if (!state?.token) return
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/pay/${state.token}`)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  function emailCustomer() {
    if (!state?.token) return
    const link = `${window.location.origin}/pay/${state.token}`
    window.location.href = `mailto:?subject=${encodeURIComponent("Your Al-Islam MD project quote")}&body=${encodeURIComponent(`Here is your secure project payment link: ${link}`)}`
  }

  return (
    <div>
      <form action={formAction}>
        <input type="hidden" name="invoiceId" value={invoiceId} />
        <button className="button secondary" type="submit" disabled={pending}>{pending ? "Refreshing…" : "Create or refresh payment link"}</button>
      </form>
      {state?.error && <p className="status-message error" role="alert">{state.error}</p>}
      {state?.token && (
        <div className="status-message" role="status">
          <code>/pay/{state.token}</code>
          <div className="form-actions">
            <button className="button secondary" type="button" onClick={copyLink}>{copied ? "Copied" : "Copy link"}</button>
            <button className="link-button" type="button" onClick={emailCustomer}>Email customer</button>
          </div>
        </div>
      )}
    </div>
  )
}
