import { gateway } from "@ai-sdk/gateway"
import { convertToModelMessages, streamText, type UIMessage } from "ai"
import { NextResponse } from "next/server"
import { z } from "zod"

export const maxDuration = 30

const messageSchema = z.object({
  id: z.string().max(120),
  role: z.enum(["user", "assistant"]),
  parts: z.array(z.object({ type: z.string(), text: z.string().max(4000).optional() })).max(20),
})

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0)
  if (length > 80_000) return NextResponse.json({ error: "Conversation is too large." }, { status: 413 })

  const body = await request.json().catch(() => null)
  const parsed = z.object({ messages: z.array(messageSchema).min(1).max(20) }).safeParse(body)
  if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") {
    return NextResponse.json({ error: "Please send a text message to continue." }, { status: 400 })
  }

  const messages = parsed.data.messages.map((message) => ({
    ...message,
    parts: message.parts.filter((part) => part.type === "text" && typeof part.text === "string"),
  })) as UIMessage[]
  const totalCharacters = messages.reduce((total, message) => total + message.parts.reduce((sum, part) => sum + (part.type === "text" ? part.text.length : 0), 0), 0)
  if (totalCharacters > 24_000) return NextResponse.json({ error: "Conversation is too large." }, { status: 413 })

  try {
    const result = streamText({
      model: gateway("openai/gpt-6-luna-fast"),
      system: "You are the Al-Islam MD Developing Company project assistant. Help prospective customers clarify website purchases, new builds, website updates, project forms, and meeting preparation. Ask concise follow-up questions and offer a short, practical brief they can paste into the project request form. Never invent prices, project guarantees, or availability. You cannot access or change a customer's website, submit forms, schedule appointments, issue invoices, or process payments. Direct customers to /request for project requests and meeting requests, and /pay for an existing approved quote. Never ask for passwords, card numbers, or other secrets. If asked for an action that needs company staff, explain the secure form or employee follow-up path.",
      messages: await convertToModelMessages(messages),
      maxOutputTokens: 700,
    })

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("[assistant] Generation failed", error)
    return NextResponse.json({ error: "The assistant is temporarily unavailable." }, { status: 503 })
  }
}
