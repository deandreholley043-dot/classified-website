import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { verifyAdminAuth, logAdminAction } from "@/lib/admin-middleware"

export async function DELETE(request: NextRequest, { params }: { params: { ip: string } }) {
  const authResult = await verifyAdminAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const ipAddress = decodeURIComponent(params.ip)

    // Delete the blocked IP
    const [result] = await db.query("DELETE FROM blocked_ips WHERE ip_address = ?", [ipAddress])

    if ((result as any).affectedRows === 0) {
      return NextResponse.json({ error: "IP address not found" }, { status: 404 })
    }

    // Log admin action
    await logAdminAction(authResult.user.id, "unblock_ip", `Unblocked IP: ${ipAddress}`)

    return NextResponse.json({
      success: true,
      message: "IP address unblocked successfully",
    })
  } catch (error) {
    console.error("Error unblocking IP:", error)
    return NextResponse.json({ error: "Failed to unblock IP address" }, { status: 500 })
  }
}
