import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import {
  getSpamLogs,
  getRateLimitLogs,
  getBlockedEmails,
  getBlockedUsers,
  getTrustedUsers,
  getSpamKeywords,
  blockEmail,
  unblockEmail,
  blockUser,
  addTrustedUser,
  addSpamKeyword,
  removeSpamKeyword,
} from "@/lib/spam-prevention"
import { query } from "@/lib/db"

// Verify admin
async function verifyAdmin() {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get("user")
  if (!userCookie) return null
  
  try {
    const user = JSON.parse(userCookie.value)
    if (user.role !== "admin") return null
    return user
  } catch {
    return null
  }
}

// GET - Fetch spam prevention data
export async function GET(request: Request) {
  const admin = await verifyAdmin()
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const type = searchParams.get("type") || "overview"

  try {
    switch (type) {
      case "spam_logs":
        const spamLogs = await getSpamLogs(100, 0)
        return NextResponse.json({ logs: spamLogs })
      
      case "rate_limit_logs":
        const rateLogs = await getRateLimitLogs(100, 0)
        return NextResponse.json({ logs: rateLogs })
      
      case "blocked_emails":
        const emails = await getBlockedEmails()
        return NextResponse.json({ emails })
      
      case "blocked_users":
        const users = await getBlockedUsers()
        return NextResponse.json({ users })
      
      case "trusted_users":
        const trusted = await getTrustedUsers()
        return NextResponse.json({ users: trusted })
      
      case "keywords":
        const keywords = await getSpamKeywords()
        return NextResponse.json({ keywords })
      
      case "overview":
      default:
        const [spamLogsCount, rateLogsCount, blockedEmailsCount, blockedUsersCount, trustedCount, keywordsCount] = await Promise.all([
          query<any[]>("SELECT COUNT(*) as count FROM spam_logs"),
          query<any[]>("SELECT COUNT(*) as count FROM rate_limit_logs"),
          query<any[]>("SELECT COUNT(*) as count FROM blocked_emails"),
          query<any[]>("SELECT COUNT(*) as count FROM blocked_users WHERE expires_at IS NULL OR expires_at > ?", [new Date().toISOString()]),
          query<any[]>("SELECT COUNT(*) as count FROM trusted_users"),
          query<any[]>("SELECT COUNT(*) as count FROM spam_keywords WHERE active = 1"),
        ])

        return NextResponse.json({
          overview: {
            spamLogsCount: spamLogsCount[0]?.count || 0,
            rateLimitLogsCount: rateLogsCount[0]?.count || 0,
            blockedEmailsCount: blockedEmailsCount[0]?.count || 0,
            blockedUsersCount: blockedUsersCount[0]?.count || 0,
            trustedUsersCount: trustedCount[0]?.count || 0,
            spamKeywordsCount: keywordsCount[0]?.count || 0,
          },
        })
    }
  } catch (error) {
    console.error("[v0] Spam prevention API error:", error)
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
  }
}

// POST - Add/manage spam prevention rules
export async function POST(request: Request) {
  const admin = await verifyAdmin()
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { action } = body

    switch (action) {
      case "block_email":
        await blockEmail(body.email, body.type || "exact", body.reason, admin.id)
        return NextResponse.json({ success: true, message: `Email ${body.email} blocked` })
      
      case "unblock_email":
        await unblockEmail(body.email)
        return NextResponse.json({ success: true, message: `Email ${body.email} unblocked` })
      
      case "block_user":
        await blockUser(body.userId, body.reason, admin.id, body.duration)
        return NextResponse.json({ success: true, message: `User ${body.userId} blocked` })
      
      case "unblock_user":
        await query("DELETE FROM blocked_users WHERE user_id = ?", [body.userId])
        return NextResponse.json({ success: true, message: `User ${body.userId} unblocked` })
      
      case "add_trusted":
        await addTrustedUser(body.userId, body.trustLevel, admin.id, body.notes)
        return NextResponse.json({ success: true, message: `User ${body.userId} added as trusted` })
      
      case "remove_trusted":
        await query("DELETE FROM trusted_users WHERE user_id = ?", [body.userId])
        return NextResponse.json({ success: true, message: `User ${body.userId} removed from trusted` })
      
      case "add_keyword":
        await addSpamKeyword(body.keyword, body.severity, body.keywordAction)
        return NextResponse.json({ success: true, message: `Keyword "${body.keyword}" added` })
      
      case "remove_keyword":
        await removeSpamKeyword(body.keywordId)
        return NextResponse.json({ success: true, message: `Keyword removed` })
      
      case "block_ip":
        const ipId = `ip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        await query(
          "INSERT INTO blocked_ips (id, ip_address, reason, blocked_by, created_at) VALUES (?, ?, ?, ?, ?)",
          [ipId, body.ip, body.reason, admin.id, new Date().toISOString()]
        )
        return NextResponse.json({ success: true, message: `IP ${body.ip} blocked` })
      
      case "unblock_ip":
        await query("DELETE FROM blocked_ips WHERE ip_address = ?", [body.ip])
        return NextResponse.json({ success: true, message: `IP ${body.ip} unblocked` })
      
      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Spam prevention POST error:", error)
    return NextResponse.json({ error: "Failed to process action" }, { status: 500 })
  }
}
