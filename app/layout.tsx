import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  title: 'Al-Islam MD & Al-Islam D Webskill Academy',
  description: 'Enter Al-Islam MD & Al-Islam D Webskill Academy.',
}

export const viewport: Viewport = {
  themeColor: '#050b14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${geist.variable} font-sans text-foreground antialiased`}>
        {children}
      </body>
    </html>
  )
}
