import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { hashPassword } from "@/lib/password"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json()

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 })
    }

    // Check if user already exists
    const existingUsers = await query<any[]>("SELECT id FROM users WHERE email = ?", [email])

    if (existingUsers.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const userId = `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    await query(
      "INSERT INTO users (id, email, password_hash, name, role, btc_balance, eth_balance, usdc_balance, usdt_balance, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [userId, email, passwordHash, name, "user", 0, 0, 0, 0, new Date().toISOString()],
    )

    return NextResponse.json({
      user: {
        id: userId,
        email,
        name,
        avatar: null,
        role: "user",
        btcBalance: 0,
        ethBalance: 0,
        usdcBalance: 0,
        usdtBalance: 0,
      },
    })
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Signup failed" }, { status: 500 })
  }
}
