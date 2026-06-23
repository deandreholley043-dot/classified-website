import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getClientIP, getLocationFromIP } from "@/lib/geolocation"
import { isIpBlocked } from "@/lib/ip-blocker"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const adId = params.id

    // Get client IP and geolocation
    const ip = getClientIP(request)

    const blocked = await isIpBlocked(ip)
    if (blocked) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const location = await getLocationFromIP(ip)
    const userAgent = request.headers.get("user-agent") || "Unknown"

    // Insert visitor analytics
    await query(
      `INSERT INTO visitor_analytics (id, ad_id, ip_address, city, region, country, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [uuidv4(), adId, location.ip, location.city, location.region, location.country, userAgent],
    )

    // Increment view count on ad
    await query(`UPDATE ads SET views = views + 1 WHERE id = ?`, [adId])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Track view error:", error)
    return NextResponse.json({ error: "Failed to track view" }, { status: 500 })
  }
}
