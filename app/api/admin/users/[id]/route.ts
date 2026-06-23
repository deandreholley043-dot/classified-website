import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdmin, logAdminAction } from "@/lib/admin-middleware"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userId = Number.parseInt(params.id)
    const body = await request.json()
    const { role, btc_wallet_balance } = body

    // Update user
    await query("UPDATE users SET role = ?, btc_wallet_balance = ? WHERE id = ?", [role, btc_wallet_balance, userId])

    // Log admin action
    await logAdminAction(admin.id, "UPDATE_USER", "user", userId, JSON.stringify(body))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Admin user update error:", error)
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userId = Number.parseInt(params.id)

    // Delete user (cascade will handle related records)
    await query("DELETE FROM users WHERE id = ?", [userId])

    // Log admin action
    await logAdminAction(admin.id, "DELETE_USER", "user", userId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Admin user delete error:", error)
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
}
