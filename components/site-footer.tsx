import { contactLinks } from "@/lib/contact"
import { socialLinks } from "@/lib/site-content"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">Al-Islam MD &amp; Al-Islam D Webskill Academy</p>
            <p className="muted">Custom digital work, designed with the Muslim Ummah in mind.</p>
          </div>
          <div>
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    {link.label}: {link.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Follow</h2>
            <ul className="footer-list">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="copyright">© {year} Al-Islam MD &amp; Al-Islam D Webskill Academy. All rights reserved.</p>
      </div>
    </footer>
  )
}
