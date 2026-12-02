import type { Metadata, Viewport } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"
import { ContactRibbon } from "@/components/contact-ribbon"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" })

const siteDescription =
  "Professional business solutions, education websites, and Al-Islam D Webskill Academy for digital development and academic excellence."

export const metadata: Metadata = {
  title: {
    default: "Al-Islam MD & Al-Islam D Webskill Academy | Business & Education Solutions",
    template: "%s | Al-Islam MD",
  },
  description: siteDescription,
  applicationName: "Al-Islam MD",
  openGraph: {
    title: "Al-Islam MD - Al-Islam D Webskill Academy",
    description: siteDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050a14",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <ContactRibbon />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
