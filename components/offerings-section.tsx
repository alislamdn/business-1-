import { SectionHeading } from "@/components/section-heading"
import { SelectServiceLink } from "@/components/select-service-link"
import { services } from "@/lib/site-content"

export function OfferingsSection() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHeading
          eyebrow="Business & Education"
          title="Our business, Hifz & school offerings"
          titleId="services-title"
          lead="Check live availability for business websites, Hifz portals, madrasah webs, school systems, and nonprofit organizations."
        />
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.id} className="card service-card">
              <h3>{service.name}</h3>
              <p className="price">{service.price}</p>
              <p className="muted">{service.description}</p>
              <div className="card-action">
                <SelectServiceLink serviceId={service.id} className="btn btn-secondary btn-block">
                  Fill out form for this
                </SelectServiceLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
