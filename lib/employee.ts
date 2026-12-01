import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"

export function isAllowedEmployeeEmail(email: string) {
  const allowedEmails = (process.env.EMPLOYEE_EMAILS ?? "")
    .split(/[\s,]+/)
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)

  return allowedEmails.includes(email.trim().toLowerCase())
}

export async function getAuthorizedEmployee() {
  const { data, error } = await auth.getSession()
  const user = data?.user

  if (error || !user || user.emailVerified !== true || !isAllowedEmployeeEmail(user.email)) {
    return null
  }

  return user
}

export async function requireEmployee() {
  const { data } = await auth.getSession()
  if (!data?.user) redirect("/auth/sign-in")

  const user = data.user
  if (user.emailVerified !== true || !isAllowedEmployeeEmail(user.email)) {
    redirect("/access-denied")
  }

  return user
}
