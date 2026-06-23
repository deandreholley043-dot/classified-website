import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { generateShortId } from "@/lib/short-id-generator"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")
    const category = searchParams.get("category")
    const location = searchParams.get("location")
    const userId = searchParams.get("userId")

    let sql = `
      SELECT 
        a.*,
        u.name as user_name,
        u.avatar as user_avatar
      FROM ads a
      JOIN users u ON a.user_id = u.id
      WHERE 1=1
    `
    const params: any[] = []

    if (status) {
      sql += " AND a.status = ?"
      params.push(status)
    }

    if (category) {
      sql += " AND a.category = ?"
      params.push(category)
    }

    if (location) {
      sql += " AND a.location = ?"
      params.push(location)
    }

    if (userId) {
      sql += " AND a.user_id = ?"
      params.push(userId)
    }

    sql += " ORDER BY a.date_posted DESC"

    const ads = await query<any[]>(sql, params)

    // Transform to match frontend types
    const transformedAds = ads.map((ad) => ({
      id: ad.id,
      shortId: ad.short_id,
      userId: ad.user_id,
      userName: ad.user_name,
      userAvatar: ad.user_avatar,
      title: ad.title,
      category: ad.category,
      description: ad.description,
      price: ad.price ? Number.parseFloat(ad.price) : undefined,
      priceInBtc: ad.price_in_btc ? Number.parseFloat(ad.price_in_btc) : undefined,
      location: ad.location,
      posterAge: ad.poster_age,
      address: ad.address,
      contactEmail: ad.contact_email,
      contactPhone: ad.contact_phone,
      images: JSON.parse(ad.images || "[]"),
      datePosted: ad.date_posted,
      dateApproved: ad.date_approved,
      expirationDate: ad.expiration_date,
      adType: ad.ad_type,
      status: ad.status,
      rejectionReason: ad.rejection_reason,
      views: ad.views,
      clicks: ad.clicks,
    }))

    return NextResponse.json(transformedAds)
  } catch (error) {
    console.error("[v0] Get ads error:", error)
    return NextResponse.json({ error: "Failed to fetch ads" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const ad = await request.json()
    const { randomUUID } = await import("crypto")
    const adId = randomUUID()

    let shortId = generateShortId()
    let attempts = 0
    while (attempts < 10) {
      const existing = await query<any[]>("SELECT id FROM ads WHERE short_id = ?", [shortId])
      if (existing.length === 0) break
      shortId = generateShortId()
      attempts++
    }

    // Check auto-approve setting
    const settings = await query<any[]>("SELECT auto_approve_enabled FROM admin_settings WHERE id = 1")
    const autoApprove = settings[0]?.auto_approve_enabled || false
    const status = autoApprove ? "active" : "pending"

    const expirationDate = autoApprove ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : null

    await query(
      `INSERT INTO ads (
        id, short_id, user_id, title, category, description, price, price_in_btc,
        location, poster_age, address, contact_email, contact_phone, images, ad_type, status, expiration_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        adId,
        shortId,
        ad.userId,
        ad.title,
        ad.category,
        ad.description,
        ad.price || null,
        ad.priceInBtc || null,
        ad.location,
        ad.posterAge || null,
        ad.address || null,
        ad.contactEmail,
        ad.contactPhone || null,
        JSON.stringify(ad.images || []),
        ad.adType,
        status,
        expirationDate,
      ],
    )

    return NextResponse.json({ id: adId, shortId, status })
  } catch (error) {
    console.error("[v0] Create ad error:", error)
    return NextResponse.json({ error: "Failed to create ad" }, { status: 500 })
  }
}
