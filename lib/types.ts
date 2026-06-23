export type AdStatus = "pending" | "approved" | "rejected" | "auto-approved" | "active" | "deactivated" | "expired"

export type AdCategory = "jobs" | "marketplace" | "services" | "real-estate" | "vehicles" | "community"

export type Ad = {
  id: string
  shortId: string
  userId: string
  userName: string
  userAvatar?: string
  title: string
  category: AdCategory
  description: string
  price?: number
  priceInBtc?: number
  location: string
  posterAge?: number
  address?: string
  contactEmail: string
  contactPhone?: string
  images: string[]
  datePosted: string
  dateApproved?: string
  expirationDate?: string
  adType: "free" | "sponsored"
  paymentCrypto?: CryptoType
  paymentAmount?: number
  status: AdStatus
  rejectionReason?: string
  views: number
  clicks: number
}

export type PromoCode = {
  id: string
  code: string
  discountType: "percentage" | "fixed" | "free"
  discountPercentage?: number
  discountAmount?: number
  active: boolean
  usageLimit: number
  usageCount: number
  // Post limits
  postsPerDay?: number | null
  postsPerWeek?: number | null
  postsPerMonth?: number | null
  // Expiration
  expiresAt?: string | null
  createdAt?: string
}

export type AdminSettings = {
  autoApproveEnabled: boolean
}

export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
]

export type Review = {
  id: string
  adId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment?: string
  createdAt: string
  updatedAt: string
}

export type CryptoType = "BTC" | "ETH" | "USDC" | "USDT"

export type CryptoBalance = {
  btc: number
  eth: number
  usdc: number
  usdt: number
}

export type Transaction = {
  id: string
  userId: string
  cryptoType: CryptoType
  amountCrypto: number
  amountUsd: number
  type: "deposit" | "withdrawal" | "payment" | "refund"
  description?: string
  createdAt: string
}

export type User = {
  id: string
  email: string
  name: string
  avatar?: string
  role: "user" | "admin"
  btcBalanceUsd: number
  ethBalanceUsd: number
  usdcBalanceUsd: number
  usdtBalanceUsd: number
  createdAt: string
}

export type Payment = {
  id: string
  userId: string
  adId?: string
  cryptoType: CryptoType
  amountCrypto: number
  amountUsd: number
  exchangeRate: number
  status: "pending" | "completed" | "failed"
  paymentAddress?: string
  transactionHash?: string
  createdAt: string
  completedAt?: string
}

export type PricingSettings = {
  freeAdEnabled: boolean
  sponsoredAdPriceUsd: number
  sponsoredAdPriceBtc?: number
  sponsoredAdPriceEth?: number
  sponsoredAdPriceUsdc?: number
  sponsoredAdPriceUsdt?: number
}
