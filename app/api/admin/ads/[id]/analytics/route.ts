import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdminAuth } from "@/lib/admin-middleware"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const authResult = await verifyAdminAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const adId = params.id

    // Get total views
    const [ad] = (await query(`SELECT views, clicks FROM ads WHERE id = ?`, [adId])) as any[]

    // Get visitor analytics grouped by city
    const cityStats = (await query(
      `SELECT 
        city,
        region,
        country,
        COUNT(*) as visitor_count,
        COUNT(DISTINCT ip_address) as unique_visitors
       FROM visitor_analytics
       WHERE ad_id = ?
       GROUP BY city, region, country
       ORDER BY visitor_count DESC`,
      [adId],
    )) as any[]

    // Get recent visitors
    const recentVisitors = (await query(
      `SELECT 
        ip_address,
        city,
        region,
        country,
        user_agent,
        created_at
       FROM visitor_analytics
       WHERE ad_id = ?
       ORDER BY created_at DESC
       LIMIT 50`,
      [adId],
    )) as any[]

    // Get visitor timeline (last 30 days)
    const timeline = (await query(
      `SELECT 
        DATE(created_at) as date,
        COUNT(*) as views,
        COUNT(DISTINCT ip_address) as unique_visitors
       FROM visitor_analytics
       WHERE ad_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
       GROUP BY DATE(created_at)
       ORDER BY date ASC`,
      [adId],
    )) as any[]

    return NextResponse.json({
      totalViews: ad?.views || 0,
      totalClicks: ad?.clicks || 0,
      cityStats,
      recentVisitors,
      timeline,
    })
  } catch (error) {
    console.error("Get analytics error:", error)
    return NextResponse.json({ error: "Failed to get analytics" }, { status: 500 })
  }
}
