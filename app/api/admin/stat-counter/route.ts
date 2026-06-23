import { type NextRequest, NextResponse } from "next/server"
import { verifyAdmin } from "@/lib/admin-middleware"
import { getVisitorStats } from "@/lib/stat-counter"

export async function GET(request: NextRequest) {
  try {
    const admin = await verifyAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get("startDate") ? new Date(searchParams.get("startDate")!) : undefined
    const endDate = searchParams.get("endDate") ? new Date(searchParams.get("endDate")!) : undefined

    const stats = await getVisitorStats(startDate, endDate)

    return NextResponse.json(stats)
  } catch (error) {
    console.error("[v0] StatCounter API error:", error)
    return NextResponse.json({ error: "Failed to fetch visitor statistics" }, { status: 500 })
  }
}
