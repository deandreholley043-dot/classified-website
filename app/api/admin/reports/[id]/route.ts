import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdmin, logAdminAction } from "@/lib/admin-middleware"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const reportId = Number.parseInt(params.id)
    const body = await request.json()
    const { status, admin_notes } = body

    // Update report
    await query("UPDATE reports SET status = ?, admin_notes = ?, reviewed_at = NOW() WHERE id = ?", [
      status,
      admin_notes || null,
      reportId,
    ])

    // Log admin action
    await logAdminAction(admin.id, "REVIEW_REPORT", "report", reportId, JSON.stringify(body))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Admin report update error:", error)
    return NextResponse.json({ error: "Failed to update report" }, { status: 500 })
  }
}
