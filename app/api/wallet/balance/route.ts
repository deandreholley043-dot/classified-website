import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    let userId = searchParams.get("userId")

    // If no userId provided, try to get from cookie/session
    if (!userId) {
      const cookieStore = await cookies()
      const userCookie = cookieStore.get("user")
      if (userCookie) {
        try {
          const userData = JSON.parse(userCookie.value)
          userId = userData.id
        } catch {
          // Invalid cookie
        }
      }
    }

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const result = await query<any[]>(
      `SELECT btc_balance, eth_balance, usdc_balance, usdt_balance FROM users WHERE id = ?`,
      [userId],
    )

    if (!result || result.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const user = result[0]
    const btc = Number.parseFloat(user.btc_balance || 0)
    const eth = Number.parseFloat(user.eth_balance || 0)
    const usdc = Number.parseFloat(user.usdc_balance || 0)
    const usdt = Number.parseFloat(user.usdt_balance || 0)

    // Calculate USD values
    const rates = { btc: 95000, eth: 3500, usdc: 1, usdt: 1 }
    const totalUsd = btc * rates.btc + eth * rates.eth + usdc * rates.usdc + usdt * rates.usdt

    return NextResponse.json({
      balances: {
        btc,
        eth,
        usdc,
        usdt,
      },
      usdValues: {
        btc: btc * rates.btc,
        eth: eth * rates.eth,
        usdc: usdc * rates.usdc,
        usdt: usdt * rates.usdt,
      },
      totalUsd,
    })
  } catch (error) {
    console.error("[v0] Balance fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch balance" }, { status: 500 })
  }
}
