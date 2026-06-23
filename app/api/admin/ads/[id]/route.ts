import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdmin, logAdminAction } from "@/lib/admin-middleware"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const adId = Number.parseInt(params.id)
    const body = await request.json()
    const { approval_status, status, rejection_reason } = body

    // Update ad
    if (approval_status) {
      await query("UPDATE ads SET approval_status = ?, rejection_reason = ?, approved_at = ? WHERE id = ?", [
        approval_status,
        rejection_reason || null,
        approval_status === "approved" ? new Date() : null,
        adId,
      ])
    }

    if (status) {
      await query("UPDATE ads SET status = ? WHERE id = ?", [status, adId])
    }

    // Log admin action
    await logAdminAction(admin.id, "UPDATE_AD", "ad", adId, JSON.stringify(body))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Admin ad update error:", error)
    return NextResponse.json({ error: "Failed to update ad" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const adId = Number.parseInt(params.id)

    // Delete ad
    await query("DELETE FROM ads WHERE id = ?", [adId])

    // Log admin action
    await logAdminAction(admin.id, "DELETE_AD", "ad", adId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Admin ad delete error:", error)
    return NextResponse.json({ error: "Failed to delete ad" }, { status: 500 })
  }
}
