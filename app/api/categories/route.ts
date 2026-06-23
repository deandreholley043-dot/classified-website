import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { CATEGORY_SECTIONS } from "@/lib/categories"

export async function GET() {
  try {
    const categories = await query<any[]>("SELECT * FROM categories WHERE active = 1 ORDER BY section, sort_order")
    
    if (categories.length === 0) {
      // Return static fallback if no categories in DB
      return NextResponse.json({ categories: CATEGORY_SECTIONS })
    }
    
    // Group by section
    const grouped: Record<string, Array<{ name: string; href: string }>> = {}
    for (const cat of categories) {
      if (!grouped[cat.section]) {
        grouped[cat.section] = []
      }
      grouped[cat.section].push({
        name: cat.name,
        href: `/category/${cat.slug}`,
      })
    }
    
    return NextResponse.json({ categories: grouped })
  } catch (error) {
    console.error("[v0] Get categories error:", error)
    // Return static fallback on error
    return NextResponse.json({ categories: CATEGORY_SECTIONS })
  }
}
