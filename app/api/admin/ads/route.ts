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
    const status = searchParams.get("status") || ""
    const approvalStatus = searchParams.get("approval_status") || ""
    const offset = (page - 1) * limit

    const whereConditions = []
    const params: any[] = []

    if (status) {
      whereConditions.push("a.status = ?")
      params.push(status)
    }

    if (approvalStatus) {
      whereConditions.push("a.approval_status = ?")
      params.push(approvalStatus)
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : ""

    const ads = await query<any[]>(
      `SELECT a.*, u.email as user_email, 
              (SELECT COUNT(*) FROM ad_statistics WHERE ad_id = a.id) as total_views
       FROM ads a 
       JOIN users u ON a.user_id = u.id 
       ${whereClause}
       ORDER BY a.created_at DESC 
       LIMIT ? OFFSET ?`,
      [...params, limit, offset],
    )

    const [count] = await query<any[]>(`SELECT COUNT(*) as count FROM ads a ${whereClause}`, params)

    return NextResponse.json({
      ads,
      pagination: {
        page,
        limit,
        total: count.count,
        totalPages: Math.ceil(count.count / limit),
      },
    })
  } catch (error) {
    console.error("[v0] Admin ads fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch ads" }, { status: 500 })
  }
}
