import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const settings = await query<any[]>("SELECT * FROM admin_settings WHERE id = 1")
    if (settings.length === 0) {
      return NextResponse.json({ autoApproveEnabled: false })
    }
    return NextResponse.json({ autoApproveEnabled: Boolean(settings[0].auto_approve_enabled) })
  } catch (error) {
    console.error("[v0] Get settings error:", error)
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { autoApproveEnabled } = await request.json()
    await query("UPDATE admin_settings SET auto_approve_enabled = ? WHERE id = 1", [autoApproveEnabled])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update settings error:", error)
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
  }
}
