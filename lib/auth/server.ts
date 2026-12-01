import "server-only"

import { createNeonAuth } from "@neon/auth/next/server"

const baseUrl = process.env.NEON_AUTH_BASE_URL ?? process.env.VITE_NEON_AUTH_URL
const cookieSecret = process.env.BETTER_AUTH_SECRET

if (!baseUrl) {
  throw new Error("Neon Auth is not configured")
}

if (!cookieSecret || cookieSecret.length < 32) {
  throw new Error("BETTER_AUTH_SECRET must be set to at least 32 characters")
}

export const auth = createNeonAuth({
  baseUrl,
  cookies: {
    secret: cookieSecret,
    sameSite: process.env.NODE_ENV === "development" ? "none" : "lax",
  },
})
