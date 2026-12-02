import { IntakeForm } from "@/components/intake-form"
import { contactLinks } from "@/lib/contact"

export function IntakeSection() {
  return (
    <section id="website-form" className="section" aria-labelledby="website-form-title">
      <div className="wrap intake-layout">
        <div>
          <p className="eyebrow">Website &amp; update form</p>
          <h2 id="website-form-title">Tell us about your website</h2>
          <p className="lead">
            Fill out the required information below for new website creation ($100-$125) or website updates. Choosing
            Fill out form on any offering pre-selects it here.
          </p>
          <ul className="contact-list" aria-label="Contact numbers">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>
                  <strong>{link.label}</strong>
                  <span>{link.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <IntakeForm />
      </div>
    </section>
  )
}
