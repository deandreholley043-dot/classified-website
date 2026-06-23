// Spam detection utilities

const SPAM_KEYWORDS = [
  "viagra",
  "casino",
  "lottery",
  "winner",
  "click here",
  "free money",
  "get rich quick",
  "work from home",
  "make money fast",
  "guaranteed income",
]

export function detectSpam(text: string): { isSpam: boolean; reasons: string[] } {
  const reasons: string[] = []
  const lowerText = text.toLowerCase()

  // Check for spam keywords
  const foundKeywords = SPAM_KEYWORDS.filter((keyword) => lowerText.includes(keyword))
  if (foundKeywords.length > 0) {
    reasons.push(`Contains spam keywords: ${foundKeywords.join(", ")}`)
  }

  // Check for excessive capitalization
  const capitalLetters = text.replace(/[^A-Z]/g, "").length
  const totalLetters = text.replace(/[^a-zA-Z]/g, "").length
  if (totalLetters > 20 && capitalLetters / totalLetters > 0.5) {
    reasons.push("Excessive capitalization")
  }

  // Check for excessive punctuation
  const punctuation = text.replace(/[^!?]/g, "").length
  if (punctuation > 5) {
    reasons.push("Excessive punctuation")
  }

  // Check for suspicious URLs (even though we strip them)
  const urlPattern = /(https?:\/\/[^\s]+)/gi
  const urls = text.match(urlPattern)
  if (urls && urls.length > 3) {
    reasons.push("Too many URLs")
  }

  return {
    isSpam: reasons.length > 0,
    reasons,
  }
}

export async function trackAdView(adId: string) {
  try {
    await fetch(`/api/ads/${adId}/track-view`, {
      method: "POST",
    })
  } catch (error) {
    console.error("[v0] Failed to track view:", error)
  }
}

export function trackAdClick(adId: string) {
  console.log("[v0] Tracking click for ad:", adId)
  // In production, this would update the database
}
