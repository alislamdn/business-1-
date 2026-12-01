import { auth } from "@/lib/auth/server"
import { isAllowedEmployeeEmail } from "@/lib/employee"

const handlers = auth.handler()

export const GET = handlers.GET
export const PUT = handlers.PUT
export const PATCH = handlers.PATCH
export const DELETE = handlers.DELETE

export async function POST(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params
  const endpoint = path.join("/")

  if (endpoint === "sign-up/email" || endpoint === "email-otp/send-verification-otp") {
    const body = await request.clone().json().catch(() => null)
    const email = typeof body?.email === "string" ? body.email : ""
    const isEmailVerification = body?.type === "email-verification" || endpoint === "sign-up/email"

    if (!isAllowedEmployeeEmail(email) || (endpoint === "email-otp/send-verification-otp" && !isEmailVerification)) {
      return Response.json({ message: "Unable to complete this request." }, { status: 403 })
    }
  }

  return handlers.POST(request, context)
}
