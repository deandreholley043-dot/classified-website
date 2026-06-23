/**
 * SEO Image Serving Endpoint
 * 
 * Serves images with SEO-friendly URLs for search engine indexing.
 * This is a REDIRECT layer only - it does NOT affect the actual image storage.
 * 
 * URL format: /seo/images/[listingId]/[imageId]
 */

import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ listingId: string; imageId: string }> }
) {
  try {
    const { listingId, imageId } = await params

    // Look up the SEO metadata to get the original image URL
    const results = await query<any[]>(
      `SELECT * FROM seo_image_metadata WHERE id = ? OR (listing_id = ? AND original_image_id = ?)`,
      [imageId, listingId, imageId]
    )

    if (!results || results.length === 0) {
      // If no SEO metadata, try to get the listing's images directly
      const listing = await query<any[]>(
        `SELECT images FROM ads WHERE id = ?`,
        [listingId]
      )

      if (listing && listing.length > 0 && listing[0].images) {
        const images = typeof listing[0].images === "string" 
          ? JSON.parse(listing[0].images) 
          : listing[0].images
        
        if (images && images.length > 0) {
          // Redirect to the first image
          return NextResponse.redirect(images[0], { status: 301 })
        }
      }

      return NextResponse.json({ error: "Image not found" }, { status: 404 })
    }

    const seoMetadata = results[0]

    // Get the original image URL from the listing
    const listing = await query<any[]>(
      `SELECT images FROM ads WHERE id = ?`,
      [seoMetadata.listing_id || listingId]
    )

    if (listing && listing.length > 0 && listing[0].images) {
      const images = typeof listing[0].images === "string"
        ? JSON.parse(listing[0].images)
        : listing[0].images

      // Find the matching image or use first one
      const imageUrl = images.find((img: string) => 
        img.includes(seoMetadata.original_image_id)
      ) || images[0]

      if (imageUrl) {
        // Return 301 redirect with SEO headers
        const response = NextResponse.redirect(imageUrl, { status: 301 })
        response.headers.set("X-Robots-Tag", "index, follow")
        response.headers.set("Cache-Control", "public, max-age=31536000, immutable")
        return response
      }
    }

    return NextResponse.json({ error: "Image not found" }, { status: 404 })
  } catch (error) {
    console.error("Error serving SEO image:", error)
    return NextResponse.json({ error: "Failed to serve image" }, { status: 500 })
  }
}
