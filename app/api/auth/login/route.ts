import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyPassword } from "@/lib/password"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Find user by email
    const users = await query<any[]>(
      "SELECT id, email, name, avatar, role, btc_balance, eth_balance, usdc_balance, usdt_balance, password_hash FROM users WHERE email = ?",
      [email],
    )

    if (users.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const user = users[0]

    // Verify password using the hash already fetched
    const isValid = await verifyPassword(password, user.password_hash)

    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
        btcBalance: Number.parseFloat(user.btc_balance || 0),
        ethBalance: Number.parseFloat(user.eth_balance || 0),
        usdcBalance: Number.parseFloat(user.usdc_balance || 0),
        usdtBalance: Number.parseFloat(user.usdt_balance || 0),
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
