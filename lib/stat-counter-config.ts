// StatCounter configuration based on PHP config
export const STAT_CONFIG = {
  // Database connection (uses existing connection from lib/db.ts)
  TABLE_PREFIX: "sc_",

  // Geo API settings
  GEO_API_URL: "http://ip-api.com/json/",
  GEO_API_TIMEOUT: 2000, // 2 seconds
  GEO_API_FIELDS: "status,country,countryCode,region,regionName,city,lat,lon,timezone",

  // Session settings
  SESSION_TIMEOUT_MINUTES: 30,
  SESSION_TIMEOUT_MS: 30 * 60 * 1000,

  // Email settings (for admin notifications)
  EMAIL_ENABLED: process.env.STAT_EMAIL_ENABLED === "true",
  EMAIL_TO: process.env.STAT_EMAIL_TO || "admin@example.com",
  EMAIL_FROM: process.env.STAT_EMAIL_FROM || "statcounter@example.com",

  // Summary report settings
  DAILY_SUMMARY_ENABLED: process.env.STAT_DAILY_SUMMARY === "true",
  WEEKLY_SUMMARY_ENABLED: process.env.STAT_WEEKLY_SUMMARY === "true",
}

// Helper function to fetch JSON (matching PHP sc_fetch_json)
export async function scFetchJson(url: string, timeout: number = STAT_CONFIG.GEO_API_TIMEOUT): Promise<any | null> {
  try {
    const response = await fetch(url, {
      method: "GET",
      signal: AbortSignal.timeout(timeout),
    })

    if (!response.ok) return null

    return await response.json()
  } catch (error) {
    console.error("[v0] sc_fetch_json error:", error)
    return null
  }
}
