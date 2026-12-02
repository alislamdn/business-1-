export const contact = {
  whatsapp: { display: "+1 (516) 450-7587", number: "15164507587" },
  sms: { display: "516-912-2020", number: "5169122020" },
  smsAssist: { display: "+1 (516) 730-5520", number: "15167305520" },
} as const

export const socialLinks = [
  { label: "Discord", href: "https://discord.com/users/1498383938396360847" },
  { label: "Reddit", href: "https://www.reddit.com/r/al_islam1/" },
  { label: "X (Twitter)", href: "https://x.com/alislammddn" },
] as const

export const navItems = [
  { label: "Business & Education", href: "#services" },
  { label: "Webskill Academy ($50)", href: "#academy" },
  { label: "Pricing ($100-$125)", href: "#pricing" },
  { label: "Website Form", href: "#website-form" },
  { label: "Questions", href: "#faq" },
] as const

export const serviceIds = [
  "subdomain",
  "custom-domain",
  "hifz",
  "madrasah",
  "school",
  "nonprofit",
  "custom-lms",
  "webskill-course",
  "website-update",
] as const

export type ServiceId = (typeof serviceIds)[number]

export type Service = {
  id: ServiceId
  name: string
  price: string
  description: string
}

export const services: Service[] = [
  {
    id: "subdomain",
    name: "Professional Business Website (Subdomain)",
    price: "$100.00",
    description: "Fast setup corporate or business web on subdomain.",
  },
  {
    id: "custom-domain",
    name: "Professional Business Website (Real Domain)",
    price: "$125.00",
    description: "Full custom domain business web.",
  },
  {
    id: "hifz",
    name: "Hifz Website & Portal",
    price: "$100 - $125",
    description: "Dedicated Quran memorization tracking and student portal.",
  },
  {
    id: "madrasah",
    name: "Madrasah Website",
    price: "$100 - $125",
    description: "Islamic studies and madrasah community web.",
  },
  {
    id: "school",
    name: "School & Academy Website",
    price: "$100 - $125",
    description: "Full educational institution portal with student admissions.",
  },
  {
    id: "nonprofit",
    name: "Nonprofit Organization Website",
    price: "$100 - $125",
    description: "Charity, donation, and community outreach platform.",
  },
  {
    id: "custom-lms",
    name: "Custom LMS & Portal",
    price: "Custom price",
    description: "Advanced learning management systems.",
  },
  {
    id: "webskill-course",
    name: "Developing Webskill Course",
    price: "$50.00",
    description: "Al-Islam D Webskill Academy digital development training.",
  },
]

const websiteUpdate: Service = {
  id: "website-update",
  name: "Website update (existing site)",
  price: "",
  description: "Changes to a website you already have.",
}

export const formServiceOptions: Service[] = [...services, websiteUpdate]

export function getServiceName(serviceId: ServiceId): string {
  return formServiceOptions.find((service) => service.id === serviceId)?.name ?? serviceId
}
