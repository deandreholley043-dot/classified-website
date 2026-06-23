// Spam & Abuse Prevention System
// Handles spam detection, rate limiting, and user trust management

import { query } from "./db"

// Types
export interface SpamCheckResult {
  isSpam: boolean
  action: "allow" | "flag" | "block"
  reasons: string[]
  riskScore: number
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetAt: Date
  limitType: string
}

export interface TrustLevel {
  level: "new" | "regular" | "trusted" | "admin"
  bypassSpamCheck: boolean
  bypassRateLimit: boolean
  maxPostsPerDay: number
  maxPostsPerHour: number
}

// Rate limit configurations
const RATE_LIMITS = {
  new: { postsPerHour: 3, postsPerDay: 10, loginAttempts: 5, messagesPerHour: 10 },
  regular: { postsPerHour: 10, postsPerDay: 50, loginAttempts: 10, messagesPerHour: 50 },
  trusted: { postsPerHour: 50, postsPerDay: 200, loginAttempts: 20, messagesPerHour: 200 },
  admin: { postsPerHour: 999, postsPerDay: 999, loginAttempts: 999, messagesPerHour: 999 },
}

// Check content for spam
export async function checkSpam(content: string, email?: string, ip?: string, userId?: string): Promise<SpamCheckResult> {
  const reasons: string[] = []
  let riskScore = 0

  // Check if user is trusted
  if (userId) {
    const trusted = await query<any[]>("SELECT * FROM trusted_users WHERE user_id = ?", [userId])
    if (trusted.length > 0 && trusted[0].bypass_spam_check) {
      return { isSpam: false, action: "allow", reasons: [], riskScore: 0 }
    }
  }

  // Check blocked emails
  if (email) {
    const blockedExact = await query<any[]>("SELECT * FROM blocked_emails WHERE email = ? AND type = 'exact'", [email])
    if (blockedExact.length > 0) {
      reasons.push(`Blocked email: ${email}`)
      riskScore += 100
    }

    // Check domain blocks
    const domain = email.split("@")[1]
    if (domain) {
      const blockedDomain = await query<any[]>("SELECT * FROM blocked_emails WHERE email = ? AND type = 'domain'", [`@${domain}`])
      if (blockedDomain.length > 0) {
        reasons.push(`Blocked email domain: ${domain}`)
        riskScore += 100
      }
    }
  }

  // Check blocked IPs
  if (ip) {
    const blockedIp = await query<any[]>("SELECT * FROM blocked_ips WHERE ip_address = ?", [ip])
    if (blockedIp.length > 0) {
      reasons.push(`Blocked IP: ${ip}`)
      riskScore += 100
    }
  }

  // Check spam keywords
  const keywords = await query<any[]>("SELECT * FROM spam_keywords WHERE active = 1")
  const contentLower = content.toLowerCase()
  
  for (const kw of keywords) {
    if (contentLower.includes(kw.keyword.toLowerCase())) {
      reasons.push(`Spam keyword detected: ${kw.keyword}`)
      riskScore += kw.severity === "high" ? 50 : 25
    }
  }

  // Check for suspicious patterns
  const suspiciousPatterns = [
    { pattern: /\b\d{10,}\b/g, reason: "Long number sequence", score: 10 },
    { pattern: /(https?:\/\/[^\s]+){3,}/g, reason: "Multiple URLs", score: 20 },
    { pattern: /[A-Z]{10,}/g, reason: "Excessive caps", score: 15 },
    { pattern: /(.)\1{5,}/g, reason: "Repeated characters", score: 10 },
    { pattern: /\$\d+[,.]?\d*\s*(k|K|thousand|million|billion)/gi, reason: "Money claim", score: 25 },
    { pattern: /(click|visit|go to)\s+(here|this|link)/gi, reason: "Suspicious CTA", score: 15 },
  ]

  for (const { pattern, reason, score } of suspiciousPatterns) {
    if (pattern.test(content)) {
      reasons.push(reason)
      riskScore += score
    }
  }

  // Determine action
  let action: "allow" | "flag" | "block" = "allow"
  if (riskScore >= 75) {
    action = "block"
  } else if (riskScore >= 30) {
    action = "flag"
  }

  return {
    isSpam: riskScore >= 30,
    action,
    reasons,
    riskScore,
  }
}

