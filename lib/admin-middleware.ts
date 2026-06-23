import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { query } from "./db"

export interface AdminUser {
  id: number
  email: string
  role: string
}

export async function verifyAdmin(request: NextRequest): Promise<AdminUser | null> {
  try {
    // Get user ID from authorization header or cookie
    const authHeader = request.headers.get("authorization")
    const userId = authHeader?.replace("Bearer ", "")

    if (!userId) {
      return null
    }

    // Query user from database
    const users = await query<any[]>("SELECT id, email, role FROM users WHERE id = ? AND role = 'admin'", [userId])

    if (users.length === 0) {
      return null
    }

    return users[0] as AdminUser
  } catch (error) {
    console.error("[v0] Admin verification error:", error)
    return null
  }
}

export async function verifyAdminAuth(
  request: NextRequest,
): Promise<NextResponse | { userId: string; user: AdminUser }> {
  try {
    const authHeader = request.headers.get("authorization")
    const userId = authHeader?.replace("Bearer ", "")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const users = await query<any[]>("SELECT id, email, role FROM users WHERE id = ? AND role = 'admin'", [userId])

    if (users.length === 0) {
      return NextResponse.json({ error: "Forbidden - Admin access required" }, { status: 403 })
    }

    return { userId, user: users[0] as AdminUser }
  } catch (error) {
    console.error("[v0] Admin verification error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function logAdminAction(
  adminId: number | string,
  action: string,
  details?: string,
  targetType?: string,
  targetId?: number,
) {
  try {
    await query("INSERT INTO audit_logs (admin_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)", [
      adminId,
      action,
      targetType || null,
      targetId || null,
      details || null,
    ])
  } catch (error) {
    console.error("[v0] Failed to log admin action:", error)
  }
}
