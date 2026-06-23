import { NextResponse } from "next/server"
import { query } from "@/lib/db"

// Comprehensive stats API for admin dashboard
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const section = searchParams.get("section") || "overview"
    const days = parseInt(searchParams.get("days") || "7")

    const now = Date.now()
    const startTime = now - days * 24 * 60 * 60 * 1000

    switch (section) {
      case "overview":
        return NextResponse.json(await getOverviewStats(startTime))
      case "visitors":
        return NextResponse.json(await getVisitorStats(startTime))
      case "revenue":
        return NextResponse.json(await getRevenueStats(startTime))
      case "listings":
        return NextResponse.json(await getListingStats(startTime))
      case "security":
        return NextResponse.json(await getSecurityStats(startTime))
      case "moderation":
        return NextResponse.json(await getModerationStats(startTime))
      case "geo":
        return NextResponse.json(await getGeoStats())
      case "alerts":
        return NextResponse.json(await getAlerts())
      default:
        return NextResponse.json(await getOverviewStats(startTime))
    }
  } catch (error) {
    console.error("[v0] Stats API error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}

// Overview stats - live dashboard widgets
async function getOverviewStats(startTime: number) {
  const sessions = await query<any[]>("SELECT * FROM visitor_sessions")
  const events = await query<any[]>("SELECT * FROM events")
  const ads = await query<any[]>("SELECT * FROM ads")
  const users = await query<any[]>("SELECT * FROM users")
  const payments = await query<any[]>("SELECT * FROM payment_stats")
  const alerts = await query<any[]>("SELECT * FROM alerts WHERE is_read = 0")
  const securityEvents = await query<any[]>("SELECT * FROM security_events")

  const recentSessions = sessions.filter(s => new Date(s.last_activity).getTime() > startTime)
  const recentPayments = payments.filter(p => new Date(p.created_at).getTime() > startTime)
  
  // Live visitors (active in last 5 minutes)
  const fiveMinAgo = Date.now() - 5 * 60 * 1000
  const liveVisitors = sessions.filter(s => new Date(s.last_activity).getTime() > fiveMinAgo).length

  // Today's stats
  const todayStart = new Date().setHours(0, 0, 0, 0)
  const todayPayments = payments.filter(p => new Date(p.created_at).getTime() > todayStart && p.status === "completed")
  const todayRevenue = todayPayments.reduce((sum, p) => sum + (p.amount_usd || 0), 0)
  const todaySignups = users.filter(u => new Date(u.created_at).getTime() > todayStart).length
  const todayListings = ads.filter(a => new Date(a.date_posted).getTime() > todayStart).length
  const pendingApprovals = ads.filter(a => a.status === "pending" || a.approval_status === "pending").length

  // Top 5 locations
  const locationCounts: Record<string, number> = {}
  recentSessions.forEach(s => {
    if (s.city && s.country) {
      const key = `${s.city}, ${s.country}`
      locationCounts[key] = (locationCounts[key] || 0) + 1
    }
  })
  const topLocations = Object.entries(locationCounts)
    .map(([location, count]) => ({ location, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // Top money makers (users by revenue)
  const userRevenue: Record<string, number> = {}
  recentPayments.forEach(p => {
    if (p.user_id && p.status === "completed") {
      userRevenue[p.user_id] = (userRevenue[p.user_id] || 0) + (p.amount_usd || 0)
    }
  })
  const topMoneyMakers = Object.entries(userRevenue)
    .map(([userId, revenue]) => ({ userId, revenue }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  // Top performing ads
  const listingStats = await query<any[]>("SELECT * FROM listing_stats ORDER BY detail_views DESC LIMIT 5")

  // Recent activity feed
  const recentEvents = events
    .filter(e => new Date(e.timestamp).getTime() > startTime)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10)

  // Suspicious accounts
  const highRiskEvents = securityEvents.filter(e => e.risk_score >= 50)
  const suspiciousIps = [...new Set(highRiskEvents.map(e => e.ip_address))].slice(0, 5)

  return {
    liveVisitors,
    todaySignups,
    todayListings,
    todayRevenue,
    pendingApprovals,
    flaggedContent: highRiskEvents.length,
    unreadAlerts: alerts.length,
    totalUsers: users.length,
    totalListings: ads.length,
    topLocations,
    topMoneyMakers,
    topPerformingAds: listingStats,
    recentActivity: recentEvents,
    suspiciousAccounts: suspiciousIps,
    alerts: alerts.slice(0, 5),
  }
}

// Visitor statistics
async function getVisitorStats(startTime: number) {
  const sessions = await query<any[]>("SELECT * FROM visitor_sessions")
  const pageViews = await query<any[]>("SELECT * FROM page_views")
  const events = await query<any[]>("SELECT * FROM events")

  const recentSessions = sessions.filter(s => new Date(s.last_activity).getTime() > startTime)
  const sessionIds = new Set(recentSessions.map(s => s.id))
  const recentPageViews = pageViews.filter(pv => sessionIds.has(pv.session_id))
  const recentEvents = events.filter(e => new Date(e.timestamp).getTime() > startTime)

  // Unique visitors
  const uniqueIps = new Set(recentSessions.map(s => s.visitor_ip))
  
  // Returning visitors (sessions with same IP appearing more than once)
  const ipCounts: Record<string, number> = {}
  sessions.forEach(s => {
    ipCounts[s.visitor_ip] = (ipCounts[s.visitor_ip] || 0) + 1
  })
  const returningVisitors = Object.values(ipCounts).filter(c => c > 1).length

  // Pages per session
  const pagesPerSession = recentSessions.length > 0 
    ? (recentPageViews.length / recentSessions.length).toFixed(2) 
    : "0"

  // Average session duration (from events)
  const sessionDurations: Record<string, number> = {}
  recentEvents.forEach(e => {
    if (!sessionDurations[e.session_id]) sessionDurations[e.session_id] = 0
    if (e.event_type === "time_on_page" && e.event_data) {
      try {
        const data = typeof e.event_data === "string" ? JSON.parse(e.event_data) : e.event_data
        sessionDurations[e.session_id] += data.seconds || 0
      } catch {}
    }
  })
  const avgDuration = Object.values(sessionDurations).length > 0
    ? Math.round(Object.values(sessionDurations).reduce((a, b) => a + b, 0) / Object.values(sessionDurations).length)
    : 0

  // Bounce rate (sessions with only 1 page view)
  const sessionPageCounts: Record<string, number> = {}
  recentPageViews.forEach(pv => {
    sessionPageCounts[pv.session_id] = (sessionPageCounts[pv.session_id] || 0) + 1
  })
  const bouncedSessions = Object.values(sessionPageCounts).filter(c => c === 1).length
  const bounceRate = recentSessions.length > 0 
    ? ((bouncedSessions / recentSessions.length) * 100).toFixed(1) 
    : "0"

  // Device breakdown
  const deviceCounts: Record<string, number> = {}
  recentEvents.forEach(e => {
    const device = e.device_type || "unknown"
    deviceCounts[device] = (deviceCounts[device] || 0) + 1
  })

  // Browser breakdown
  const browserCounts: Record<string, number> = {}
  recentEvents.forEach(e => {
    const browser = e.browser || "unknown"
    browserCounts[browser] = (browserCounts[browser] || 0) + 1
  })

  // Top referrers
  const referrerCounts: Record<string, number> = {}
  recentSessions.forEach(s => {
    if (s.referrer) {
      referrerCounts[s.referrer] = (referrerCounts[s.referrer] || 0) + 1
    }
  })
  const topReferrers = Object.entries(referrerCounts)
    .map(([referrer, count]) => ({ referrer, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  // Top pages
  const pageCounts: Record<string, number> = {}
  recentPageViews.forEach(pv => {
    pageCounts[pv.page_url] = (pageCounts[pv.page_url] || 0) + 1
  })
  const topPages = Object.entries(pageCounts)
    .map(([page, views]) => ({ page, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 20)

  // Entry pages
  const entryPages: Record<string, number> = {}
  recentSessions.forEach(s => {
    if (s.landing_page) {
      entryPages[s.landing_page] = (entryPages[s.landing_page] || 0) + 1
    }
  })
  const topEntryPages = Object.entries(entryPages)
    .map(([page, count]) => ({ page, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  return {
    totalVisits: recentSessions.length,
    uniqueVisitors: uniqueIps.size,
    returningVisitors,
    totalPageViews: recentPageViews.length,
    pagesPerSession,
    avgSessionDuration: avgDuration,
    bounceRate,
    devices: deviceCounts,
    browsers: browserCounts,
    topReferrers,
    topPages,
    topEntryPages,
  }
}

// Revenue statistics
async function getRevenueStats(startTime: number) {
  const payments = await query<any[]>("SELECT * FROM payment_stats")
  const dailyRevenue = await query<any[]>("SELECT * FROM revenue_daily ORDER BY date DESC LIMIT 30")

  const recentPayments = payments.filter(p => new Date(p.created_at).getTime() > startTime)
  const completedPayments = recentPayments.filter(p => p.status === "completed")
  const pendingPayments = recentPayments.filter(p => p.status === "pending")
  const failedPayments = recentPayments.filter(p => p.status === "failed")

  // Revenue by crypto type
  const revenueByCrypto: Record<string, number> = {}
  completedPayments.forEach(p => {
    const crypto = p.crypto_type || "unknown"
    revenueByCrypto[crypto] = (revenueByCrypto[crypto] || 0) + (p.amount_usd || 0)
  })

  // Today/week/month/year revenue
  const todayStart = new Date().setHours(0, 0, 0, 0)
  const weekStart = Date.now() - 7 * 24 * 60 * 60 * 1000
  const monthStart = Date.now() - 30 * 24 * 60 * 60 * 1000
  const yearStart = Date.now() - 365 * 24 * 60 * 60 * 1000

  const todayRevenue = payments
    .filter(p => new Date(p.created_at).getTime() > todayStart && p.status === "completed")
    .reduce((sum, p) => sum + (p.amount_usd || 0), 0)
  const weekRevenue = payments
    .filter(p => new Date(p.created_at).getTime() > weekStart && p.status === "completed")
    .reduce((sum, p) => sum + (p.amount_usd || 0), 0)
  const monthRevenue = payments
    .filter(p => new Date(p.created_at).getTime() > monthStart && p.status === "completed")
    .reduce((sum, p) => sum + (p.amount_usd || 0), 0)
  const yearRevenue = payments
    .filter(p => new Date(p.created_at).getTime() > yearStart && p.status === "completed")
    .reduce((sum, p) => sum + (p.amount_usd || 0), 0)

  // Progress toward $6,000/month target
  const monthlyTarget = 6000
  const progressPercent = Math.min(100, (monthRevenue / monthlyTarget) * 100)

  // Average revenue per user
  const userRevenue: Record<string, number> = {}
  completedPayments.forEach(p => {
    if (p.user_id) {
      userRevenue[p.user_id] = (userRevenue[p.user_id] || 0) + (p.amount_usd || 0)
    }
  })
  const avgRevenuePerUser = Object.keys(userRevenue).length > 0
    ? Object.values(userRevenue).reduce((a, b) => a + b, 0) / Object.keys(userRevenue).length
    : 0

  // Top customers
  const topCustomers = Object.entries(userRevenue)
    .map(([userId, revenue]) => ({ userId, revenue }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10)

  return {
    todayRevenue,
    weekRevenue,
    monthRevenue,
    yearRevenue,
    totalTransactions: completedPayments.length,
    pendingPayments: pendingPayments.length,
    failedPayments: failedPayments.length,
    pendingTotal: pendingPayments.reduce((sum, p) => sum + (p.amount_usd || 0), 0),
    revenueByCrypto,
    dailyRevenue,
    monthlyTarget,
    progressPercent: progressPercent.toFixed(1),
    avgRevenuePerUser: avgRevenuePerUser.toFixed(2),
    avgRevenuePerPayingUser: Object.keys(userRevenue).length > 0 ? avgRevenuePerUser.toFixed(2) : "0",
    topCustomers,
    usersNeededForTarget: Math.ceil((monthlyTarget - monthRevenue) / (avgRevenuePerUser || 10)),
  }
}

// Listing statistics
async function getListingStats(startTime: number) {
  const ads = await query<any[]>("SELECT * FROM ads")
  const listingStats = await query<any[]>("SELECT * FROM listing_stats")

  const recentAds = ads.filter(a => new Date(a.date_posted).getTime() > startTime)
  
  // Status breakdown
  const statusCounts: Record<string, number> = {}
  ads.forEach(a => {
    const status = a.status || "unknown"
    statusCounts[status] = (statusCounts[status] || 0) + 1
  })

  // Category breakdown
  const categoryCounts: Record<string, number> = {}
  ads.forEach(a => {
    const category = a.category || "uncategorized"
    categoryCounts[category] = (categoryCounts[category] || 0) + 1
  })

  // Top performing listings
  const topByViews = [...listingStats].sort((a, b) => (b.detail_views || 0) - (a.detail_views || 0)).slice(0, 20)
  const topByContacts = [...listingStats].sort((a, b) => (b.contact_clicks || 0) - (a.contact_clicks || 0)).slice(0, 20)

  // Location breakdown
  const locationCounts: Record<string, number> = {}
  ads.forEach(a => {
    const location = a.location || a.location_state || "unknown"
    locationCounts[location] = (locationCounts[location] || 0) + 1
  })
  const topLocations = Object.entries(locationCounts)
    .map(([location, count]) => ({ location, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)

  return {
    totalListings: ads.length,
    newListings: recentAds.length,
    statusBreakdown: statusCounts,
    categoryBreakdown: categoryCounts,
    topByViews,
    topByContacts,
    topLocations,
  }
}

// Security statistics
async function getSecurityStats(startTime: number) {
  const securityEvents = await query<any[]>("SELECT * FROM security_events")
  const blockedIps = await query<any[]>("SELECT * FROM blocked_ips")
  const blockedDevices = await query<any[]>("SELECT * FROM blocked_devices")

  const recentEvents = securityEvents.filter(e => new Date(e.created_at).getTime() > startTime)

  // Event type breakdown
  const eventTypes: Record<string, number> = {}
  recentEvents.forEach(e => {
    eventTypes[e.event_type] = (eventTypes[e.event_type] || 0) + 1
  })

  // High risk events
  const highRiskEvents = recentEvents.filter(e => e.risk_score >= 50)

  // Suspicious IPs
  const ipRiskScores: Record<string, number> = {}
  recentEvents.forEach(e => {
    if (!ipRiskScores[e.ip_address] || ipRiskScores[e.ip_address] < e.risk_score) {
      ipRiskScores[e.ip_address] = e.risk_score
    }
  })
  const suspiciousIps = Object.entries(ipRiskScores)
    .filter(([_, score]) => score >= 40)
    .map(([ip, score]) => ({ ip, riskScore: score }))
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 20)

  return {
    totalEvents: recentEvents.length,
    eventTypes,
    highRiskCount: highRiskEvents.length,
    blockedIpsCount: blockedIps.length,
    blockedDevicesCount: blockedDevices.length,
    suspiciousIps,
    recentEvents: recentEvents.slice(0, 20),
  }
}

// Moderation statistics
async function getModerationStats(startTime: number) {
  const moderationLogs = await query<any[]>("SELECT * FROM moderation_logs")
  const ads = await query<any[]>("SELECT * FROM ads")

  const recentLogs = moderationLogs.filter(l => new Date(l.created_at).getTime() > startTime)

  // Action breakdown
  const actionCounts: Record<string, number> = {}
  recentLogs.forEach(l => {
    actionCounts[l.action] = (actionCounts[l.action] || 0) + 1
  })

  // Pending items
  const pendingAds = ads.filter(a => a.status === "pending" || a.approval_status === "pending")

  // Rejection reasons
  const rejectionReasons: Record<string, number> = {}
  recentLogs.filter(l => l.rejection_reason).forEach(l => {
    rejectionReasons[l.rejection_reason] = (rejectionReasons[l.rejection_reason] || 0) + 1
  })

  // Average approval time (simplified)
  const approvedToday = recentLogs.filter(l => l.action === "approve").length
  const rejectedToday = recentLogs.filter(l => l.action === "reject").length

  return {
    pendingCount: pendingAds.length,
    approvedToday,
    rejectedToday,
    actionBreakdown: actionCounts,
    rejectionReasons,
    recentActions: recentLogs.slice(0, 20),
  }
}

// Geographic statistics
async function getGeoStats() {
  const geoStats = await query<any[]>("SELECT * FROM geo_stats")
  const sessions = await query<any[]>("SELECT * FROM visitor_sessions")

  // Build location data from sessions
  const locationData: Record<string, { visitors: number; lat?: number; lng?: number }> = {}
  sessions.forEach(s => {
    if (s.city && s.country) {
      const key = `${s.city}, ${s.country}`
      if (!locationData[key]) {
        locationData[key] = { visitors: 0, lat: s.latitude, lng: s.longitude }
      }
      locationData[key].visitors++
    }
  })

  const topLocations = Object.entries(locationData)
    .map(([location, data]) => ({ location, ...data }))
    .sort((a, b) => b.visitors - a.visitors)
    .slice(0, 20)

  return {
    geoStats,
    topLocations,
    mapData: topLocations.filter(l => l.lat && l.lng),
  }
}

// Alerts
async function getAlerts() {
  const alerts = await query<any[]>("SELECT * FROM alerts ORDER BY created_at DESC")
  return {
    alerts,
    unreadCount: alerts.filter(a => !a.is_read).length,
  }
}
