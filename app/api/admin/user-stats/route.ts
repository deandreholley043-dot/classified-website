import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get("days") || "30")

    const now = Date.now()
    const startTime = now - days * 24 * 60 * 60 * 1000

    const users = await query<any[]>("SELECT * FROM users")
    const ads = await query<any[]>("SELECT * FROM ads")
    const payments = await query<any[]>("SELECT * FROM payment_stats")

    // Filter recent users
    const recentUsers = users.filter(u => new Date(u.created_at).getTime() > startTime)
    const todayStart = new Date().setHours(0, 0, 0, 0)
    const activeToday = users.filter(u => 
      u.last_login && new Date(u.last_login).getTime() > todayStart
    ).length

    // Role breakdown
    const roleBreakdown: Record<string, number> = {}
    users.forEach(u => {
      const role = u.role || "user"
      roleBreakdown[role] = (roleBreakdown[role] || 0) + 1
    })

    // User listing counts
    const userListingCounts: Record<string, number> = {}
    ads.forEach(a => {
      if (a.user_id) {
        userListingCounts[a.user_id] = (userListingCounts[a.user_id] || 0) + 1
      }
    })

    // User revenue
    const userRevenue: Record<string, number> = {}
    payments.filter(p => p.status === "completed").forEach(p => {
      if (p.user_id) {
        userRevenue[p.user_id] = (userRevenue[p.user_id] || 0) + (p.amount_usd || 0)
      }
    })

    // Enrich users with stats
    const enrichedUsers = users.map(u => ({
      ...u,
      listing_count: userListingCounts[u.id] || 0,
      total_revenue: userRevenue[u.id] || 0,
      activity_score: (userListingCounts[u.id] || 0) * 10 + (u.login_count || 0) * 2,
    }))

    // Top by listings
    const topByListings = [...enrichedUsers]
      .sort((a, b) => b.listing_count - a.listing_count)
      .slice(0, 10)

    // Top by revenue
    const topByRevenue = [...enrichedUsers]
      .sort((a, b) => b.total_revenue - a.total_revenue)
      .slice(0, 10)

    // Most active
    const mostActive = [...enrichedUsers]
      .sort((a, b) => b.activity_score - a.activity_score)
      .slice(0, 10)

    // Status counts
    const verifiedUsers = users.filter(u => u.is_verified || u.verified).length
    const unverifiedUsers = users.filter(u => !u.is_verified && !u.verified).length
    const bannedUsers = users.filter(u => u.is_banned || u.banned || u.status === "banned").length

    return NextResponse.json({
      totalUsers: users.length,
      newUsers: recentUsers.length,
      activeUsers: users.filter(u => u.last_login).length,
      activeToday,
      bannedUsers,
      verifiedUsers,
      unverifiedUsers,
      roleBreakdown,
      topByListings,
      topByRevenue,
      mostActive,
      users: enrichedUsers,
    })
  } catch (error) {
    console.error("[v0] User stats error:", error)
    return NextResponse.json({ error: "Failed to fetch user stats" }, { status: 500 })
  }
}
