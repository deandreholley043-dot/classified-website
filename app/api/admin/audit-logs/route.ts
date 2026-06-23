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
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = (page - 1) * limit

    const logs = await query<any[]>(
      `SELECT al.*, u.email as admin_email
       FROM audit_logs al
       JOIN users u ON al.admin_id = u.id
       ORDER BY al.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset],
    )

    const [count] = await query<any[]>("SELECT COUNT(*) as count FROM audit_logs")

    return NextResponse.json({
      logs,
      pagination: {
        page,
        limit,
        total: count.count,
        totalPages: Math.ceil(count.count / limit),
      },
    })
  } catch (error) {
    console.error("[v0] Admin audit logs fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch audit logs" }, { status: 500 })
  }
}
