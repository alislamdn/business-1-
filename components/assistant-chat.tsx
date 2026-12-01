"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"

const prompts = [
  "I need a website for my business. What should I prepare?",
  "I want to update an existing website. Help me describe the changes.",
  "Help me prepare for a project meeting.",
]

export function AssistantChat() {
  const { messages, sendMessage, status, error, stop, clearError } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })
  const [input, setInput] = useState("")
  const busy = status === "submitted" || status === "streaming"

  function send(text: string) {
    const cleanText = text.trim()
    if (!cleanText || busy) return
    sendMessage({ text: cleanText })
    setInput("")
  }

  return (
    <section className="chat-shell card" aria-label="Al-Islam MD project assistant">
      <div className="chat-head">
        <strong>Project assistant</strong>
        <p>Ask about websites, updates, forms, or planning a meeting.</p>
      </div>
      <div className="chat-messages" aria-live="polite" aria-relevant="additions text">
        {messages.length === 0 && (
          <div className="chat-message">
            Assalamu alaikum. Tell me what you&apos;re hoping to build or update, and I&apos;ll help you turn it into a clear next step.
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={`chat-message${message.role === "user" ? " user" : ""}`}>
            <span className="sr-only">{message.role === "user" ? "You: " : "Assistant: "}</span>
            {message.parts.map((part, index) => part.type === "text" ? <span key={`${message.id}-${index}`}>{part.text}</span> : null)}
          </div>
        ))}
        {busy && <p className="muted" role="status">Thinking…</p>}
        {error && (
          <p className="status-message error" role="alert">
            The assistant couldn&apos;t respond. Check your connection and try again. <button className="link-button" type="button" onClick={clearError}>Dismiss</button>
          </p>
        )}
      </div>
      {messages.length === 0 && (
        <div className="quick-prompts" aria-label="Suggested questions">
          {prompts.map((prompt) => <button key={prompt} type="button" onClick={() => send(prompt)}>{prompt}</button>)}
        </div>
      )}
      <form className="chat-form" onSubmit={(event) => { event.preventDefault(); send(input) }}>
        <label className="sr-only" htmlFor="assistant-input">Message the project assistant</label>
        <textarea id="assistant-input" value={input} onChange={(event) => setInput(event.target.value)} maxLength={4000} placeholder="Describe your idea or question…" disabled={busy} />
        {busy ? <button className="button secondary" type="button" onClick={stop}>Stop</button> : <button className="button" type="submit" disabled={!input.trim()}>Send</button>}
      </form>
    </section>
  )
}
