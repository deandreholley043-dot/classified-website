// In-memory database that mimics MySQL query() interface
// This allows the app to work without a real MySQL connection

type Row = Record<string, any>
type Table = Row[]

// Export db object for compatibility with files that import { db }
export const db = {
  query: async <T = any>(sql: string, params?: any[]): Promise<T> => {
    return query<T>(sql, params)
  },
}

const tables: Record<string, Table> = {
  users: [],
  ads: [],
  reviews: [],
  reports: [],
  promo_codes: [],
  transactions: [],
  visitor_sessions: [],
  page_views: [],
  blocked_ips: [],
  audit_logs: [],
  categories: [],
  admin_settings: [
    {
      id: 1,
      price_per_post: 10,
      auto_approve_enabled: 0,
    },
  ],
  password_reset_tokens: [],
  // New stats tables
  events: [], // User interaction events
  user_stats: [], // Aggregated user statistics
  listing_stats: [], // Per-listing statistics
  payment_stats: [], // Payment/revenue tracking
  security_events: [], // Abuse/spam tracking
  blocked_devices: [], // Device fingerprint blocking
  device_fingerprints: [], // Device identification
  moderation_logs: [], // Moderation activity
  media_stats: [], // Media upload tracking
  message_stats: [], // Messaging statistics
  revenue_daily: [], // Daily revenue aggregates
  revenue_monthly: [], // Monthly revenue aggregates
  geo_stats: [], // Geographic statistics
  alerts: [], // System alerts
  report_exports: [], // Export history
  seo_image_metadata: [], // SEO-only image indexing (separate from user-facing images)
  // Spam & abuse prevention tables
  spam_logs: [], // Log of detected spam attempts
  rate_limit_logs: [], // Rate limiting events
  blocked_emails: [], // Blocked email addresses/domains
  blocked_users: [], // Banned user accounts
  spam_keywords: [], // Keywords that trigger spam detection
  trusted_users: [], // Verified/trusted users with elevated permissions
  // Money Maker Tracker tables (isolated revenue tracking system)
  money_maker_settings: [],
  money_maker_revenue_logs: [],
  money_maker_daily_stats: [],
  money_maker_manual_adjustments: [],
  money_maker_exports: [],
}

// Seed initial admin user (password: "admin123" hashed with bcryptjs)
const ADMIN_ID = "admin-001"
const ADMIN_HASH = "$2a$10$xVqYLGMRJz9CkX6A5T0J.OPfGz8V7F1Z2K4W5X6Y7Z8A9B0C1D2E3" // placeholder

