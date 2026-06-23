import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { verifyAdminAuth, logAdminAction } from "@/lib/admin-middleware"

export async function GET(request: NextRequest) {
  const authResult = await verifyAdminAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const [blockedIps] = await db.query(`
      SELECT 
        bi.id,
        bi.ip_address,
        bi.reason,
        bi.blocked_at,
        u.email as blocked_by_email,
        u.username as blocked_by_username
      FROM blocked_ips bi
      JOIN users u ON bi.blocked_by = u.id
      ORDER BY bi.blocked_at DESC
    `)

    return NextResponse.json({ blockedIps })
  } catch (error) {
    console.error("Error fetching blocked IPs:", error)
    return NextResponse.json({ error: "Failed to fetch blocked IPs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const authResult = await verifyAdminAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const { ipAddress, reason } = await request.json()

    if (!ipAddress) {
      return NextResponse.json({ error: "IP address is required" }, { status: 400 })
    }

    // Check if IP is already blocked
    const [existing] = await db.query("SELECT id FROM blocked_ips WHERE ip_address = ?", [ipAddress])

    if (Array.isArray(existing) && existing.length > 0) {
      return NextResponse.json({ error: "IP address is already blocked" }, { status: 400 })
    }

    // Block the IP
    await db.query("INSERT INTO blocked_ips (ip_address, reason, blocked_by) VALUES (?, ?, ?)", [
      ipAddress,
      reason || "No reason provided",
      authResult.user.id,
    ])

    // Log admin action
    await logAdminAction(authResult.user.id, "block_ip", `Blocked IP: ${ipAddress}`)

    return NextResponse.json({
      success: true,
      message: "IP address blocked successfully",
    })
  } catch (error) {
    console.error("Error blocking IP:", error)
    return NextResponse.json({ error: "Failed to block IP address" }, { status: 500 })
  }
}
