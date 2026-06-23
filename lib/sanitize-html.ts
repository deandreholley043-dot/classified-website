// Utility to sanitize HTML and remove all hyperlinks
export function sanitizeHtml(html: string): string {
  // Remove all <a> tags but keep their text content
  let sanitized = html.replace(/<a[^>]*>(.*?)<\/a>/gi, "$1")

  // Remove any remaining anchor tags (self-closing or malformed)
  sanitized = sanitized.replace(/<\/?a[^>]*>/gi, "")

  // Remove any onclick, onerror, and other event handlers
  sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, "")

  // Remove javascript: protocol
  sanitized = sanitized.replace(/javascript:/gi, "")

  return sanitized
}

// Convert BTC to USD (mock rate)
export function btcToUsd(btc: number): number {
  return btc * 65000
}

// Convert USD to BTC (mock rate)
export function usdToBtc(usd: number): number {
  return usd / 65000
}
