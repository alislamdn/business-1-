"use client"

import Link from "next/link"
import { useState } from "react"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Al-Islam MD home">
          <span className="brand-mark" aria-hidden="true">AM</span>
          <span>Al-Islam MD<br />Developing Company</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <div className={`nav-links${open ? " is-open" : ""}`} id="site-nav-links">
          <Link href="/index.html#services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/assistant" onClick={() => setOpen(false)}>AI assistant</Link>
          <Link href="/portal" onClick={() => setOpen(false)}>Employee portal</Link>
          <Link className="nav-cta" href="/request" onClick={() => setOpen(false)}>Start a request <span aria-hidden="true">↗</span></Link>
        </div>
      </nav>
    </header>
  )
}
