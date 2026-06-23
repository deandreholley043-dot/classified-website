import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const categories = await query<any[]>("SELECT * FROM categories ORDER BY section, sort_order")
    
    // Group by section
    const grouped: Record<string, any[]> = {}
    for (const cat of categories) {
      if (!grouped[cat.section]) {
        grouped[cat.section] = []
      }
      grouped[cat.section].push({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        sortOrder: cat.sort_order,
        active: Boolean(cat.active),
      })
    }
    
    return NextResponse.json({ categories: grouped, raw: categories })
  } catch (error) {
    console.error("[v0] Get categories error:", error)
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { section, name, slug } = await request.json()
    
    if (!section || !name || !slug) {
      return NextResponse.json({ error: "Section, name, and slug are required" }, { status: 400 })
    }
    
    // Get max sort order for section
    const existing = await query<any[]>("SELECT * FROM categories WHERE section = ?", [section])
    const maxOrder = existing.reduce((max, c) => Math.max(max, c.sort_order || 0), 0)
    
    const id = `cat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    
    await query(
      "INSERT INTO categories (id, section, name, slug, sort_order, active) VALUES (?, ?, ?, ?, ?, ?)",
      [id, section, name, slug, maxOrder + 1, 1]
    )
    
    return NextResponse.json({ id, success: true })
  } catch (error) {
    console.error("[v0] Create category error:", error)
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
