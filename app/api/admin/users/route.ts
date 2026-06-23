import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdmin } from "@/lib/admin-middleware"

export async function GET(request: NextRequest) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const search = searchParams.get("search") || ""
    const offset = (page - 1) * limit

    let users
    let totalCount

    if (search) {
      users = await query<any[]>(
        `SELECT id, email, role, btc_wallet_balance, created_at 
         FROM users 
         WHERE email LIKE ? 
         ORDER BY created_at DESC 
         LIMIT ? OFFSET ?`,
        [`%${search}%`, limit, offset],
      )
      const [count] = await query<any[]>("SELECT COUNT(*) as count FROM users WHERE email LIKE ?", [`%${search}%`])
      totalCount = count.count
    } else {
      users = await query<any[]>(
        "SELECT id, email, role, btc_wallet_balance, created_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?",
        [limit, offset],
      )
      const [count] = await query<any[]>("SELECT COUNT(*) as count FROM users")
      totalCount = count.count
    }

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    })
  } catch (error) {
    console.error("[v0] Admin users fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