// Log spam attempt
export async function logSpamAttempt(
  action: "blocked" | "flagged" | "allowed",
  reason: string,
  contentSnippet: string,
  ip?: string,
  email?: string,
  userId?: string
): Promise<void> {
  const id = `sl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  await query(
    `INSERT INTO spam_logs (id, user_id, ip_address, email, action, reason, content_snippet, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, userId || null, ip || null, email || null, action, reason, contentSnippet.slice(0, 200), new Date().toISOString()]
  )
}

// Check rate limit
export async function checkRateLimit(
  ip: string,
  endpoint: string,
  limitType: "posts_per_hour" | "posts_per_day" | "login_attempts" | "messages_per_hour",
  userId?: string
): Promise<RateLimitResult> {
  // Get user trust level
  let trustLevel: keyof typeof RATE_LIMITS = "new"
  
  if (userId) {
    const trusted = await query<any[]>("SELECT * FROM trusted_users WHERE user_id = ?", [userId])
    if (trusted.length > 0) {
      if (trusted[0].bypass_rate_limit) {
        return { allowed: true, remaining: 999, resetAt: new Date(), limitType }
      }
      trustLevel = trusted[0].trust_level || "regular"
    } else {
      // Check user creation date for regular status
      const user = await query<any[]>("SELECT created_at FROM users WHERE id = ?", [userId])
      if (user.length > 0) {
        const daysSinceCreation = (Date.now() - new Date(user[0].created_at).getTime()) / (1000 * 60 * 60 * 24)
        if (daysSinceCreation > 30) trustLevel = "regular"
      }
    }
  }

  const limits = RATE_LIMITS[trustLevel]
  let limit = 0
  let windowMs = 0

  switch (limitType) {
    case "posts_per_hour":
      limit = limits.postsPerHour
      windowMs = 60 * 60 * 1000
      break
    case "posts_per_day":
      limit = limits.postsPerDay
      windowMs = 24 * 60 * 60 * 1000
      break
    case "login_attempts":
      limit = limits.loginAttempts
      windowMs = 15 * 60 * 1000 // 15 minutes
      break
    case "messages_per_hour":
      limit = limits.messagesPerHour
      windowMs = 60 * 60 * 1000
      break
  }

  const windowStart = new Date(Date.now() - windowMs).toISOString()
  
  // Count recent actions
  const logs = await query<any[]>(
    `SELECT COUNT(*) as count FROM rate_limit_logs WHERE ip_address = ? AND endpoint = ? AND limit_type = ? AND created_at > ?`,
    [ip, endpoint, limitType, windowStart]
  )

  const currentCount = logs[0]?.count || 0
  const allowed = currentCount < limit
  const resetAt = new Date(Date.now() + windowMs)

  // Log if blocked
  if (!allowed) {
    const id = `rl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    await query(
      `INSERT INTO rate_limit_logs (id, user_id, ip_address, endpoint, limit_type, limit_value, current_count, action, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId || null, ip, endpoint, limitType, limit, currentCount + 1, "blocked", new Date().toISOString()]
    )
  }

  return {
    allowed,
    remaining: Math.max(0, limit - currentCount - 1),
    resetAt,
    limitType,
  }
}

// Block an email
export async function blockEmail(email: string, type: "exact" | "domain", reason: string, blockedBy: string): Promise<void> {
  const id = `be-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  await query(
    `INSERT INTO blocked_emails (id, email, type, reason, blocked_by, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, email, type, reason, blockedBy, new Date().toISOString()]
  )
}

// Unblock an email
export async function unblockEmail(email: string): Promise<void> {
  await query(`DELETE FROM blocked_emails WHERE email = ?`, [email])
}

// Block a user
export async function blockUser(userId: string, reason: string, blockedBy: string, duration?: number): Promise<void> {
  const id = `bu-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const expiresAt = duration ? new Date(Date.now() + duration).toISOString() : null
  await query(
    `INSERT INTO blocked_users (id, user_id, reason, blocked_by, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, userId, reason, blockedBy, expiresAt, new Date().toISOString()]
  )
}

