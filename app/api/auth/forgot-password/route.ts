import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // Check if user exists
    const [users] = await db.query("SELECT id, email, name FROM users WHERE email = ?", [email])

    if (!Array.isArray(users) || users.length === 0) {
      // Don't reveal if email exists or not for security
      return NextResponse.json({
        message: "If an account exists with this email, a password reset link has been sent.",
      })
    }

    const user = users[0]

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex")
    const expiresAt = new Date(Date.now() + 3600000) // 1 hour from now

    // Store reset token in database
    await db.query("INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?, ?, ?)", [
      user.id,
      resetToken,
      expiresAt,
    ])

    // In a real application, you would send an email here
    // For now, we'll return the reset link in the response
    const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`

    return NextResponse.json({
      message: "If an account exists with this email, a password reset link has been sent.",
      // In production, remove this and send via email instead
      resetLink: resetLink,
      debug: process.env.NODE_ENV === "development" ? { resetLink } : undefined,
    })
  } catch (error) {
    console.error("Forgot password error:", error)
    return NextResponse.json({ error: "Failed to process password reset request" }, { status: 500 })
  }
}
