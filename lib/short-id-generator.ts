// Utility to generate short, unique IDs for ads
export function generateShortId(): string {
  // Generate 8-digit number (e.g., 23340202)
  const timestamp = Date.now().toString().slice(-5) // Last 5 digits of timestamp
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0") // 3 random digits
  return timestamp + random
}

// Verify short ID is unique in database
export async function generateUniqueShortId(checkExists: (id: string) => Promise<boolean>): Promise<string> {
  let shortId = generateShortId()
  let attempts = 0
  const maxAttempts = 10

  while ((await checkExists(shortId)) && attempts < maxAttempts) {
    shortId = generateShortId()
    attempts++
  }

  if (attempts >= maxAttempts) {
    // Fallback to timestamp + larger random number
    shortId = Date.now().toString() + Math.floor(Math.random() * 10000)
  }

  return shortId
}
