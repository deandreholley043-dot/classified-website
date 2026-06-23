import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { query } from "@/lib/db"

// Lightweight event tracking API - target response time: <50ms
export async function POST(request: Request) {
  const startTime = Date.now()
  
  try {
    const body = await request.json()
    const { event, vid, sid, url, path, title, referrer, ts, device, data } = body

    if (!event || !vid || !sid) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get IP from headers
    const headersList = await headers()
    const ip = headersList.get("x-forwarded-for")?.split(",")[0] || 
               headersList.get("x-real-ip") || 
               "unknown"
    const userAgent = headersList.get("user-agent") || ""

    // Hash IP for privacy
    const hashedIp = await hashIp(ip)

    // Generate event ID
    const eventId = `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

    // Store event
    await query(
      `INSERT INTO events (id, session_id, visitor_id, event_type, event_data, page_url, page_title, referrer, ip_hash, user_agent, device_type, browser, os, screen_size, language, timestamp) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        eventId,
        sid,
        vid,
        event,
        JSON.stringify(data || {}),
        path || url,
        title,
        referrer,
        hashedIp,
        userAgent,
        device?.type || "unknown",
        device?.browser || "unknown",
        device?.os || "unknown",
        device?.screen || "unknown",
        device?.language || "en",
        new Date(ts || Date.now()).toISOString(),
      ]
    )

    // Update or create session
    await updateSession(sid, vid, hashedIp, userAgent, referrer, path || url)

    // Track specific events for listings
    if (event === "page_view" && path?.startsWith("/ad/")) {
      const adId = path.split("/ad/")[1]?.split("?")[0]
      if (adId) {
        await incrementListingStat(adId, "detail_views")
      }
    } else if (event === "contact_click" || event === "phone_click" || event === "website_click") {
      const adId = extractAdId(path || url)
      if (adId) {
        const statField = event === "phone_click" ? "phone_clicks" : 
                         event === "website_click" ? "website_clicks" : "contact_clicks"
        await incrementListingStat(adId, statField)
      }
    }

    const responseTime = Date.now() - startTime
    return NextResponse.json({ 
      success: true, 
      eventId,
      responseTime: `${responseTime}ms`
    })
  } catch (error) {
    console.error("[v0] Track event error:", error)
    return NextResponse.json({ error: "Failed to track event" }, { status: 500 })
  }
}

// Simple hash function for IP privacy
async function hashIp(ip: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(ip + "postithere-salt-2024")
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("")
}

// Update or create visitor session
async function updateSession(
  sid: string, 
  vid: string, 
  ipHash: string, 
  userAgent: string, 
  referrer: string | null, 
  landingPage: string
) {
  try {
    // Check if session exists
    const sessions = await query<any[]>(
      "SELECT id, page_views FROM visitor_sessions WHERE id = ?",
      [sid]
    )

    if (sessions.length > 0) {
      // Update existing session
      await query(
        "UPDATE visitor_sessions SET last_activity = ?, page_views = ? WHERE id = ?",
        [new Date().toISOString(), (sessions[0].page_views || 0) + 1, sid]
      )
    } else {
      // Create new session (geo lookup would happen here in production)
      await query(
        `INSERT INTO visitor_sessions (id, visitor_id, visitor_ip, user_agent, referrer, landing_page, last_activity, page_views) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [sid, vid, ipHash, userAgent, referrer, landingPage, new Date().toISOString(), 1]
      )
    }
  } catch (error) {
    console.error("[v0] Session update error:", error)
  }
}

// Increment listing statistics
async function incrementListingStat(adId: string, field: string) {
  try {
    const stats = await query<any[]>(
      "SELECT id FROM listing_stats WHERE listing_id = ?",
      [adId]
    )

    if (stats.length > 0) {
      await query(
        `UPDATE listing_stats SET ${field} = ${field} + 1 WHERE listing_id = ?`,
        [adId]
      )
    } else {
      // Create new stats record
      const id = `ls-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const initialStats: Record<string, any> = {
        impressions: 0,
        unique_impressions: 0,
        detail_views: 0,
        contact_clicks: 0,
        phone_clicks: 0,
        website_clicks: 0,
        favorite_saves: 0,
        shares: 0,
        reports_filed: 0,
        search_appearances: 0,
        bump_count: 0,
      }
      initialStats[field] = 1

      await query(
        `INSERT INTO listing_stats (id, listing_id, impressions, unique_impressions, detail_views, contact_clicks, phone_clicks, website_clicks, favorite_saves, shares, reports_filed, search_appearances, bump_count, created_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id, adId,
          initialStats.impressions, initialStats.unique_impressions, initialStats.detail_views,
          initialStats.contact_clicks, initialStats.phone_clicks, initialStats.website_clicks,
          initialStats.favorite_saves, initialStats.shares, initialStats.reports_filed,
          initialStats.search_appearances, initialStats.bump_count,
          new Date().toISOString()
        ]
      )
    }
  } catch (error) {
    console.error("[v0] Listing stat update error:", error)
  }
}

// Extract ad ID from URL
function extractAdId(url: string): string | null {
  const match = url.match(/\/ad\/([^/?]+)/)
  return match ? match[1] : null
}
