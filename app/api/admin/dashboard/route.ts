import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdmin } from "@/lib/admin-middleware"

export async function GET(request: NextRequest) {
  try {
    // Verify admin authentication
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get total counts
    const [totalUsers] = await query<any[]>("SELECT COUNT(*) as count FROM users")
    const [totalAds] = await query<any[]>("SELECT COUNT(*) as count FROM ads")
    const [pendingAds] = await query<any[]>("SELECT COUNT(*) as count FROM ads WHERE approval_status = 'pending'")
    const [activeAds] = await query<any[]>(
      "SELECT COUNT(*) as count FROM ads WHERE status = 'active' AND approval_status = 'approved'",
    )
    const [totalRevenue] = await query<any[]>(
      "SELECT SUM(amount_usd) as total FROM transactions WHERE type = 'payment'",
    )

    // Get recent ads
    const recentAds = await query<any[]>(
      `SELECT a.*, u.email as user_email 
       FROM ads a 
       JOIN users u ON a.user_id = u.id 
       ORDER BY a.created_at DESC 
       LIMIT 10`,
    )

    // Get recent users
    const recentUsers = await query<any[]>(
      "SELECT id, email, role, btc_wallet_balance, created_at FROM users ORDER BY created_at DESC LIMIT 10",
    )

    // Get ads by status
    const adsByStatus = await query<any[]>(
      `SELECT status, COUNT(*) as count 
       FROM ads 
       WHERE approval_status = 'approved'
       GROUP BY status`,
    )

    // Get ads by category
    const adsByCategory = await query<any[]>("SELECT category, COUNT(*) as count FROM ads GROUP BY category")

    return NextResponse.json({
      stats: {
        totalUsers: totalUsers[0].count,
        totalAds: totalAds[0].count,
        pendingAds: pendingAds[0].count,
        activeAds: activeAds[0].count,
        totalRevenue: totalRevenue[0].total || 0,
      },
      recentAds,
      recentUsers,
      adsByStatus,
      adsByCategory,
    })
  } catch (error) {
    console.error("[v0] Admin dashboard error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
