import { getServiceName, type ServiceId } from "@/lib/site-content"

export type IntakeFields = {
  name: string
  email: string
  phone: string
  organization: string
  details: string
  designRequests: string
}

export type IntakeErrors = Partial<Record<keyof IntakeFields, string>>

export const emptyIntake: IntakeFields = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  details: "",
  designRequests: "",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateIntake(fields: IntakeFields): IntakeErrors {
  const errors: IntakeErrors = {}

  if (!fields.name.trim()) errors.name = "Enter your full name."
  if (!emailPattern.test(fields.email.trim())) errors.email = "Enter a valid email address."
  if (fields.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a phone number with at least 10 digits."
  if (!fields.organization.trim()) errors.organization = "Enter your business or organization name."
  if (fields.details.trim().length < 10) errors.details = "Describe your project in at least 10 characters."

  return errors
}

export function buildIntakeMessage(fields: IntakeFields, serviceId: ServiceId): string {
  return [
    "New website request",
    `Service: ${getServiceName(serviceId)}`,
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Phone: ${fields.phone.trim()}`,
    `Organization: ${fields.organization.trim()}`,
    `Details: ${fields.details.trim()}`,
    `Design requests: ${fields.designRequests.trim() || "None"}`,
  ].join("\n")
}
