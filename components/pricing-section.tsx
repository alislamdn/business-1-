import { SectionHeading } from "@/components/section-heading"
import { SelectServiceLink } from "@/components/select-service-link"
import type { ServiceId } from "@/lib/site-content"

type PricingTier = {
  serviceId: ServiceId
  label: string
  detail: string
  price: string
  unit: string
  features: string[]
  cta: string
  badge?: string
}

const tiers: PricingTier[] = [
  {
    serviceId: "subdomain",
    label: "Business Website",
    detail: "Hosted on custom subdomain",
    price: "$100.00",
    unit: "per website",
    features: [
      "Fast setup on your custom subdomain",
      "Full mobile responsive design",
      "WhatsApp & SMS contact integration",
      "Interactive client intake forms",
      "Fast cloud hosting included",
    ],
    cta: "Choose Subdomain ($100.00)",
  },
  {
    serviceId: "custom-domain",
    label: "Business Website",
    detail: "With real custom domain (.com / .org)",
    price: "$125.00",
    unit: "per website",
    features: [
      "Full real custom domain included",
      "SSL encryption & HTTPS certified",
      "Professional business identity & branding",
      "WhatsApp, SMS & direct inquiries",
      "Priority updates & revision support",
    ],
    cta: "Choose Real Domain ($125.00)",
    badge: "Complete custom identity",
  },
  {
    serviceId: "webskill-course",
    label: "D Webskill Academy",
    detail: "Developing Webskill course",
    price: "$50.00",
    unit: "per student",
    features: [
      "Complete web dev skills training",
      "HTML5, Tailwind CSS & React foundations",
      "Student & madrasah portal architectures",
      "Direct 1-on-1 advisor mentorship",
      "Official certificate of completion",
    ],
    cta: "Enroll in Course ($50.00)",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="section" aria-labelledby="pricing-title">
      <div className="wrap">
        <SectionHeading
          eyebrow="Pricing"
          title="Clear, honest pricing for every need"
          titleId="pricing-title"
          lead="Affordable business websites on subdomains for $100.00, real domain upgrades for $125.00, and Webskill courses for $50.00."
        />
        <div className="price-grid">
          {tiers.map((tier) => (
            <article key={tier.serviceId} className={tier.badge ? "card price-card is-featured" : "card price-card"}>
              {tier.badge ? <span className="badge">{tier.badge}</span> : null}
              <div>
                <h3>{tier.label}</h3>
                <p className="muted">{tier.detail}</p>
              </div>
              <p className="price-amount">
                {tier.price} <span>{tier.unit}</span>
              </p>
              <ul className="check-list">
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="card-action">
                <SelectServiceLink serviceId={tier.serviceId} className="btn btn-block">
                  {tier.cta}
                </SelectServiceLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
