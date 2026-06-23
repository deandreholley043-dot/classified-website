/**
 * SEO Image Sitemap API
 * 
 * Generates an image sitemap for search engine indexing.
 * This does NOT affect the normal user-facing image system.
 */

import { NextResponse } from "next/server"
import { getAllSEOImageMetadata, generateImageSitemapEntry } from "@/lib/seo-image-metadata"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://postithere.com"
    
    // Get all SEO image metadata
    const seoImages = await getAllSEOImageMetadata(5000)
    
    // Generate sitemap XML
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`

    for (const img of seoImages) {
      const pageUrl = img.listing_id 
        ? `${baseUrl}/ad/${img.listing_id}`
        : img.provider_id 
          ? `${baseUrl}/provider/${img.provider_id}`
          : `${baseUrl}`
      
      sitemap += generateImageSitemapEntry(img, pageUrl) + "\n"
    }

    sitemap += `</urlset>`

    return new NextResponse(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    })
  } catch (error) {
    console.error("Error generating image sitemap:", error)
    return NextResponse.json({ error: "Failed to generate sitemap" }, { status: 500 })
  }
}
