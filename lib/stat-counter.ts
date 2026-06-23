import { query } from "./db"
import { STAT_CONFIG, scFetchJson } from "./stat-counter-config"

export interface VisitorSession {
  id: string
  visitor_ip: string
  user_agent: string
  referrer?: string
  landing_page: string
  last_activity: Date
  page_views: number
  city?: string
  region?: string
  country?: string
  latitude?: number
  longitude?: number
}

export interface PageView {
  id: string
  session_id: string
  page_url: string
  page_title: string
  timestamp: Date
  time_on_page?: number
}

// Fetch geolocation data from IP
export async function fetchGeoData(ip: string): Promise<any> {
  try {
    const url = `${STAT_CONFIG.GEO_API_URL}${ip}?fields=${STAT_CONFIG.GEO_API_FIELDS}`
    const data = await scFetchJson(url, STAT_CONFIG.GEO_API_TIMEOUT)

    return data?.status === "success" ? data : null
  } catch (error) {
    console.error("[v0] Geo lookup failed:", error)
    return null
  }
}

// Track visitor session
export async function trackSession(
  ip: string,
  userAgent: string,
  referrer: string | null,
  landingPage: string,
): Promise<string | null> {
  try {
    // Check for existing active session (using config timeout)
    const sessions = await query<any[]>(
      `SELECT id FROM visitor_sessions 
       WHERE visitor_ip = ? 
       AND last_activity > DATE_SUB(NOW(), INTERVAL ${STAT_CONFIG.SESSION_TIMEOUT_MINUTES} MINUTE)
       ORDER BY last_activity DESC 
       LIMIT 1`,
      [ip],
    )

    if (sessions.length > 0) {
      // Update existing session
      await query(
        `UPDATE visitor_sessions 
         SET last_activity = NOW(), page_views = page_views + 1 
         WHERE id = ?`,
        [sessions[0].id],
      )
      return sessions[0].id
    }

    // Create new session with geo data
    const geoData = await fetchGeoData(ip)

    const result = await query<any>(
      `INSERT INTO visitor_sessions 
       (visitor_ip, user_agent, referrer, landing_page, last_activity, page_views, city, region, country, latitude, longitude) 
       VALUES (?, ?, ?, ?, NOW(), 1, ?, ?, ?, ?, ?)`,
      [
        ip,
        userAgent,
        referrer,
        landingPage,
        geoData?.city || null,
        geoData?.regionName || null,
        geoData?.country || null,
        geoData?.lat || null,
        geoData?.lon || null,
      ],
    )

    return result.insertId?.toString() || null
  } catch (error) {
    console.error("[v0] Session tracking error:", error)
    return null
  }
}

// Track page view
export async function trackPageView(sessionId: string, pageUrl: string, pageTitle: string): Promise<void> {
  try {
    await query(
      `INSERT INTO page_views (session_id, page_url, page_title, timestamp) 
       VALUES (?, ?, ?, NOW())`,
      [sessionId, pageUrl, pageTitle],
    )
  } catch (error) {
    console.error("[v0] Page view tracking error:", error)
  }
}

// Get visitor statistics - simplified for in-memory database
export async function getVisitorStats(startDate?: Date, endDate?: Date) {
  try {
    // Get all sessions and filter in JavaScript (simpler than complex SQL)
    const allSessions = await query<any[]>("SELECT * FROM visitor_sessions")
    const allPageViews = await query<any[]>("SELECT * FROM page_views")

    // Filter by date range (default: last 7 days)
    const now = Date.now()
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000
    const filterStart = startDate ? startDate.getTime() : sevenDaysAgo
    const filterEnd = endDate ? endDate.getTime() : now

    const filteredSessions = allSessions.filter((s) => {
      const sessionTime = new Date(s.last_activity).getTime()
      return sessionTime >= filterStart && sessionTime <= filterEnd
    })

    const sessionIds = new Set(filteredSessions.map((s) => s.id))
    const filteredPageViews = allPageViews.filter((pv) => sessionIds.has(pv.session_id))

    // Total unique visitors (by IP)
    const uniqueIps = new Set(filteredSessions.map((s) => s.visitor_ip))
    const totalVisitors = uniqueIps.size

    // Total page views
    const totalPageViews = filteredPageViews.length

    // Visitors by country
    const countryCount: Record<string, number> = {}
    for (const s of filteredSessions) {
      if (s.country) {
        countryCount[s.country] = (countryCount[s.country] || 0) + 1
      }
    }
    const visitorsByCountry = Object.entries(countryCount)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    // Visitors by city
    const cityKey = (s: any) => `${s.city}|${s.region}|${s.country}`
    const cityCount: Record<string, { city: string; region: string; country: string; count: number }> = {}
    for (const s of filteredSessions) {
      if (s.city) {
        const key = cityKey(s)
        if (!cityCount[key]) {
          cityCount[key] = { city: s.city, region: s.region, country: s.country, count: 0 }
        }
        cityCount[key].count++
      }
    }
    const visitorsByCity = Object.values(cityCount)
      .sort((a, b) => b.count - a.count)
      .slice(0, 20)

    // Top pages
    const pageCount: Record<string, { page_url: string; page_title: string; views: number }> = {}
    for (const pv of filteredPageViews) {
      const key = pv.page_url
      if (!pageCount[key]) {
        pageCount[key] = { page_url: pv.page_url, page_title: pv.page_title || "N/A", views: 0 }
      }
      pageCount[key].views++
    }
    const topPages = Object.values(pageCount)
      .sort((a, b) => b.views - a.views)
      .slice(0, 20)

    // Top referrers
    const referrerCount: Record<string, number> = {}
    for (const s of filteredSessions) {
      if (s.referrer && s.referrer !== "") {
        referrerCount[s.referrer] = (referrerCount[s.referrer] || 0) + 1
      }
    }
    const topReferrers = Object.entries(referrerCount)
      .map(([referrer, count]) => ({ referrer, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    return {
      totalVisitors,
      totalPageViews,
      visitorsByCountry,
      visitorsByCity,
      topPages,
      topReferrers,
    }
  } catch (error) {
    console.error("[v0] Visitor stats error:", error)
    // Return empty stats instead of throwing to prevent UI errors
    return {
      totalVisitors: 0,
      totalPageViews: 0,
      visitorsByCountry: [],
      visitorsByCity: [],
      topPages: [],
      topReferrers: [],
    }
  }
}
