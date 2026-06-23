/**
 * Admin API for SEO Image Metadata
 * 
 * This API is for internal/admin use only.
 * It does NOT affect the normal user-facing image system.
 */

import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { query } from "@/lib/db"
import {
  createSEOImageMetadata,
  getAllSEOImageMetadata,
  updateSEOImageMetadata,
  deleteSEOImageMetadata,
  getSEOImageMetadataByListing,
} from "@/lib/seo-image-metadata"

// Check if user is admin
async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get("user")
  if (!userCookie) return false
  
  try {
    const user = JSON.parse(userCookie.value)
    return user.role === "admin"
  } catch {
    return false
  }
}

// GET - List SEO image metadata
export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const listingId = searchParams.get("listingId")
    const limit = parseInt(searchParams.get("limit") || "100")
    const offset = parseInt(searchParams.get("offset") || "0")

    let results
    if (listingId) {
      results = await getSEOImageMetadataByListing(listingId)
    } else {
      results = await getAllSEOImageMetadata(limit, offset)
    }

    return NextResponse.json({ data: results, count: results.length })
  } catch (error) {
    console.error("Error fetching SEO metadata:", error)
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
  }
}

// POST - Create SEO image metadata
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const {
      listingId,
      providerId,
      originalImageId,
      title,
      description,
      category,
      location,
      phone,
      imageUrl,
    } = body

    if (!originalImageId || !title) {
      return NextResponse.json(
        { error: "originalImageId and title are required" },
        { status: 400 }
      )
    }

    const metadata = await createSEOImageMetadata({
      listingId,
      providerId,
      originalImageId,
      title,
      description,
      category,
      location,
      phone,
      imageUrl,
    })

    return NextResponse.json({ data: metadata }, { status: 201 })
  } catch (error) {
    console.error("Error creating SEO metadata:", error)
    return NextResponse.json({ error: "Failed to create metadata" }, { status: 500 })
  }
}

// PATCH - Update SEO image metadata
export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 })
    }

    await updateSEOImageMetadata(id, updates)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating SEO metadata:", error)
    return NextResponse.json({ error: "Failed to update metadata" }, { status: 500 })
  }
}

// DELETE - Delete SEO image metadata
export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 })
    }

    await deleteSEOImageMetadata(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting SEO metadata:", error)
    return NextResponse.json({ error: "Failed to delete metadata" }, { status: 500 })
  }
}
