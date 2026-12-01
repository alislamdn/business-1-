"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { isAllowedEmployeeEmail } from "@/lib/employee"

const signInSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
})

const signUpSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128),
})

export type AuthActionState = { error?: string; success?: boolean; email?: string } | null

export async function signInEmployee(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success || !isAllowedEmployeeEmail(parsed.data.email)) {
    return { error: "Unable to sign in. Check your details and employee access." }
  }

  const { error } = await auth.signIn.email(parsed.data)
  if (error) {
    return { error: "Unable to sign in. Check your details, email verification, and employee access." }
  }

  redirect("/portal")
}

export async function signUpEmployee(_previous: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success || !isAllowedEmployeeEmail(parsed.data.email)) {
    return { error: "This address is not authorized to create an employee account." }
  }

  const { error } = await auth.signUp.email(parsed.data)
  if (error) {
    return { error: "Unable to create an account. Check the details or try signing in." }
  }

  return { success: true, email: parsed.data.email }
}

export async function signOutEmployee() {
  await auth.signOut()
  redirect("/")
}
