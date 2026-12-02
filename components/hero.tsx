import { services } from "@/lib/site-content"

const featuredServiceIds = ["subdomain", "custom-domain", "hifz", "webskill-course"]

export function Hero() {
  const featuredServices = services.filter((service) => featuredServiceIds.includes(service.id))

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Al-Islam MD &amp; Al-Islam D Webskill Academy</p>
          <h1>
            <span className="accent-text">Professional Websites &amp; Academics</span> for Hifz, Madrasah &amp; Schools
          </h1>
          <p className="lead">
            Custom business, Hifz, Madrasah, school, and nonprofit websites starting at $100.00 (Subdomain) or $125.00
            (Real Domain). Master web skills with Al-Islam D Webskill Academy for $50.00.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#website-form">
              Fill Out Website Form
            </a>
            <a className="btn btn-secondary" href="#academy">
              Webskill Academy ($50)
            </a>
          </div>
        </div>

        <aside className="card glance-card" aria-labelledby="glance-title">
          <div className="glance-head">
            <p id="glance-title">Available now</p>
            <span className="badge">Open for orders</span>
          </div>
          <ul className="glance-list">
            {featuredServices.map((service) => (
              <li key={service.id}>
                <div>
                  <strong>{service.name}</strong>
                  <span className="muted">{service.description}</span>
                </div>
                <span className="price">{service.price}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-block glance-cta" href="#website-form">
            Fill Out Website Form
          </a>
        </aside>
      </div>
    </section>
  )
}
