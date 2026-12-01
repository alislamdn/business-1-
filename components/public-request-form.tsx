"use client"

import { useState } from "react"

type RequestKind = "project" | "meeting"

export function PublicRequestForm({ initialKind = "project" }: { initialKind?: RequestKind }) {
  const [kind, setKind] = useState<RequestKind>(initialKind)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setMessage("")
    setIsError(false)

    const form = event.currentTarget
    const formData = new FormData(form)
    const details = String(formData.get("notes") ?? "")
    const preferredAt = String(formData.get("preferredAt") ?? "")

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: kind,
          customerName: formData.get("customerName"),
          customerEmail: formData.get("customerEmail"),
          service: formData.get("service"),
          notes: details,
          preferredAt: preferredAt ? new Date(preferredAt).toISOString() : undefined,
          website: formData.get("website"),
        }),
      })

      if (!response.ok) throw new Error("Request submission failed")
      form.reset()
      setKind(initialKind)
      setMessage(kind === "meeting" ? "Your meeting request is in. Our team will confirm a time by email." : "Your project request is in. Our team will follow up by email.")
    } catch {
      setIsError(true)
      setMessage("We couldn’t send that request. Please try again or email al-islam-md@agentmail.to.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="form-card card" onSubmit={submit}>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="request-kind">What can we help with?</label>
          <select id="request-kind" value={kind} onChange={(event) => setKind(event.target.value as RequestKind)}>
            <option value="project">Start a website project or update</option>
            <option value="meeting">Request an appointment</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="customer-name">Your name</label>
          <input id="customer-name" name="customerName" autoComplete="name" minLength={2} maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="customer-email">Your email</label>
          <input id="customer-email" name="customerEmail" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="field full">
          <label htmlFor="service">Project or service</label>
          <select id="service" name="service" defaultValue="Business website" required>
            <option>Quran website</option>
            <option>Islamic digital experience</option>
            <option>Business website</option>
            <option>Website update or support</option>
            <option>Other</option>
            <option>Meeting request</option>
          </select>
        </div>
        {kind === "meeting" && (
          <div className="field full">
            <label htmlFor="preferred-at">Preferred date and time</label>
            <input id="preferred-at" name="preferredAt" type="datetime-local" required />
            <small>This is a request only; our team will confirm availability by email.</small>
          </div>
        )}
        <div className="field full">
          <label htmlFor="request-notes">Tell us a little more</label>
          <textarea id="request-notes" name="notes" minLength={10} maxLength={6000} placeholder="What are you hoping to build or discuss?" required />
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="company-website">Leave this field empty</label>
          <input id="company-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <div className="form-actions">
        <button className="button" type="submit" disabled={pending}>{pending ? "Sending…" : kind === "meeting" ? "Request a meeting" : "Send project request"}</button>
        <span className="muted">Your details go directly to the employee portal.</span>
      </div>
      {message && <p className={`status-message${isError ? " error" : ""}`} role={isError ? "alert" : "status"}>{message}</p>}
    </form>
  )
}
