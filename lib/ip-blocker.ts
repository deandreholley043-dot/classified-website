import { db } from "./db"

export async function isIpBlocked(ipAddress: string): Promise<boolean> {
  try {
    const [rows] = await db.query("SELECT id FROM blocked_ips WHERE ip_address = ?", [ipAddress])
    return Array.isArray(rows) && rows.length > 0
  } catch (error) {
    console.error("Error checking IP block status:", error)
    return false
  }
}

export async function getClientIp(request: Request): Promise<string> {
  // Check various headers for the real IP address
  const forwarded = request.headers.get("x-forwarded-for")
  const realIp = request.headers.get("x-real-ip")
  const cfConnectingIp = request.headers.get("cf-connecting-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  if (realIp) {
    return realIp
  }
  if (cfConnectingIp) {
    return cfConnectingIp
  }

  return "0.0.0.0"
}