// Check if user is blocked
export async function isUserBlocked(userId: string): Promise<{ blocked: boolean; reason?: string; expiresAt?: string }> {
  const blocked = await query<any[]>(
    `SELECT * FROM blocked_users WHERE user_id = ? AND (expires_at IS NULL OR expires_at > ?)`,
    [userId, new Date().toISOString()]
  )
  
  if (blocked.length > 0) {
    return { blocked: true, reason: blocked[0].reason, expiresAt: blocked[0].expires_at }
  }
  return { blocked: false }
}

// Add trusted user
export async function addTrustedUser(
  userId: string,
  trustLevel: "regular" | "trusted" | "admin",
  verifiedBy: string,
  notes?: string
): Promise<void> {
  const id = `tu-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const bypassSpam = trustLevel === "admin" || trustLevel === "trusted" ? 1 : 0
  const bypassRate = trustLevel === "admin" ? 1 : 0
  
  await query(
    `INSERT INTO trusted_users (id, user_id, trust_level, bypass_spam_check, bypass_rate_limit, verified_at, verified_by, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, userId, trustLevel, bypassSpam, bypassRate, new Date().toISOString(), verifiedBy, notes || null]
  )
}

// Get user trust level
export async function getUserTrustLevel(userId: string): Promise<TrustLevel> {
  const trusted = await query<any[]>("SELECT * FROM trusted_users WHERE user_id = ?", [userId])
  
  if (trusted.length > 0) {
    const t = trusted[0]
    const limits = RATE_LIMITS[t.trust_level as keyof typeof RATE_LIMITS] || RATE_LIMITS.new
    return {
      level: t.trust_level,
      bypassSpamCheck: !!t.bypass_spam_check,
      bypassRateLimit: !!t.bypass_rate_limit,
      maxPostsPerDay: limits.postsPerDay,
      maxPostsPerHour: limits.postsPerHour,
    }
  }

  return {
    level: "new",
    bypassSpamCheck: false,
    bypassRateLimit: false,
    maxPostsPerDay: RATE_LIMITS.new.postsPerDay,
    maxPostsPerHour: RATE_LIMITS.new.postsPerHour,
  }
}

// Add spam keyword
export async function addSpamKeyword(keyword: string, severity: "low" | "medium" | "high", action: "flag" | "block"): Promise<void> {
  const id = `kw-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  await query(
    `INSERT INTO spam_keywords (id, keyword, severity, action, active, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, keyword.toLowerCase(), severity, action, 1, new Date().toISOString()]
  )
}

// Remove spam keyword
export async function removeSpamKeyword(keywordId: string): Promise<void> {
  await query(`DELETE FROM spam_keywords WHERE id = ?`, [keywordId])
}

// Get all spam keywords
export async function getSpamKeywords(): Promise<any[]> {
  return query<any[]>("SELECT * FROM spam_keywords WHERE active = 1 ORDER BY severity DESC")
}

// Get spam logs
export async function getSpamLogs(limit = 100, offset = 0): Promise<any[]> {
  return query<any[]>("SELECT * FROM spam_logs ORDER BY created_at DESC LIMIT ? OFFSET ?", [limit, offset])
}

// Get rate limit logs
export async function getRateLimitLogs(limit = 100, offset = 0): Promise<any[]> {
  return query<any[]>("SELECT * FROM rate_limit_logs ORDER BY created_at DESC LIMIT ? OFFSET ?", [limit, offset])
}

// Get blocked emails
export async function getBlockedEmails(): Promise<any[]> {
  return query<any[]>("SELECT * FROM blocked_emails ORDER BY created_at DESC")
}

// Get blocked users
export async function getBlockedUsers(): Promise<any[]> {
  return query<any[]>("SELECT * FROM blocked_users WHERE expires_at IS NULL OR expires_at > ? ORDER BY created_at DESC", [new Date().toISOString()])
}

// Get trusted users
export async function getTrustedUsers(): Promise<any[]> {
  return query<any[]>("SELECT * FROM trusted_users ORDER BY trust_level DESC, verified_at DESC")
}
