// Default categories (used as fallback and initial seed)
export const CATEGORY_SECTIONS = {
  "local places": [
    { name: "events", href: "/category/events" },
    { name: "bars/clubs", href: "/category/bars-clubs" },
    { name: "restaurants", href: "/category/restaurants" },
    { name: "salons/nails/spas", href: "/category/salons-nails-spas" },
  ],
  community: [
    { name: "childcare", href: "/category/childcare" },
    { name: "classes/workshops", href: "/category/classes-workshops" },
    { name: "general", href: "/category/general" },
    { name: "groups", href: "/category/groups" },
    { name: "lost & found", href: "/category/lost-found" },
    { name: "volunteers", href: "/category/volunteers" },
  ],
  "buy/sell/trade": [
    { name: "antiq./collectibles", href: "/category/antiques-collectibles" },
    { name: "appliances", href: "/category/appliances" },
    { name: "business", href: "/category/business" },
    { name: "boats & motorcycles", href: "/category/boats-motorcycles" },
    { name: "farm/garden", href: "/category/farm-garden" },
    { name: "clothing/jewelry", href: "/category/clothing-jewelry" },
    { name: "computers/electronics", href: "/category/computers-electronics" },
    { name: "household items", href: "/category/household-items" },
    { name: "free", href: "/category/free" },
    { name: "furniture", href: "/category/furniture" },
    { name: "miscellaneous", href: "/category/miscellaneous" },
    { name: "pets, pet supplies", href: "/category/pets" },
    { name: "sports equip.", href: "/category/sports-equipment" },
    { name: "tickets", href: "/category/tickets" },
    { name: "tools/materials", href: "/category/tools-materials" },
    { name: "want-trade", href: "/category/want-trade" },
    { name: "yard sales", href: "/category/yard-sales" },
  ],
  automotive: [
    { name: "auto-truck-rv", href: "/category/auto-truck-rv" },
    { name: "auto parts", href: "/category/auto-parts" },
    { name: "services", href: "/category/automotive-services" },
  ],
  musician: [
    { name: "available/wanted", href: "/category/musicians-available" },
    { name: "equip/instruments", href: "/category/music-equipment" },
    { name: "instruction", href: "/category/music-instruction" },
    { name: "services", href: "/category/music-services" },
    { name: "plug the band", href: "/category/plug-the-band" },
  ],
  rentals: [
    { name: "roommates", href: "/category/roommates" },
    { name: "apt/condo/house", href: "/category/apt-condo-house" },
    { name: "commercial", href: "/category/commercial-rentals" },
    { name: "vacation", href: "/category/vacation-rentals" },
    { name: "miscellaneous", href: "/category/misc-rentals" },
    { name: "rentals wanted", href: "/category/rentals-wanted" },
  ],
  "real estate": [
    { name: "house/condo", href: "/category/house-condo" },
    { name: "land for sale", href: "/category/land-for-sale" },
    { name: "commercial", href: "/category/commercial-real-estate" },
    { name: "misc", href: "/category/misc-real-estate" },
    { name: "wanted", href: "/category/real-estate-wanted" },
  ],
  dating: [
    { name: "women > men", href: "/category/women-seeking-men" },
    { name: "men > women", href: "/category/men-seeking-women" },
    { name: "men > men", href: "/category/men-seeking-men" },
    { name: "women > women", href: "/category/women-seeking-women" },
    { name: "t >", href: "/category/trans" },
  ],
  services: [
    { name: "biz opps", href: "/category/biz-opps" },
    { name: "business", href: "/category/business-services" },
    { name: "cleaning", href: "/category/cleaning" },
    { name: "computer", href: "/category/computer-services" },
    { name: "creative", href: "/category/creative" },
    { name: "financial", href: "/category/financial" },
    { name: "health & beauty", href: "/category/health-beauty" },
    { name: "home improvement", href: "/category/home-improvement" },
    { name: "landscape/lawn", href: "/category/landscape-lawn" },
    { name: "labor/moving", href: "/category/labor-moving" },
    { name: "legal", href: "/category/legal" },
    { name: "massage", href: "/category/massage" },
    { name: "misc.", href: "/category/misc-services" },
    { name: "real estate", href: "/category/real-estate-services" },
  ],
  jobs: [
    { name: "acctg/finance", href: "/category/accounting-finance" },
    { name: "admin/office", href: "/category/admin-office" },
    { name: "computer/technical", href: "/category/computer-technical" },
    { name: "customer service", href: "/category/customer-service" },
    { name: "domestic", href: "/category/domestic" },
    { name: "driver/delivery/courier", href: "/category/driver-delivery" },
    { name: "education", href: "/category/education" },
    { name: "focus group/studies", href: "/category/focus-group" },
    { name: "job wanted/resume", href: "/category/job-wanted" },
    { name: "mgmt/professional", href: "/category/management-professional" },
    { name: "medical/health", href: "/category/medical-health" },
    { name: "miscellaneous", href: "/category/misc-jobs" },
    { name: "real estate", href: "/category/real-estate-jobs" },
    { name: "rest/retail/hotel", href: "/category/restaurant-retail" },
    { name: "sales/mktg", href: "/category/sales-marketing" },
    { name: "salon/spa", href: "/category/salon-spa" },
    { name: "show biz/audition", href: "/category/show-biz" },
    { name: "trades/labor", href: "/category/trades-labor" },
  ],
} as const

export type CategorySection = keyof typeof CATEGORY_SECTIONS

// Section display order
export const SECTION_ORDER = [
  "local places",
  "community", 
  "buy/sell/trade",
  "automotive",
  "musician",
  "rentals",
  "real estate",
  "dating",
  "services",
  "jobs",
]

// Helper to fetch dynamic categories (for client-side use)
export async function fetchCategories(): Promise<Record<string, Array<{ name: string; href: string }>>> {
  try {
    const res = await fetch("/api/admin/categories")
    if (res.ok) {
      const data = await res.json()
      const result: Record<string, Array<{ name: string; href: string }>> = {}
      
      for (const [section, cats] of Object.entries(data.categories || {})) {
        result[section] = (cats as any[])
          .filter((c: any) => c.active)
          .map((c: any) => ({
            name: c.name,
            href: `/category/${c.slug}`,
          }))
      }
      
      return result
    }
  } catch (error) {
    console.error("Failed to fetch categories:", error)
  }
  
  // Fallback to static categories
  return CATEGORY_SECTIONS as Record<string, Array<{ name: string; href: string }>>
}
