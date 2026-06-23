import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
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
    console.error("[v0] Error fetching pricing:", error)
    return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 })
  }
}
