import { contactLinks } from "@/lib/contact"

export function ContactRibbon() {
  return (
    <div className="ribbon">
      <div className="wrap ribbon-inner">
        <p className="ribbon-title">Al-Islam MD &amp; Al-Islam D Webskill Academy • Business, Hifz, Madrasah &amp; Schools</p>
        <nav className="ribbon-links" aria-label="Quick contact">
          {contactLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}: {link.display}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