function seedData() {
  if (tables.users.length === 0) {
    tables.users.push({
      id: ADMIN_ID,
      email: "admin@classifieds.com",
      password_hash: ADMIN_HASH,
      name: "Admin",
      avatar: null,
      role: "admin",
      btc_balance: 1.5,
      eth_balance: 10.0,
      usdc_balance: 5000,
      usdt_balance: 5000,
      created_at: new Date().toISOString(),
    })

    // Seed some sample ads
    const sampleAds = [
      {
        id: "ad-001",
        short_id: "10234521",
        user_id: ADMIN_ID,
        title: "2019 Toyota Camry - Low Miles",
        category: "automotive",
        description: "Well maintained, clean title, single owner. 45k miles.",
        price: 18500,
        price_in_btc: 0.185,
        location: "California",
        poster_age: 32,
        address: "Los Angeles, CA",
        contact_email: "admin@classifieds.com",
        contact_phone: "555-0101",
        images: "[]",
        ad_type: "sponsored",
        status: "active",
        date_posted: new Date().toISOString(),
        date_approved: new Date().toISOString(),
        expiration_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        rejection_reason: null,
        views: 125,
        clicks: 34,
      },
      {
        id: "ad-002",
        short_id: "10234522",
        user_id: ADMIN_ID,
        title: "2BR Apartment for Rent - Downtown",
        category: "rentals",
        description: "Spacious 2 bedroom apartment in downtown area. Parking included.",
        price: 1800,
        price_in_btc: 0.018,
        location: "New York",
        poster_age: 28,
        address: "Manhattan, NY",
        contact_email: "admin@classifieds.com",
        contact_phone: "555-0102",
        images: "[]",
        ad_type: "free",
        status: "active",
        date_posted: new Date().toISOString(),
        date_approved: new Date().toISOString(),
        expiration_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        rejection_reason: null,
        views: 89,
        clicks: 22,
      },
      {
        id: "ad-003",
        short_id: "10234523",
        user_id: ADMIN_ID,
        title: "Professional Web Development Services",
        category: "services",
        description: "Full-stack web development. React, Next.js, Node.js. Fast turnaround.",
        price: 75,
        price_in_btc: 0.00075,
        location: "Texas",
        poster_age: 26,
        address: "Austin, TX",
        contact_email: "admin@classifieds.com",
        contact_phone: "555-0103",
        images: "[]",
        ad_type: "free",
        status: "active",
        date_posted: new Date().toISOString(),
        date_approved: new Date().toISOString(),
        expiration_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        rejection_reason: null,
        views: 56,
        clicks: 12,
      },
    ]
    tables.ads.push(...sampleAds)

    // Seed visitor sessions for stat counter
    const now = Date.now()
    const visitorData = [
      { id: "vs-001", visitor_ip: "192.168.1.100", user_agent: "Mozilla/5.0 Chrome/120", referrer: "https://google.com", landing_page: "/", last_activity: new Date(now - 1 * 60 * 60 * 1000).toISOString(), page_views: 5, city: "New York", region: "New York", country: "United States", latitude: 40.7128, longitude: -74.006 },
      { id: "vs-002", visitor_ip: "192.168.1.101", user_agent: "Mozilla/5.0 Safari/17", referrer: "https://facebook.com", landing_page: "/categories", last_activity: new Date(now - 2 * 60 * 60 * 1000).toISOString(), page_views: 3, city: "Los Angeles", region: "California", country: "United States", latitude: 34.0522, longitude: -118.2437 },
      { id: "vs-003", visitor_ip: "192.168.1.102", user_agent: "Mozilla/5.0 Firefox/121", referrer: null, landing_page: "/", last_activity: new Date(now - 3 * 60 * 60 * 1000).toISOString(), page_views: 8, city: "Chicago", region: "Illinois", country: "United States", latitude: 41.8781, longitude: -87.6298 },
      { id: "vs-004", visitor_ip: "10.0.0.50", user_agent: "Mozilla/5.0 Chrome/120", referrer: "https://twitter.com", landing_page: "/ad/ad-001", last_activity: new Date(now - 5 * 60 * 60 * 1000).toISOString(), page_views: 2, city: "Houston", region: "Texas", country: "United States", latitude: 29.7604, longitude: -95.3698 },
      { id: "vs-005", visitor_ip: "10.0.0.51", user_agent: "Mozilla/5.0 Edge/120", referrer: "https://bing.com", landing_page: "/", last_activity: new Date(now - 8 * 60 * 60 * 1000).toISOString(), page_views: 4, city: "Toronto", region: "Ontario", country: "Canada", latitude: 43.6532, longitude: -79.3832 },
      { id: "vs-006", visitor_ip: "172.16.0.10", user_agent: "Mozilla/5.0 Chrome/119", referrer: null, landing_page: "/post-ad", last_activity: new Date(now - 12 * 60 * 60 * 1000).toISOString(), page_views: 6, city: "London", region: "England", country: "United Kingdom", latitude: 51.5074, longitude: -0.1278 },
      { id: "vs-007", visitor_ip: "172.16.0.11", user_agent: "Mozilla/5.0 Safari/17", referrer: "https://reddit.com", landing_page: "/", last_activity: new Date(now - 24 * 60 * 60 * 1000).toISOString(), page_views: 7, city: "Miami", region: "Florida", country: "United States", latitude: 25.7617, longitude: -80.1918 },
      { id: "vs-008", visitor_ip: "192.168.2.50", user_agent: "Mozilla/5.0 Chrome/120", referrer: "https://google.com", landing_page: "/categories", last_activity: new Date(now - 36 * 60 * 60 * 1000).toISOString(), page_views: 3, city: "Berlin", region: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.405 },
      { id: "vs-009", visitor_ip: "192.168.2.51", user_agent: "Mozilla/5.0 Firefox/120", referrer: null, landing_page: "/", last_activity: new Date(now - 48 * 60 * 60 * 1000).toISOString(), page_views: 9, city: "Sydney", region: "New South Wales", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
      { id: "vs-010", visitor_ip: "10.10.10.10", user_agent: "Mozilla/5.0 Chrome/118", referrer: "https://google.com", landing_page: "/ad/ad-002", last_activity: new Date(now - 72 * 60 * 60 * 1000).toISOString(), page_views: 4, city: "Paris", region: "Ile-de-France", country: "France", latitude: 48.8566, longitude: 2.3522 },
    ]
    tables.visitor_sessions.push(...visitorData)

    // Seed page views
    const pageViewData = [
      { id: "pv-001", session_id: "vs-001", page_url: "/", page_title: "Home - Postithere", timestamp: new Date(now - 1 * 60 * 60 * 1000).toISOString() },
      { id: "pv-002", session_id: "vs-001", page_url: "/categories", page_title: "Categories - Postithere", timestamp: new Date(now - 1 * 60 * 60 * 1000 + 60000).toISOString() },
      { id: "pv-003", session_id: "vs-001", page_url: "/ad/ad-001", page_title: "2019 Toyota Camry - Postithere", timestamp: new Date(now - 1 * 60 * 60 * 1000 + 120000).toISOString() },
      { id: "pv-004", session_id: "vs-002", page_url: "/categories", page_title: "Categories - Postithere", timestamp: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
      { id: "pv-005", session_id: "vs-002", page_url: "/ad/ad-002", page_title: "2BR Apartment - Postithere", timestamp: new Date(now - 2 * 60 * 60 * 1000 + 30000).toISOString() },
      { id: "pv-006", session_id: "vs-003", page_url: "/", page_title: "Home - Postithere", timestamp: new Date(now - 3 * 60 * 60 * 1000).toISOString() },
      { id: "pv-007", session_id: "vs-003", page_url: "/post-ad", page_title: "Post Ad - Postithere", timestamp: new Date(now - 3 * 60 * 60 * 1000 + 45000).toISOString() },
      { id: "pv-008", session_id: "vs-004", page_url: "/ad/ad-001", page_title: "2019 Toyota Camry - Postithere", timestamp: new Date(now - 5 * 60 * 60 * 1000).toISOString() },
      { id: "pv-009", session_id: "vs-005", page_url: "/", page_title: "Home - Postithere", timestamp: new Date(now - 8 * 60 * 60 * 1000).toISOString() },
      { id: "pv-010", session_id: "vs-006", page_url: "/post-ad", page_title: "Post Ad - Postithere", timestamp: new Date(now - 12 * 60 * 60 * 1000).toISOString() },
      { id: "pv-011", session_id: "vs-007", page_url: "/", page_title: "Home - Postithere", timestamp: new Date(now - 24 * 60 * 60 * 1000).toISOString() },
      { id: "pv-012", session_id: "vs-008", page_url: "/categories", page_title: "Categories - Postithere", timestamp: new Date(now - 36 * 60 * 60 * 1000).toISOString() },
      { id: "pv-013", session_id: "vs-009", page_url: "/", page_title: "Home - Postithere", timestamp: new Date(now - 48 * 60 * 60 * 1000).toISOString() },
      { id: "pv-014", session_id: "vs-010", page_url: "/ad/ad-002", page_title: "2BR Apartment - Postithere", timestamp: new Date(now - 72 * 60 * 60 * 1000).toISOString() },
    ]
    tables.page_views.push(...pageViewData)

    // Seed categories
    const categoryData = [
      // Local Places
      { id: "cat-001", section: "local places", name: "events", slug: "events", sort_order: 1, active: 1 },
      { id: "cat-002", section: "local places", name: "bars/clubs", slug: "bars-clubs", sort_order: 2, active: 1 },
      { id: "cat-003", section: "local places", name: "restaurants", slug: "restaurants", sort_order: 3, active: 1 },
      { id: "cat-004", section: "local places", name: "salons/nails/spas", slug: "salons-nails-spas", sort_order: 4, active: 1 },
      // Community
      { id: "cat-005", section: "community", name: "childcare", slug: "childcare", sort_order: 1, active: 1 },
      { id: "cat-006", section: "community", name: "classes/workshops", slug: "classes-workshops", sort_order: 2, active: 1 },
      { id: "cat-007", section: "community", name: "general", slug: "general", sort_order: 3, active: 1 },
      { id: "cat-008", section: "community", name: "groups", slug: "groups", sort_order: 4, active: 1 },
      { id: "cat-009", section: "community", name: "lost & found", slug: "lost-found", sort_order: 5, active: 1 },
      { id: "cat-010", section: "community", name: "volunteers", slug: "volunteers", sort_order: 6, active: 1 },
      // Buy/Sell/Trade
      { id: "cat-011", section: "buy/sell/trade", name: "antiq./collectibles", slug: "antiques-collectibles", sort_order: 1, active: 1 },
      { id: "cat-012", section: "buy/sell/trade", name: "appliances", slug: "appliances", sort_order: 2, active: 1 },
      { id: "cat-013", section: "buy/sell/trade", name: "business", slug: "business", sort_order: 3, active: 1 },
      { id: "cat-014", section: "buy/sell/trade", name: "boats & motorcycles", slug: "boats-motorcycles", sort_order: 4, active: 1 },
      { id: "cat-015", section: "buy/sell/trade", name: "farm/garden", slug: "farm-garden", sort_order: 5, active: 1 },
      { id: "cat-016", section: "buy/sell/trade", name: "clothing/jewelry", slug: "clothing-jewelry", sort_order: 6, active: 1 },
      { id: "cat-017", section: "buy/sell/trade", name: "computers/electronics", slug: "computers-electronics", sort_order: 7, active: 1 },
      { id: "cat-018", section: "buy/sell/trade", name: "household items", slug: "household-items", sort_order: 8, active: 1 },
      { id: "cat-019", section: "buy/sell/trade", name: "free", slug: "free", sort_order: 9, active: 1 },
      { id: "cat-020", section: "buy/sell/trade", name: "furniture", slug: "furniture", sort_order: 10, active: 1 },
      { id: "cat-021", section: "buy/sell/trade", name: "miscellaneous", slug: "miscellaneous", sort_order: 11, active: 1 },
      { id: "cat-022", section: "buy/sell/trade", name: "pets, pet supplies", slug: "pets", sort_order: 12, active: 1 },
      { id: "cat-023", section: "buy/sell/trade", name: "sports equip.", slug: "sports-equipment", sort_order: 13, active: 1 },
      { id: "cat-024", section: "buy/sell/trade", name: "tickets", slug: "tickets", sort_order: 14, active: 1 },
      { id: "cat-025", section: "buy/sell/trade", name: "tools/materials", slug: "tools-materials", sort_order: 15, active: 1 },
      { id: "cat-026", section: "buy/sell/trade", name: "want-trade", slug: "want-trade", sort_order: 16, active: 1 },
      { id: "cat-027", section: "buy/sell/trade", name: "yard sales", slug: "yard-sales", sort_order: 17, active: 1 },
      // Automotive
      { id: "cat-028", section: "automotive", name: "auto-truck-rv", slug: "auto-truck-rv", sort_order: 1, active: 1 },
      { id: "cat-029", section: "automotive", name: "auto parts", slug: "auto-parts", sort_order: 2, active: 1 },
      { id: "cat-030", section: "automotive", name: "services", slug: "automotive-services", sort_order: 3, active: 1 },
      // Musician
      { id: "cat-031", section: "musician", name: "available/wanted", slug: "musicians-available", sort_order: 1, active: 1 },
      { id: "cat-032", section: "musician", name: "equip/instruments", slug: "music-equipment", sort_order: 2, active: 1 },
      { id: "cat-033", section: "musician", name: "instruction", slug: "music-instruction", sort_order: 3, active: 1 },
      { id: "cat-034", section: "musician", name: "services", slug: "music-services", sort_order: 4, active: 1 },
      { id: "cat-035", section: "musician", name: "plug the band", slug: "plug-the-band", sort_order: 5, active: 1 },
      // Rentals
      { id: "cat-036", section: "rentals", name: "roommates", slug: "roommates", sort_order: 1, active: 1 },
      { id: "cat-037", section: "rentals", name: "apt/condo/house", slug: "apt-condo-house", sort_order: 2, active: 1 },
      { id: "cat-038", section: "rentals", name: "commercial", slug: "commercial-rentals", sort_order: 3, active: 1 },
      { id: "cat-039", section: "rentals", name: "vacation", slug: "vacation-rentals", sort_order: 4, active: 1 },
      { id: "cat-040", section: "rentals", name: "miscellaneous", slug: "misc-rentals", sort_order: 5, active: 1 },
      { id: "cat-041", section: "rentals", name: "rentals wanted", slug: "rentals-wanted", sort_order: 6, active: 1 },
      // Real Estate
      { id: "cat-042", section: "real estate", name: "house/condo", slug: "house-condo", sort_order: 1, active: 1 },
      { id: "cat-043", section: "real estate", name: "land for sale", slug: "land-for-sale", sort_order: 2, active: 1 },
      { id: "cat-044", section: "real estate", name: "commercial", slug: "commercial-real-estate", sort_order: 3, active: 1 },
      { id: "cat-045", section: "real estate", name: "misc", slug: "misc-real-estate", sort_order: 4, active: 1 },
      { id: "cat-046", section: "real estate", name: "wanted", slug: "real-estate-wanted", sort_order: 5, active: 1 },
      // Dating
      { id: "cat-047", section: "dating", name: "women > men", slug: "women-seeking-men", sort_order: 1, active: 1 },
      { id: "cat-048", section: "dating", name: "men > women", slug: "men-seeking-women", sort_order: 2, active: 1 },
      { id: "cat-049", section: "dating", name: "men > men", slug: "men-seeking-men", sort_order: 3, active: 1 },
      { id: "cat-050", section: "dating", name: "women > women", slug: "women-seeking-women", sort_order: 4, active: 1 },
      { id: "cat-051", section: "dating", name: "t >", slug: "trans", sort_order: 5, active: 1 },
      // Services
      { id: "cat-052", section: "services", name: "biz opps", slug: "biz-opps", sort_order: 1, active: 1 },
      { id: "cat-053", section: "services", name: "business", slug: "business-services", sort_order: 2, active: 1 },
      { id: "cat-054", section: "services", name: "cleaning", slug: "cleaning", sort_order: 3, active: 1 },
      { id: "cat-055", section: "services", name: "computer", slug: "computer-services", sort_order: 4, active: 1 },
      { id: "cat-056", section: "services", name: "creative", slug: "creative", sort_order: 5, active: 1 },
      { id: "cat-057", section: "services", name: "financial", slug: "financial", sort_order: 6, active: 1 },
      { id: "cat-058", section: "services", name: "health & beauty", slug: "health-beauty", sort_order: 7, active: 1 },
      { id: "cat-059", section: "services", name: "home improvement", slug: "home-improvement", sort_order: 8, active: 1 },
      { id: "cat-060", section: "services", name: "landscape/lawn", slug: "landscape-lawn", sort_order: 9, active: 1 },
      { id: "cat-061", section: "services", name: "labor/moving", slug: "labor-moving", sort_order: 10, active: 1 },
      { id: "cat-062", section: "services", name: "legal", slug: "legal", sort_order: 11, active: 1 },
      { id: "cat-063", section: "services", name: "massage", slug: "massage", sort_order: 12, active: 1 },
      { id: "cat-064", section: "services", name: "misc.", slug: "misc-services", sort_order: 13, active: 1 },
      { id: "cat-065", section: "services", name: "real estate", slug: "real-estate-services", sort_order: 14, active: 1 },
      // Jobs
      { id: "cat-066", section: "jobs", name: "acctg/finance", slug: "accounting-finance", sort_order: 1, active: 1 },
      { id: "cat-067", section: "jobs", name: "admin/office", slug: "admin-office", sort_order: 2, active: 1 },
      { id: "cat-068", section: "jobs", name: "computer/technical", slug: "computer-technical", sort_order: 3, active: 1 },
      { id: "cat-069", section: "jobs", name: "customer service", slug: "customer-service", sort_order: 4, active: 1 },
      { id: "cat-070", section: "jobs", name: "domestic", slug: "domestic", sort_order: 5, active: 1 },
      { id: "cat-071", section: "jobs", name: "driver/delivery/courier", slug: "driver-delivery", sort_order: 6, active: 1 },
      { id: "cat-072", section: "jobs", name: "education", slug: "education", sort_order: 7, active: 1 },
      { id: "cat-073", section: "jobs", name: "focus group/studies", slug: "focus-group", sort_order: 8, active: 1 },
      { id: "cat-074", section: "jobs", name: "job wanted/resume", slug: "job-wanted", sort_order: 9, active: 1 },
      { id: "cat-075", section: "jobs", name: "mgmt/professional", slug: "management-professional", sort_order: 10, active: 1 },
      { id: "cat-076", section: "jobs", name: "medical/health", slug: "medical-health", sort_order: 11, active: 1 },
      { id: "cat-077", section: "jobs", name: "miscellaneous", slug: "misc-jobs", sort_order: 12, active: 1 },
      { id: "cat-078", section: "jobs", name: "real estate", slug: "real-estate-jobs", sort_order: 13, active: 1 },
      { id: "cat-079", section: "jobs", name: "rest/retail/hotel", slug: "restaurant-retail", sort_order: 14, active: 1 },
      { id: "cat-080", section: "jobs", name: "sales/mktg", slug: "sales-marketing", sort_order: 15, active: 1 },
      { id: "cat-081", section: "jobs", name: "salon/spa", slug: "salon-spa", sort_order: 16, active: 1 },
      { id: "cat-082", section: "jobs", name: "show biz/audition", slug: "show-biz", sort_order: 17, active: 1 },
      { id: "cat-083", section: "jobs", name: "trades/labor", slug: "trades-labor", sort_order: 18, active: 1 },
    ]
    tables.categories.push(...categoryData)

    // Seed promo codes with various types
    tables.promo_codes.push(
      { id: "promo-001", code: "WELCOME50", discount_percentage: 50, discount_type: "percentage", discount_value: 50, active: 1, usage_limit: 100, usage_count: 5, posts_per_day: null, posts_per_week: null, posts_per_month: null, expires_at: null, created_at: new Date().toISOString() },
      { id: "promo-002", code: "SAVE20", discount_percentage: 20, discount_type: "percentage", discount_value: 20, active: 1, usage_limit: 50, usage_count: 2, posts_per_day: null, posts_per_week: null, posts_per_month: null, expires_at: null, created_at: new Date().toISOString() },
      { id: "promo-003", code: "FREEPOST", discount_percentage: 100, discount_type: "free", discount_value: 100, active: 1, usage_limit: 20, usage_count: 0, posts_per_day: 1, posts_per_week: 5, posts_per_month: 10, expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), created_at: new Date().toISOString() },
      { id: "promo-004", code: "VIP2024", discount_percentage: 100, discount_type: "free", discount_value: 100, active: 1, usage_limit: 1000, usage_count: 0, posts_per_day: 5, posts_per_week: 20, posts_per_month: 50, expires_at: null, created_at: new Date().toISOString() },
    )

    // Seed events for tracking
    const eventTypes = ["page_view", "button_click", "contact_click", "phone_click", "favorite", "share", "search"]
    for (let i = 0; i < 100; i++) {
      tables.events.push({
        id: `evt-${String(i).padStart(3, "0")}`,
        session_id: `vs-${String((i % 10) + 1).padStart(3, "0")}`,
        user_id: i % 5 === 0 ? ADMIN_ID : null,
        event_type: eventTypes[i % eventTypes.length],
        event_data: JSON.stringify({ page: "/", action: "click" }),
        page_url: i % 3 === 0 ? "/" : i % 3 === 1 ? "/categories" : "/ad/ad-001",
        timestamp: new Date(now - i * 30 * 60 * 1000).toISOString(),
      })
    }

    // Seed listing stats
    const sampleListingStats = [
      { id: "ls-001", listing_id: "ad-001", impressions: 1250, unique_impressions: 890, detail_views: 125, contact_clicks: 34, phone_clicks: 12, website_clicks: 8, favorite_saves: 23, shares: 5, reports_filed: 0, search_appearances: 450, bump_count: 2, created_at: new Date().toISOString() },
      { id: "ls-002", listing_id: "ad-002", impressions: 890, unique_impressions: 650, detail_views: 89, contact_clicks: 22, phone_clicks: 8, website_clicks: 3, favorite_saves: 15, shares: 3, reports_filed: 1, search_appearances: 320, bump_count: 0, created_at: new Date().toISOString() },
      { id: "ls-003", listing_id: "ad-003", impressions: 560, unique_impressions: 420, detail_views: 56, contact_clicks: 12, phone_clicks: 4, website_clicks: 6, favorite_saves: 8, shares: 2, reports_filed: 0, search_appearances: 180, bump_count: 1, created_at: new Date().toISOString() },
    ]
    tables.listing_stats.push(...sampleListingStats)

    // Seed payment stats / transactions for revenue tracking
    const paymentData = [
      { id: "pay-001", user_id: ADMIN_ID, listing_id: "ad-001", crypto_type: "USDC", amount_crypto: 10, amount_usd: 10, status: "completed", created_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "pay-002", user_id: ADMIN_ID, listing_id: "ad-002", crypto_type: "BTC", amount_crypto: 0.000105, amount_usd: 10, status: "completed", created_at: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "pay-003", user_id: ADMIN_ID, listing_id: null, crypto_type: "ETH", amount_crypto: 0.00286, amount_usd: 10, status: "completed", created_at: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "pay-004", user_id: ADMIN_ID, listing_id: "ad-003", crypto_type: "USDT", amount_crypto: 15, amount_usd: 15, status: "completed", created_at: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "pay-005", user_id: ADMIN_ID, listing_id: null, crypto_type: "USDC", amount_crypto: 25, amount_usd: 25, status: "completed", created_at: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "pay-006", user_id: ADMIN_ID, listing_id: null, crypto_type: "BTC", amount_crypto: 0.000315, amount_usd: 30, status: "pending", created_at: new Date(now - 1 * 60 * 60 * 1000).toISOString() },
    ]
    tables.payment_stats.push(...paymentData)

    // Seed daily revenue
    for (let d = 0; d < 30; d++) {
      const date = new Date(now - d * 24 * 60 * 60 * 1000)
      tables.revenue_daily.push({
        id: `rev-d-${d}`,
        date: date.toISOString().split("T")[0],
        total_usd: Math.floor(Math.random() * 200) + 50,
        btc_usd: Math.floor(Math.random() * 50),
        eth_usd: Math.floor(Math.random() * 40),
        usdc_usd: Math.floor(Math.random() * 80) + 20,
        usdt_usd: Math.floor(Math.random() * 30),
        transactions_count: Math.floor(Math.random() * 20) + 5,
        new_users: Math.floor(Math.random() * 15) + 2,
        new_listings: Math.floor(Math.random() * 25) + 5,
      })
    }

    // Seed security events
    const securityData = [
      { id: "sec-001", event_type: "failed_login", ip_address: "192.168.1.200", user_agent: "Mozilla/5.0", details: JSON.stringify({ attempts: 3, email: "test@test.com" }), risk_score: 30, created_at: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
      { id: "sec-002", event_type: "rapid_posting", ip_address: "10.0.0.100", user_agent: "Mozilla/5.0", details: JSON.stringify({ posts_in_hour: 15 }), risk_score: 60, created_at: new Date(now - 5 * 60 * 60 * 1000).toISOString() },
      { id: "sec-003", event_type: "duplicate_content", ip_address: "172.16.0.50", user_agent: "Mozilla/5.0", details: JSON.stringify({ matching_ads: 3 }), risk_score: 45, created_at: new Date(now - 12 * 60 * 60 * 1000).toISOString() },
      { id: "sec-004", event_type: "vpn_detected", ip_address: "203.0.113.50", user_agent: "Mozilla/5.0", details: JSON.stringify({ provider: "NordVPN" }), risk_score: 25, created_at: new Date(now - 24 * 60 * 60 * 1000).toISOString() },
      { id: "sec-005", event_type: "spam_keyword", ip_address: "192.168.1.150", user_agent: "Mozilla/5.0", details: JSON.stringify({ keyword: "free money" }), risk_score: 80, created_at: new Date(now - 36 * 60 * 60 * 1000).toISOString() },
    ]
    tables.security_events.push(...securityData)

    // Seed moderation logs
    const moderationData = [
      { id: "mod-001", admin_id: ADMIN_ID, action: "approve", target_type: "listing", target_id: "ad-001", details: "Approved after review", created_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "mod-002", admin_id: ADMIN_ID, action: "reject", target_type: "listing", target_id: "ad-004", details: "Inappropriate content", rejection_reason: "Policy violation", created_at: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "mod-003", admin_id: ADMIN_ID, action: "ban_user", target_type: "user", target_id: "user-spam-001", details: "Spam account", created_at: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "mod-004", admin_id: ADMIN_ID, action: "block_ip", target_type: "ip", target_id: "203.0.113.100", details: "Repeated abuse", created_at: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString() },
      { id: "mod-005", admin_id: ADMIN_ID, action: "approve", target_type: "listing", target_id: "ad-002", details: "Auto-approved", created_at: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString() },
    ]
    tables.moderation_logs.push(...moderationData)

    // Seed geo stats
    const geoData = [
      { id: "geo-001", country: "United States", region: "California", city: "Los Angeles", visitors: 450, listings: 120, revenue_usd: 1200, created_at: new Date().toISOString() },
      { id: "geo-002", country: "United States", region: "New York", city: "New York", visitors: 380, listings: 95, revenue_usd: 980, created_at: new Date().toISOString() },
      { id: "geo-003", country: "United States", region: "Texas", city: "Houston", visitors: 220, listings: 65, revenue_usd: 650, created_at: new Date().toISOString() },
      { id: "geo-004", country: "United States", region: "Florida", city: "Miami", visitors: 190, listings: 55, revenue_usd: 520, created_at: new Date().toISOString() },
      { id: "geo-005", country: "Canada", region: "Ontario", city: "Toronto", visitors: 85, listings: 25, revenue_usd: 250, created_at: new Date().toISOString() },
      { id: "geo-006", country: "United Kingdom", region: "England", city: "London", visitors: 65, listings: 18, revenue_usd: 180, created_at: new Date().toISOString() },
    ]
    tables.geo_stats.push(...geoData)

    // Seed alerts
    const alertData = [
      { id: "alert-001", type: "traffic_spike", severity: "info", message: "Traffic increased 50% in the last hour", is_read: 0, created_at: new Date(now - 30 * 60 * 1000).toISOString() },
      { id: "alert-002", type: "suspicious_activity", severity: "warning", message: "Multiple failed login attempts from IP 192.168.1.200", is_read: 0, created_at: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
      { id: "alert-003", type: "payment_failure", severity: "error", message: "Payment processor reported 3 failed transactions", is_read: 1, created_at: new Date(now - 6 * 60 * 60 * 1000).toISOString() },
    ]
    tables.alerts.push(...alertData)

    // Seed SEO image metadata (separate from user-facing images)
    const seoImageData = [
      { 
        id: "seo-img-001", 
        listing_id: "ad-001", 
        provider_id: null,
        original_image_id: "img-001",
        phone_display_format: "310-555-0123",
        phone_digits_format: "3105550123",
        seo_filename: "2019-toyota-camry-los-angeles-seo-img-001.jpg",
        seo_alt_text: "2019 Toyota Camry for sale in Los Angeles automotive",
        seo_caption: "2019 Toyota Camry - Excellent condition, low mileage. Contact: 310-555-0123",
        seo_indexable_url: "https://postithere.com/seo/images/ad-001/seo-img-001",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { 
        id: "seo-img-002", 
        listing_id: "ad-002", 
        provider_id: null,
        original_image_id: "img-002",
        phone_display_format: "213-555-0456",
        phone_digits_format: "2135550456",
        seo_filename: "2br-apartment-downtown-la-seo-img-002.jpg",
        seo_alt_text: "2BR Apartment for rent in Downtown LA rentals",
        seo_caption: "Spacious 2BR apartment in Downtown LA. Contact: 213-555-0456",
        seo_indexable_url: "https://postithere.com/seo/images/ad-002/seo-img-002",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { 
        id: "seo-img-003", 
        listing_id: "ad-003", 
        provider_id: null,
        original_image_id: "img-003",
        phone_display_format: "818-555-0789",
        phone_digits_format: "8185550789",
        seo_filename: "senior-software-engineer-remote-seo-img-003.jpg",
        seo_alt_text: "Senior Software Engineer job posting in jobs",
        seo_caption: "Senior Software Engineer - Remote position available. Contact: 818-555-0789",
        seo_indexable_url: "https://postithere.com/seo/images/ad-003/seo-img-003",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ]
    tables.seo_image_metadata.push(...seoImageData)

    // Seed spam keywords
    const spamKeywordData = [
      { id: "kw-001", keyword: "free money", severity: "high", action: "block", active: 1, created_at: new Date().toISOString() },
      { id: "kw-002", keyword: "casino", severity: "high", action: "block", active: 1, created_at: new Date().toISOString() },
      { id: "kw-003", keyword: "viagra", severity: "high", action: "block", active: 1, created_at: new Date().toISOString() },
      { id: "kw-004", keyword: "crypto investment", severity: "medium", action: "flag", active: 1, created_at: new Date().toISOString() },
      { id: "kw-005", keyword: "work from home $$$", severity: "medium", action: "flag", active: 1, created_at: new Date().toISOString() },
      { id: "kw-006", keyword: "nigerian prince", severity: "high", action: "block", active: 1, created_at: new Date().toISOString() },
      { id: "kw-007", keyword: "wire transfer", severity: "medium", action: "flag", active: 1, created_at: new Date().toISOString() },
      { id: "kw-008", keyword: "lottery winner", severity: "high", action: "block", active: 1, created_at: new Date().toISOString() },
    ]
    tables.spam_keywords.push(...spamKeywordData)

    // Seed blocked emails
    const blockedEmailData = [
      { id: "be-001", email: "spammer@spam.com", type: "exact", reason: "Known spammer", blocked_by: ADMIN_ID, created_at: new Date().toISOString() },
      { id: "be-002", email: "@tempmail.com", type: "domain", reason: "Disposable email domain", blocked_by: ADMIN_ID, created_at: new Date().toISOString() },
      { id: "be-003", email: "@fakeinbox.com", type: "domain", reason: "Disposable email domain", blocked_by: ADMIN_ID, created_at: new Date().toISOString() },
      { id: "be-004", email: "@guerrillamail.com", type: "domain", reason: "Disposable email domain", blocked_by: ADMIN_ID, created_at: new Date().toISOString() },
      { id: "be-005", email: "@10minutemail.com", type: "domain", reason: "Disposable email domain", blocked_by: ADMIN_ID, created_at: new Date().toISOString() },
    ]
    tables.blocked_emails.push(...blockedEmailData)

    // Seed trusted users
    const trustedUserData = [
      { id: "tu-001", user_id: ADMIN_ID, trust_level: "admin", bypass_spam_check: 1, bypass_rate_limit: 1, verified_at: new Date().toISOString(), verified_by: "system", notes: "System admin" },
    ]
    tables.trusted_users.push(...trustedUserData)

    // Seed spam logs (recent examples)
    const spamLogData = [
      { id: "sl-001", user_id: null, ip_address: "203.0.113.50", email: "scammer@tempmail.com", action: "blocked", reason: "Disposable email domain", content_snippet: "Make $5000 daily...", created_at: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
      { id: "sl-002", user_id: null, ip_address: "198.51.100.25", email: "test@test.com", action: "flagged", reason: "Spam keyword detected: crypto investment", content_snippet: "Best crypto investment opportunity...", created_at: new Date(now - 5 * 60 * 60 * 1000).toISOString() },
      { id: "sl-003", user_id: null, ip_address: "192.0.2.100", email: "user@fakeinbox.com", action: "blocked", reason: "Disposable email domain", content_snippet: "Contact me at...", created_at: new Date(now - 12 * 60 * 60 * 1000).toISOString() },
    ]
    tables.spam_logs.push(...spamLogData)

    // Seed rate limit logs
    const rateLimitData = [
      { id: "rl-001", user_id: null, ip_address: "203.0.113.75", endpoint: "/api/ads", limit_type: "posts_per_hour", limit_value: 10, current_count: 15, action: "blocked", created_at: new Date(now - 1 * 60 * 60 * 1000).toISOString() },
      { id: "rl-002", user_id: null, ip_address: "198.51.100.50", endpoint: "/api/auth/login", limit_type: "login_attempts", limit_value: 5, current_count: 8, action: "blocked", created_at: new Date(now - 3 * 60 * 60 * 1000).toISOString() },
    ]
    tables.rate_limit_logs.push(...rateLimitData)

    // Seed Money Maker Tracker data (isolated revenue tracking)
    const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM
    
    // Settings
    tables.money_maker_settings.push({
      id: "mm-settings-001",
      monthly_goal: 6000,
      current_month: currentMonth,
      alert_threshold_warning: 70, // % of goal
      alert_threshold_danger: 50,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })

    // Revenue logs by category
    const revenueCategories = [
      { category: "membership_subscriptions", amount: 1250, count: 25 },
      { category: "paid_listings", amount: 450, count: 45 },
      { category: "featured_listings", amount: 320, count: 16 },
      { category: "bumped_listings", amount: 180, count: 36 },
      { category: "sponsored_ads", amount: 600, count: 4 },
      { category: "agency_accounts", amount: 500, count: 2 },
      { category: "provider_accounts", amount: 300, count: 3 },
      { category: "banner_ads", amount: 400, count: 2 },
      { category: "verification_fees", amount: 150, count: 15 },
      { category: "addons_upgrades", amount: 100, count: 10 },
    ]
    
    revenueCategories.forEach((cat, i) => {
      tables.money_maker_revenue_logs.push({
        id: `mm-rev-${String(i + 1).padStart(3, "0")}`,
        month: currentMonth,
        category: cat.category,
        amount: cat.amount,
        transaction_count: cat.count,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
    })

    // Daily stats for the past 15 days
    for (let d = 0; d < 15; d++) {
      const date = new Date(now - d * 24 * 60 * 60 * 1000)
      const dateStr = date.toISOString().split("T")[0]
      const dayRevenue = Math.floor(Math.random() * 300) + 100
      tables.money_maker_daily_stats.push({
        id: `mm-daily-${String(d + 1).padStart(3, "0")}`,
        date: dateStr,
        month: currentMonth,
        revenue: dayRevenue,
        new_users: Math.floor(Math.random() * 20) + 5,
        new_paid_users: Math.floor(Math.random() * 8) + 1,
        new_listings: Math.floor(Math.random() * 30) + 10,
        bumped_listings: Math.floor(Math.random() * 15) + 2,
        featured_ads: Math.floor(Math.random() * 5) + 1,
        sponsored_ads: Math.floor(Math.random() * 3),
        credits_purchased: Math.floor(Math.random() * 10) + 2,
        admin_notes: d === 0 ? "Good traffic day" : null,
        created_at: date.toISOString(),
      })
    }

    // Manual adjustments
    tables.money_maker_manual_adjustments.push({
      id: "mm-adj-001",
      month: currentMonth,
      amount: 150,
      reason: "PayPal refund correction",
      admin_id: ADMIN_ID,
      created_at: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    })
  }
}

seedData()

// Simple SQL parser that handles the queries used in this app
export async function query<T = any>(sql: string, params?: any[]): Promise<T> {
  const trimmed = sql.trim().replace(/\s+/g, " ")

  // Replace ? placeholders with actual values for matching
  let paramIndex = 0
  const getParam = () => {
    if (!params || paramIndex >= params.length) return undefined
    return params[paramIndex++]
  }

  // SELECT queries
  if (trimmed.toUpperCase().startsWith("SELECT")) {
    return handleSelect(trimmed, params || []) as T
  }

  // INSERT queries
  if (trimmed.toUpperCase().startsWith("INSERT")) {
    return handleInsert(trimmed, params || []) as T
  }

  // UPDATE queries
  if (trimmed.toUpperCase().startsWith("UPDATE")) {
    return handleUpdate(trimmed, params || []) as T
  }

  // DELETE queries
  if (trimmed.toUpperCase().startsWith("DELETE")) {
    return handleDelete(trimmed, params || []) as T
  }

  return [] as T
}

function getTableName(sql: string): string {
  // FROM table_name or INTO table_name or UPDATE table_name
  const fromMatch = sql.match(/FROM\s+(\w+)/i)
  if (fromMatch) return fromMatch[1]

  const intoMatch = sql.match(/INTO\s+(\w+)/i)
  if (intoMatch) return intoMatch[1]

  const updateMatch = sql.match(/UPDATE\s+(\w+)/i)
  if (updateMatch) return updateMatch[1]

  const deleteMatch = sql.match(/DELETE\s+FROM\s+(\w+)/i)
  if (deleteMatch) return deleteMatch[1]

  return ""
}

function handleSelect(sql: string, params: any[]): any[] {
  // Detect JOIN
  const joinMatch = sql.match(/FROM\s+(\w+)\s+(\w+)?\s*JOIN\s+(\w+)\s+(\w+)?\s*ON\s+(\w+)\.(\w+)\s*=\s*(\w+)\.(\w+)/i)

  let results: any[]

  if (joinMatch) {
    const table1 = joinMatch[1]
    const alias1 = joinMatch[2] || table1
    const table2 = joinMatch[3]
    const alias2 = joinMatch[4] || table2
    const joinLeftAlias = joinMatch[5]
    const joinLeftCol = joinMatch[6]
    const joinRightAlias = joinMatch[7]
    const joinRightCol = joinMatch[8]

    const rows1 = tables[table1] || []
    const rows2 = tables[table2] || []

    results = []
    for (const r1 of rows1) {
      for (const r2 of rows2) {
        const leftVal = joinLeftAlias === alias1 || joinLeftAlias === table1 ? r1[joinLeftCol] : r2[joinLeftCol]
        const rightVal = joinRightAlias === alias1 || joinRightAlias === table1 ? r1[joinRightCol] : r2[joinRightCol]
        if (leftVal === rightVal) {
          // Merge rows, prefixing with alias for conflicts
          const merged: Record<string, any> = {}
          for (const [k, v] of Object.entries(r1)) merged[k] = v
          for (const [k, v] of Object.entries(r2)) {
            if (k in merged) {
              // Keep the first table's value for conflicting keys unless selected with alias
              merged[`${alias2}_${k}`] = v
            } else {
              merged[k] = v
            }
          }
          // Handle aliased selects like u.name as user_name
          const aliasSelects = [...sql.matchAll(/(\w+)\.(\w+)\s+as\s+(\w+)/gi)]
          for (const m of aliasSelects) {
            const a = m[1]
            const col = m[2]
            const aliasName = m[3]
            if (a === alias1 || a === table1) {
              merged[aliasName] = r1[col]
            } else if (a === alias2 || a === table2) {
              merged[aliasName] = r2[col]
            }
          }
          results.push(merged)
        }
      }
    }
  } else {
    const tableName = getTableName(sql)
    results = [...(tables[tableName] || [])]
  }

  // Apply WHERE clause
  const whereMatch = sql.match(/WHERE\s+(.+?)(?:\s+ORDER\s+|\s+GROUP\s+|\s+LIMIT\s+|\s+$)/i)
  if (whereMatch) {
    let whereClause = whereMatch[1].trim()
    // Remove "1=1 AND" prefix
    whereClause = whereClause.replace(/^1\s*=\s*1\s+AND\s+/i, "").trim()
    if (whereClause && whereClause !== "1=1" && whereClause !== "1 = 1") {
      const conditions = whereClause.split(/\s+AND\s+/i)
      let paramIdx = 0
      for (const cond of conditions) {
        const trimCond = cond.trim()
        // Handle table.column = ? or column = ?
        const eqMatch = trimCond.match(/(?:(\w+)\.)?(\w+)\s*=\s*\?/i)
        if (eqMatch) {
          const col = eqMatch[2]
          const val = params[paramIdx++]
          results = results.filter((r) => {
            const rowVal = r[col]
            if (rowVal === undefined) return false
            return String(rowVal) === String(val)
          })
        }
        // Handle column LIKE ?
        const likeMatch = trimCond.match(/(?:(\w+)\.)?(\w+)\s+LIKE\s+\?/i)
        if (likeMatch) {
          const col = likeMatch[2]
          const val = String(params[paramIdx++]).replace(/%/g, "")
          results = results.filter((r) => {
            const rowVal = r[col]
            if (rowVal === undefined) return false
            return String(rowVal).toLowerCase().includes(val.toLowerCase())
          })
        }
      }
    } else {
      // Just "1=1", no filtering needed, but consume params for any appended conditions
    }
  }

  // Apply ORDER BY
  const orderMatch = sql.match(/ORDER\s+BY\s+(?:\w+\.)?(\w+)\s*(ASC|DESC)?/i)
  if (orderMatch) {
    const col = orderMatch[1]
    const dir = (orderMatch[2] || "ASC").toUpperCase()
    results.sort((a, b) => {
      const aVal = a[col] ?? ""
      const bVal = b[col] ?? ""
      if (dir === "DESC") return aVal > bVal ? -1 : aVal < bVal ? 1 : 0
      return aVal < bVal ? -1 : aVal > bVal ? 1 : 0
    })
  }

  // Apply LIMIT
  const limitMatch = sql.match(/LIMIT\s+(\d+)/i)
  if (limitMatch) {
    results = results.slice(0, parseInt(limitMatch[1]))
  }

  // Handle COUNT(*)
  if (sql.match(/SELECT\s+COUNT\s*\(\s*\*\s*\)/i)) {
    return [{ count: results.length, "COUNT(*)": results.length }]
  }

  return results
}

function handleInsert(sql: string, params: any[]): any {
  const tableName = getTableName(sql)
  if (!tables[tableName]) tables[tableName] = []

  // Parse column names from INSERT INTO table (col1, col2, ...) VALUES (?, ?, ...)
  const colMatch = sql.match(/\(([^)]+)\)\s*VALUES/i)
  if (colMatch) {
    const columns = colMatch[1].split(",").map((c) => c.trim())
    const row: Row = {}
    columns.forEach((col, i) => {
      row[col] = params[i] !== undefined ? params[i] : null
    })
    tables[tableName].push(row)
  }

  return { insertId: params[0], affectedRows: 1 }
}

function handleUpdate(sql: string, params: any[]): any {
  const tableName = getTableName(sql)
  if (!tables[tableName]) return { affectedRows: 0 }

  // Parse SET clause
  const setMatch = sql.match(/SET\s+(.+?)\s+WHERE/i)
  if (!setMatch) return { affectedRows: 0 }

  const setParts = setMatch[1].split(",").map((s) => s.trim())
  const setCols: { col: string; paramIdx: number }[] = []
  let paramIdx = 0
  for (const part of setParts) {
    const m = part.match(/(\w+)\s*=\s*\?/i)
    if (m) {
      setCols.push({ col: m[1], paramIdx })
      paramIdx++
    }
  }

  // Parse WHERE clause
  const whereMatch = sql.match(/WHERE\s+(.+)$/i)
  let affectedRows = 0

  if (whereMatch) {
    const conditions = whereMatch[1].split(/\s+AND\s+/i)
    const whereCols: { col: string; val: any }[] = []
    for (const cond of conditions) {
      const m = cond.trim().match(/(\w+)\s*=\s*\?/i)
      if (m) {
        whereCols.push({ col: m[1], val: params[paramIdx++] })
      }
    }

    for (const row of tables[tableName]) {
      const matches = whereCols.every((wc) => String(row[wc.col]) === String(wc.val))
      if (matches) {
        for (const sc of setCols) {
          row[sc.col] = params[sc.paramIdx]
        }
        affectedRows++
      }
    }
  }

  return { affectedRows }
}

function handleDelete(sql: string, params: any[]): any {
  const tableName = getTableName(sql)
  if (!tables[tableName]) return { affectedRows: 0 }

  const whereMatch = sql.match(/WHERE\s+(.+)$/i)
  if (!whereMatch) {
    const count = tables[tableName].length
    tables[tableName] = []
    return { affectedRows: count }
  }

  const conditions = whereMatch[1].split(/\s+AND\s+/i)
  let paramIdx = 0
  const whereCols: { col: string; val: any }[] = []
  for (const cond of conditions) {
    const m = cond.trim().match(/(\w+)\s*=\s*\?/i)
    if (m) {
      whereCols.push({ col: m[1], val: params[paramIdx++] })
    }
  }

  const before = tables[tableName].length
  tables[tableName] = tables[tableName].filter(
    (row) => !whereCols.every((wc) => String(row[wc.col]) === String(wc.val)),
  )

  return { affectedRows: before - tables[tableName].length }
}
