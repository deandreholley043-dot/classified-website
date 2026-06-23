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
    const status = searchParams.get("status") || "pending"

    const reports = await query<any[]>(
      `SELECT r.*, 
              a.title as ad_title,
              reporter.email as reporter_email,
              ad_owner.email as ad_owner_email
       FROM reports r
       JOIN ads a ON r.ad_id = a.id
       JOIN users reporter ON r.user_id = reporter.id
       JOIN users ad_owner ON a.user_id = ad_owner.id
       WHERE r.status = ?
       ORDER BY r.created_at DESC`,
      [status],
    )

    return NextResponse.json({ reports })
  } catch (error) {
    console.error("[v0] Admin reports fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 })
  }
}
