import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ads = await query<any[]>(
      `SELECT 
        a.*,
        u.name as user_name,
        u.avatar as user_avatar
      FROM ads a
      JOIN users u ON a.user_id = u.id
      WHERE a.id = ?`,
      [params.id],
    )

    if (ads.length === 0) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 })
    }

    const ad = ads[0]
    const transformedAd = {
      id: ad.id,
      userId: ad.user_id,
      userName: ad.user_name,
      userAvatar: ad.user_avatar,
      title: ad.title,
      category: ad.category,
      description: ad.description,
      price: ad.price ? Number.parseFloat(ad.price) : undefined,
      priceInBtc: ad.price_in_btc ? Number.parseFloat(ad.price_in_btc) : undefined,
      location: ad.location,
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
    }

    return NextResponse.json(transformedAd)
  } catch (error) {
    console.error("[v0] Get ad error:", error)
    return NextResponse.json({ error: "Failed to fetch ad" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const updates = await request.json()
    const fields: string[] = []
    const values: any[] = []

    if (updates.status === "active" && !updates.expirationDate) {
      updates.expirationDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }

    // Build dynamic update query
    Object.entries(updates).forEach(([key, value]) => {
      // Convert camelCase to snake_case
      const dbKey = key.replace(/([A-Z])/g, "_$1").toLowerCase()
      fields.push(`${dbKey} = ?`)
      values.push(value)
    })

    values.push(params.id)

    await query(`UPDATE ads SET ${fields.join(", ")} WHERE id = ?`, values)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update ad error:", error)
    return NextResponse.json({ error: "Failed to update ad" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await query("DELETE FROM ads WHERE id = ?", [params.id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete ad error:", error)
    return NextResponse.json({ error: "Failed to delete ad" }, { status: 500 })
  }
}
