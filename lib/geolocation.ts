// IP Geolocation utility
// In production, you would use a service like ipapi.co, ipgeolocation.io, or MaxMind

export interface GeoLocation {
  ip: string
  city: string
  region: string
  country: string
}

// Mock geolocation for development
// In production, replace with actual API call
export async function getLocationFromIP(ip: string): Promise<GeoLocation> {
  // Mock data for development
  const mockLocations = [
    { city: "New York", region: "New York", country: "United States" },
    { city: "Los Angeles", region: "California", country: "United States" },
    { city: "Chicago", region: "Illinois", country: "United States" },
    { city: "Houston", region: "Texas", country: "United States" },
    { city: "Phoenix", region: "Arizona", country: "United States" },
    { city: "Philadelphia", region: "Pennsylvania", country: "United States" },
    { city: "San Antonio", region: "Texas", country: "United States" },
    { city: "San Diego", region: "California", country: "United States" },
    { city: "Dallas", region: "Texas", country: "United States" },
    { city: "Miami", region: "Florida", country: "United States" },
  ]

  const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)]

  return {
    ip,
    ...randomLocation,
  }

  /* Production implementation example:
  try {
    const response = await fetch(`https://ipapi.co/${ip}/json/`)
    const data = await response.json()
    return {
      ip,
      city: data.city || 'Unknown',
      region: data.region || 'Unknown',
      country: data.country_name || 'Unknown',
    }
  } catch (error) {
    console.error('Geolocation error:', error)
    return {
      ip,
      city: 'Unknown',
      region: 'Unknown',
      country: 'Unknown',
    }
  }
  */
}

// Get client IP from request headers
export function getClientIP(request: Request): string {
  // Check various headers for IP address
  const forwarded = request.headers.get("x-forwarded-for")
  const realIP = request.headers.get("x-real-ip")
  const cfConnectingIP = request.headers.get("cf-connecting-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  if (realIP) {
    return realIP
  }
  if (cfConnectingIP) {
    return cfConnectingIP
  }

  // Fallback to mock IP for development
  return "127.0.0.1"
}
