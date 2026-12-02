"use client"

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react"
import { useRequestForm } from "@/components/request-form-context"
import { smsHref, whatsappHref } from "@/lib/contact"
import { buildIntakeMessage, emptyIntake, validateIntake, type IntakeErrors, type IntakeFields } from "@/lib/intake"
import { contact, formServiceOptions, type ServiceId } from "@/lib/site-content"

type FieldProps = {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className ? `field ${className}` : "field"}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function IntakeForm() {
  const { selectedService, selectService } = useRequestForm()
  const [fields, setFields] = useState<IntakeFields>(emptyIntake)
  const [errors, setErrors] = useState<IntakeErrors>({})
  const [readyMessage, setReadyMessage] = useState<string | null>(null)
  const hasErrors = Object.keys(errors).length > 0

  function updateField(field: keyof IntakeFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }))
  }

  function fieldProps(field: keyof IntakeFields) {
    return {
      id: `intake-${field}`,
      name: field,
      value: fields[field],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        updateField(field, event.target.value),
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `intake-${field}-error` : undefined,
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateIntake(fields)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setReadyMessage(buildIntakeMessage(fields, selectedService))
    }
  }

  function startNewRequest() {
    setFields(emptyIntake)
    setErrors({})
    setReadyMessage(null)
  }

  if (readyMessage) {
    return (
      <div className="intake-card intake-success" role="status">
        <p className="eyebrow">Request ready</p>
        <h3>Send your request to our team</h3>
        <p className="muted">
          Choose WhatsApp or SMS to send these details. This preview does not store submissions on a server, so the
          message is delivered when you send it.
        </p>
        <div className="intake-actions">
          <a className="btn" href={whatsappHref(contact.whatsapp.number, readyMessage)}>
            Send on WhatsApp
          </a>
          <a className="btn btn-secondary" href={smsHref(contact.sms.number, readyMessage)}>
            Send by SMS
          </a>
          <button type="button" className="btn btn-secondary" onClick={startNewRequest}>
            Start a new request
          </button>
        </div>
        <details>
          <summary>Preview the message</summary>
          <pre>{readyMessage}</pre>
        </details>
      </div>
    )
  }

  return (
    <form className="intake-card" onSubmit={handleSubmit} noValidate>
      {hasErrors ? (
        <p className="form-alert" role="alert">
          Please fix the highlighted fields to continue.
        </p>
      ) : null}

      <div className="form-grid">
        <Field id="intake-service" label="Service you need" className="full">
          <select
            id="intake-service"
            name="service"
            value={selectedService}
            onChange={(event) => selectService(event.target.value as ServiceId)}
          >
            {formServiceOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.price ? `${option.name} (${option.price})` : option.name}
              </option>
            ))}
          </select>
        </Field>

        <Field id="intake-name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Ahmed Al-Amin" {...fieldProps("name")} />
        </Field>

        <Field id="intake-email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" placeholder="ahmed@example.com" {...fieldProps("email")} />
        </Field>

        <Field id="intake-phone" label="Phone" error={errors.phone}>
          <input type="tel" autoComplete="tel" placeholder="+1 (516) 000-0000" {...fieldProps("phone")} />
        </Field>

        <Field id="intake-organization" label="Business or organization name" error={errors.organization}>
          <input type="text" autoComplete="organization" placeholder="Al-Madinah Hifz School" {...fieldProps("organization")} />
        </Field>

        <Field id="intake-details" label="Describe your business or project" error={errors.details} className="full">
          <textarea placeholder="What does your business do, and what should the website help people do?" {...fieldProps("details")} />
        </Field>

        <Field id="intake-designRequests" label="Specific design requests (optional)" className="full">
          <textarea placeholder="Colors, pages, or a style you like." {...fieldProps("designRequests")} />
        </Field>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn">
          Prepare my request
        </button>
        <p className="form-note">Next, send the prepared request to our WhatsApp or SMS line.</p>
      </div>
    </form>
  )
}
