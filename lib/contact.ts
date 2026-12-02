import { contact } from "@/lib/site-content"

export function whatsappHref(number: string, message?: string): string {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function smsHref(number: string, body?: string): string {
  return body ? `sms:${number}?body=${encodeURIComponent(body)}` : `sms:${number}`
}

export const contactLinks = [
  {
    label: "WhatsApp",
    display: contact.whatsapp.display,
    href: whatsappHref(contact.whatsapp.number, "Hello Al-Islam MD, I'm interested in your services!"),
  },
  { label: "SMS 1", display: contact.sms.display, href: smsHref(contact.sms.number) },
  { label: "SMS Assist", display: contact.smsAssist.display, href: smsHref(contact.smsAssist.number) },
]
