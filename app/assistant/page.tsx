import type { Metadata } from "next"
import Link from "next/link"
import { AssistantChat } from "@/components/assistant-chat"

export const metadata: Metadata = { title: "AI website project assistant" }

export default function AssistantPage() {
  return (
    <main className="page wrap">
      <header className="page-heading">
        <div className="eyebrow">Your project, clearer</div>
        <h1>Plan your next step with AI.</h1>
        <p>Talk through a new website, an update, or a meeting. The assistant can help shape your brief and point you to the right form.</p>
      </header>
      <div className="assistant-layout">
        <AssistantChat />
        <aside className="chat-side card" aria-labelledby="assistant-actions-title">
          <h2 id="assistant-actions-title">Ready to take action?</h2>
          <p>The assistant can help you prepare; you review and submit every request yourself.</p>
          <div className="shortcut-list">
            <Link className="shortcut" href="/request"><span>Start a website request</span><span aria-hidden="true">↗</span></Link>
            <Link className="shortcut" href="/request?kind=meeting"><span>Request a meeting</span><span aria-hidden="true">↗</span></Link>
            <Link className="shortcut" href="/pay"><span>Pay an approved quote</span><span aria-hidden="true">↗</span></Link>
          </div>
          <p className="muted" style={{ marginTop: 20 }}>Never share passwords, card numbers, or other sensitive account details in chat.</p>
        </aside>
      </div>
    </main>
  )
}
