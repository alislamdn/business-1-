import type { Metadata } from "next"
import { PublicRequestForm } from "@/components/public-request-form"

export const metadata: Metadata = { title: "Project and meeting requests" }

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind } = await searchParams
  const initialKind = kind === "meeting" ? "meeting" : "project"

  return (
    <main className="page wrap">
      <header className="page-heading">
        <div className="eyebrow">Let&apos;s make a plan</div>
        <h1>Tell us what you need.</h1>
        <p>Share a project idea, ask for an update, or request an appointment. Our team will follow up by email.</p>
      </header>
      <PublicRequestForm initialKind={initialKind} />
    </main>
  )
}
