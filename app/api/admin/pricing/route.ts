import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyAdminAuth } from "@/lib/admin-middleware"
import { logAdminAction } from "@/lib/admin-middleware"

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAdminAuth(request)
    if (authResult instanceof NextResponse) {
      return authResult
    }

    const [settings] = await query("SELECT * FROM pricing_settings WHERE id = 1")

    if (!settings) {
      return NextResponse.json({ error: "Pricing settings not found" }, { status: 404 })
    }

    return NextResponse.json({
      freeAdEnabled: settings.free_ad_enabled,
      sponsoredAdPriceUsd: Number.parseFloat(settings.sponsored_ad_price_usd),
      sponsoredAdPriceBtc: settings.sponsored_ad_price_btc ? Number.parseFloat(settings.sponsored_ad_price_btc) : null,
      sponsoredAdPriceEth: settings.sponsored_ad_price_eth ? Number.parseFloat(settings.sponsored_ad_price_eth) : null,
      sponsoredAdPriceUsdc: settings.sponsored_ad_price_usdc
        ? Number.parseFloat(settings.sponsored_ad_price_usdc)
        : null,
      sponsoredAdPriceUsdt: settings.sponsored_ad_price_usdt
        ? Number.parseFloat(settings.sponsored_ad_price_usdt)
        : null,
    })
  } catch (error) {
    console.error("[v0] Error fetching pricing settings:", error)
    return NextResponse.json({ error: "Failed to fetch pricing settings" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authResult = await verifyAdminAuth(request)
    if (authResult instanceof NextResponse) {
      return authResult
    }

    const adminId = authResult.userId
    const body = await request.json()
    const {
      freeAdEnabled,
      sponsoredAdPriceUsd,
      sponsoredAdPriceBtc,
      sponsoredAdPriceEth,
      sponsoredAdPriceUsdc,
      sponsoredAdPriceUsdt,
    } = body

    await query(
      `UPDATE pricing_settings 
       SET free_ad_enabled = ?, 
           sponsored_ad_price_usd = ?,
           sponsored_ad_price_btc = ?,
           sponsored_ad_price_eth = ?,
           sponsored_ad_price_usdc = ?,
           sponsored_ad_price_usdt = ?
       WHERE id = 1`,
      [
        freeAdEnabled,
        sponsoredAdPriceUsd,
        sponsoredAdPriceBtc,
        sponsoredAdPriceEth,
        sponsoredAdPriceUsdc,
        sponsoredAdPriceUsdt,
      ],
    )

    await logAdminAction(adminId, "update_pricing", `Updated pricing settings`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating pricing settings:", error)
    return NextResponse.json({ error: "Failed to update pricing settings" }, { status: 500 })
  }
}
