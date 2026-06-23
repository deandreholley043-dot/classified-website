import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const updates = await request.json()
    
    // Build update query dynamically
    const fields: string[] = []
    const values: any[] = []
    
    if (updates.name !== undefined) {
      fields.push("name = ?")
      values.push(updates.name)
    }
    if (updates.slug !== undefined) {
      fields.push("slug = ?")
      values.push(updates.slug)
    }
    if (updates.section !== undefined) {
      fields.push("section = ?")
      values.push(updates.section)
    }
    if (updates.sortOrder !== undefined) {
      fields.push("sort_order = ?")
      values.push(updates.sortOrder)
    }
    if (updates.active !== undefined) {
      fields.push("active = ?")
      values.push(updates.active ? 1 : 0)
    }
    
    if (fields.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }
    
    values.push(id)
    await query(`UPDATE categories SET ${fields.join(", ")} WHERE id = ?`, values)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update category error:", error)
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await query("DELETE FROM categories WHERE id = ?", [id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete category error:", error)
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 })
  }
}
