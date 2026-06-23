import { type NextRequest, NextResponse } from "next/server"
import { generateSummaryReport } from "@/lib/stat-counter-email"
import { STAT_CONFIG } from "@/lib/stat-counter-config"

// Cron job endpoint for sending daily/weekly stat summaries
// Configure in Vercel: https://vercel.com/docs/cron-jobs
export async function GET(request: NextRequest) {
  try {
    // Verify cron secret to prevent unauthorized access
    const authHeader = request.headers.get("authorization")
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get("period") as "daily" | "weekly"

    if (!period || (period !== "daily" && period !== "weekly")) {
      return NextResponse.json({ error: "Invalid period parameter" }, { status: 400 })
    }

    // Check if summary is enabled
    if (period === "daily" && !STAT_CONFIG.DAILY_SUMMARY_ENABLED) {
      return NextResponse.json({ message: "Daily summary is disabled" })
    }

    if (period === "weekly" && !STAT_CONFIG.WEEKLY_SUMMARY_ENABLED) {
      return NextResponse.json({ message: "Weekly summary is disabled" })
    }

    await generateSummaryReport(period)

    return NextResponse.json({
      success: true,
      message: `${period} summary report generated and sent`,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Stat summary cron error:", error)
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}
