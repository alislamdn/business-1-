"use client"

import { useState } from "react"
import { navItems } from "@/lib/site-content"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#top" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            AM
          </span>
          <span className="brand-text">
            <strong>Al-Islam MD</strong>
            <small>D Webskill Academy</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
          <span className="nav-toggle-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id="site-nav"
          className={isMenuOpen ? "site-nav is-open" : "site-nav"}
          aria-label="Main"
          onClick={() => setIsMenuOpen(false)}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="btn nav-cta" href="#website-form">
            Fill Out Form
          </a>
        </nav>
      </div>
    </header>
  )
}
