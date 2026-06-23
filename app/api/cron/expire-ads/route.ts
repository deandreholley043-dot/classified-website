import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    await query(
      `UPDATE ads 
       SET status = 'expired' 
       WHERE status = 'active' 
       AND expiration_date IS NOT NULL 
       AND expiration_date < NOW()`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Expire ads error:", error)
    return NextResponse.json({ error: "Failed to expire ads" }, { status: 500 })
  }
}
