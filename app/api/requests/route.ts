import { NextResponse } from "next/server"
import { z } from "zod"
import { db } from "@/lib/db"
import { businessRequests } from "@/lib/db/schema"

const requestSchema = z.object({
  requestType: z.enum(["project", "meeting"]),
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(254),
  service: z.string().trim().min(2).max(120),
  notes: z.string().trim().min(10).max(6000),
  preferredAt: z.string().min(16).max(40).optional(),
  website: z.string().max(500).optional(),
})

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > 16_000) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 })
  }

  const body = await request.json().catch(() => null)
  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the required fields." }, { status: 400 })
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true })
  }

  const preferredAt = parsed.data.preferredAt ? new Date(parsed.data.preferredAt) : null
  if (parsed.data.requestType === "meeting") {
    const minTime = Date.now() + 30 * 60 * 1000
    const maxTime = Date.now() + 90 * 24 * 60 * 60 * 1000
    if (!preferredAt || !Number.isFinite(preferredAt.getTime()) || preferredAt.getTime() < minTime || preferredAt.getTime() > maxTime) {
      return NextResponse.json({ error: "Choose a meeting time at least 30 minutes from now and within 90 days." }, { status: 400 })
    }
  }

  try {
    await db.insert(businessRequests).values({
      userId: "public-intake",
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail.toLowerCase(),
      requestType: parsed.data.requestType,
      service: parsed.data.service,
      notes: parsed.data.notes,
      preferredAt: parsed.data.requestType === "meeting" ? preferredAt : null,
    })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error("[requests] Could not save customer request", error)
    return NextResponse.json({ error: "We could not save your request. Please try again." }, { status: 500 })
  }
}
