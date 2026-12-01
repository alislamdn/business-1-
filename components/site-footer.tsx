import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner wrap">
        <p>© {new Date().getFullYear()} Al-Islam MD Developing Company</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/request">Request a project</Link>
          <Link href="/assistant">AI assistant</Link>
          <Link href="/pay">Pay an agreed quote</Link>
          <Link href="/portal">Employee portal</Link>
        </nav>
        <p>Built with care.</p>
      </div>
    </footer>
  )
}
