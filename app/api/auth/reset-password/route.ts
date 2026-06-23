import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { hashPassword } from "@/lib/password"

export async function POST(request: NextRequest) {
  try {
    const { token, password } = await request.json()

    if (!token || !password) {
      return NextResponse.json({ error: "Token and password are required" }, { status: 400 })
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters long" }, { status: 400 })
    }

    // Find valid reset token
    const [tokens] = await db.query(
      `SELECT prt.*, u.id as user_id, u.email 
       FROM password_reset_tokens prt
       JOIN users u ON prt.user_id = u.id
       WHERE prt.token = ? 
       AND prt.used = FALSE 
       AND prt.expires_at > NOW()`,
      [token],
    )

    if (!Array.isArray(tokens) || tokens.length === 0) {
      return NextResponse.json({ error: "Invalid or expired reset token" }, { status: 400 })
    }

    const resetToken = tokens[0]

    // Hash new password
    const hashedPassword = await hashPassword(password)

    // Update user password
    await db.query("UPDATE users SET password_hash = ? WHERE id = ?", [hashedPassword, resetToken.user_id])

    // Mark token as used
    await db.query("UPDATE password_reset_tokens SET used = TRUE WHERE id = ?", [resetToken.id])

    return NextResponse.json({
      message: "Password has been reset successfully",
    })
  } catch (error) {
    console.error("Reset password error:", error)
    return NextResponse.json({ error: "Failed to reset password" }, { status: 500 })
  }
}
