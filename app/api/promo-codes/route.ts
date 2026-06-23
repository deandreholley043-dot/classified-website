import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get("code")

    // If code is provided, validate specific promo code
    if (code) {
      const promoCodes = await query<any[]>("SELECT * FROM promo_codes WHERE code = ? AND active = 1", [code.toUpperCase()])
      if (promoCodes.length === 0) {
        return NextResponse.json({ valid: false, error: "Invalid or inactive promo code" }, { status: 404 })
      }
      const pc = promoCodes[0]
      
      // Check if expired
      if (pc.expires_at && new Date(pc.expires_at) < new Date()) {
        return NextResponse.json({ valid: false, error: "Promo code has expired" }, { status: 400 })
      }
      
      // Check usage limit
      if (pc.usage_count >= pc.usage_limit) {
        return NextResponse.json({ valid: false, error: "Promo code usage limit reached" }, { status: 400 })
      }

      return NextResponse.json({
        valid: true,
        id: pc.id,
        code: pc.code,
        discount_type: pc.discount_type,
        discount_value: pc.discount_value || pc.discount_percentage,
        discountPercentage: pc.discount_percentage,
        postsPerDay: pc.posts_per_day,
        postsPerWeek: pc.posts_per_week,
        postsPerMonth: pc.posts_per_month,
        expiresAt: pc.expires_at,
        usageLimit: pc.usage_limit,
        usageCount: pc.usage_count,
      })
    }

    // Return all promo codes for admin
    const promoCodes = await query<any[]>("SELECT * FROM promo_codes ORDER BY created_at DESC")
    return NextResponse.json(
      promoCodes.map((pc) => ({
        id: pc.id,
        code: pc.code,
        discountType: pc.discount_type || "percentage",
        discountPercentage: pc.discount_percentage,
        discountValue: pc.discount_value || pc.discount_percentage,
        active: Boolean(pc.active),
        usageLimit: pc.usage_limit,
        usageCount: pc.usage_count,
        postsPerDay: pc.posts_per_day,
        postsPerWeek: pc.posts_per_week,
        postsPerMonth: pc.posts_per_month,
        expiresAt: pc.expires_at,
        createdAt: pc.created_at,
      })),
    )
  } catch (error) {
    console.error("[v0] Get promo codes error:", error)
    return NextResponse.json({ error: "Failed to fetch promo codes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { 
      code, 
      discountType = "percentage",
      discountPercentage = 0, 
      discountValue,
      usageLimit = 100,
      postsPerDay,
      postsPerWeek,
      postsPerMonth,
      expiresAt
    } = await request.json()

    const id = `promo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    const finalDiscountValue = discountType === "free" ? 100 : (discountValue || discountPercentage)

    await query(
      "INSERT INTO promo_codes (id, code, discount_type, discount_percentage, discount_value, usage_limit, posts_per_day, posts_per_week, posts_per_month, expires_at, active, usage_count, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        id,
        code.toUpperCase(),
        discountType,
        discountType === "percentage" ? finalDiscountValue : 0,
        finalDiscountValue,
        usageLimit,
        postsPerDay || null,
        postsPerWeek || null,
        postsPerMonth || null,
        expiresAt || null,
        1,
        0,
        new Date().toISOString(),
      ]
    )

    return NextResponse.json({ id, code: code.toUpperCase() })
  } catch (error) {
    console.error("[v0] Create promo code error:", error)
    return NextResponse.json({ error: "Failed to create promo code" }, { status: 500 })
  }
}
