/**
 * SEO Image Metadata System
 * 
 * This is a SEPARATE layer for search engine indexing only.
 * It does NOT affect the normal user-facing image system.
 * 
 * Purpose:
 * - Search engine indexing
 * - Sitemaps
 * - Structured data (Schema.org)
 * - SEO pages
 * 
 * The normal image upload/storage system remains untouched.
 */

import { query } from "./db"

export interface SEOImageMetadata {
  id: string
  listing_id: string | null
  provider_id: string | null
  original_image_id: string
  phone_display_format: string | null  // e.g., "898-222-2222"
  phone_digits_format: string | null   // e.g., "8982222222"
  seo_filename: string
  seo_alt_text: string
  seo_caption: string | null
  seo_indexable_url: string
  created_at: string
  updated_at: string
}

/**
 * Format phone number for display (xxx-xxx-xxxx)
 */
export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`
  }
  return phone
}

/**
 * Format phone number as digits only
 */
export function formatPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1)
  }
  return digits
}

/**
 * Generate SEO-friendly filename from title
 */
export function generateSEOFilename(title: string, id: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 50)
  return `${slug}-${id}.jpg`
}

/**
 * Generate SEO alt text from listing data
 */
export function generateSEOAltText(
  title: string,
  category?: string,
  location?: string
): string {
  const parts = [title]
  if (category) parts.push(`in ${category}`)
  if (location) parts.push(`- ${location}`)
  return parts.join(" ").slice(0, 125)
}

/**
 * Generate SEO caption
 */
export function generateSEOCaption(
  title: string,
  description?: string,
  phone?: string
): string {
  let caption = title
  if (description) {
    caption += ` - ${description.slice(0, 100)}`
  }
  if (phone) {
    caption += ` Contact: ${formatPhoneDisplay(phone)}`
  }
  return caption.slice(0, 200)
}

/**
 * Generate indexable URL for SEO
 */
export function generateSEOIndexableUrl(
  baseUrl: string,
  listingId: string,
  imageId: string
): string {
  return `${baseUrl}/seo/images/${listingId}/${imageId}`
}

/**
 * Create SEO image metadata entry (does not affect user-facing images)
 */
export async function createSEOImageMetadata(data: {
  listingId?: string
  providerId?: string
  originalImageId: string
  title: string
  description?: string
  category?: string
  location?: string
  phone?: string
  imageUrl: string
}): Promise<SEOImageMetadata> {
  const id = `seo-img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const now = new Date().toISOString()

  const metadata: SEOImageMetadata = {
    id,
    listing_id: data.listingId || null,
    provider_id: data.providerId || null,
    original_image_id: data.originalImageId,
    phone_display_format: data.phone ? formatPhoneDisplay(data.phone) : null,
    phone_digits_format: data.phone ? formatPhoneDigits(data.phone) : null,
    seo_filename: generateSEOFilename(data.title, id),
    seo_alt_text: generateSEOAltText(data.title, data.category, data.location),
    seo_caption: generateSEOCaption(data.title, data.description, data.phone),
    seo_indexable_url: generateSEOIndexableUrl(
      process.env.NEXT_PUBLIC_BASE_URL || "https://postithere.com",
      data.listingId || data.providerId || "unknown",
      id
    ),
    created_at: now,
    updated_at: now,
  }

  await query(
    `INSERT INTO seo_image_metadata 
     (id, listing_id, provider_id, original_image_id, phone_display_format, phone_digits_format, 
      seo_filename, seo_alt_text, seo_caption, seo_indexable_url, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      metadata.id,
      metadata.listing_id,
      metadata.provider_id,
      metadata.original_image_id,
      metadata.phone_display_format,
      metadata.phone_digits_format,
      metadata.seo_filename,
      metadata.seo_alt_text,
      metadata.seo_caption,
      metadata.seo_indexable_url,
      metadata.created_at,
      metadata.updated_at,
    ]
  )

  return metadata
}

/**
 * Get SEO metadata for a listing (for sitemaps/structured data)
 */
export async function getSEOImageMetadataByListing(
  listingId: string
): Promise<SEOImageMetadata[]> {
  const results = await query<SEOImageMetadata[]>(
    `SELECT * FROM seo_image_metadata WHERE listing_id = ? ORDER BY created_at DESC`,
    [listingId]
  )
  return results || []
}

/**
 * Get SEO metadata for a provider (for sitemaps/structured data)
 */
export async function getSEOImageMetadataByProvider(
  providerId: string
): Promise<SEOImageMetadata[]> {
  const results = await query<SEOImageMetadata[]>(
    `SELECT * FROM seo_image_metadata WHERE provider_id = ? ORDER BY created_at DESC`,
    [providerId]
  )
  return results || []
}

/**
 * Get all SEO image metadata for sitemap generation
 */
export async function getAllSEOImageMetadata(
  limit = 1000,
  offset = 0
): Promise<SEOImageMetadata[]> {
  const results = await query<SEOImageMetadata[]>(
    `SELECT * FROM seo_image_metadata ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    [limit, offset]
  )
  return results || []
}

/**
 * Update SEO image metadata
 */
export async function updateSEOImageMetadata(
  id: string,
  updates: Partial<Omit<SEOImageMetadata, "id" | "created_at">>
): Promise<void> {
  const fields: string[] = []
  const values: any[] = []

  if (updates.phone_display_format !== undefined) {
    fields.push("phone_display_format = ?")
    values.push(updates.phone_display_format)
  }
  if (updates.phone_digits_format !== undefined) {
    fields.push("phone_digits_format = ?")
    values.push(updates.phone_digits_format)
  }
  if (updates.seo_filename !== undefined) {
    fields.push("seo_filename = ?")
    values.push(updates.seo_filename)
  }
  if (updates.seo_alt_text !== undefined) {
    fields.push("seo_alt_text = ?")
    values.push(updates.seo_alt_text)
  }
  if (updates.seo_caption !== undefined) {
    fields.push("seo_caption = ?")
    values.push(updates.seo_caption)
  }
  if (updates.seo_indexable_url !== undefined) {
    fields.push("seo_indexable_url = ?")
    values.push(updates.seo_indexable_url)
  }

  if (fields.length > 0) {
    fields.push("updated_at = ?")
    values.push(new Date().toISOString())
    values.push(id)

    await query(
      `UPDATE seo_image_metadata SET ${fields.join(", ")} WHERE id = ?`,
      values
    )
  }
}

/**
 * Delete SEO image metadata (does not affect original image)
 */
export async function deleteSEOImageMetadata(id: string): Promise<void> {
  await query(`DELETE FROM seo_image_metadata WHERE id = ?`, [id])
}

/**
 * Delete all SEO metadata for a listing
 */
export async function deleteSEOImageMetadataByListing(
  listingId: string
): Promise<void> {
  await query(`DELETE FROM seo_image_metadata WHERE listing_id = ?`, [listingId])
}

/**
 * Generate structured data (Schema.org) for SEO images
 */
export function generateImageSchemaOrg(
  metadata: SEOImageMetadata,
  listingTitle: string
): object {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: metadata.seo_filename,
    description: metadata.seo_alt_text,
    caption: metadata.seo_caption,
    contentUrl: metadata.seo_indexable_url,
    thumbnail: metadata.seo_indexable_url,
    associatedArticle: {
      "@type": "Product",
      name: listingTitle,
    },
  }
}

/**
 * Generate image sitemap entry
 */
export function generateImageSitemapEntry(
  metadata: SEOImageMetadata,
  pageUrl: string
): string {
  return `
    <url>
      <loc>${pageUrl}</loc>
      <image:image>
        <image:loc>${metadata.seo_indexable_url}</image:loc>
        <image:caption>${escapeXml(metadata.seo_caption || "")}</image:caption>
        <image:title>${escapeXml(metadata.seo_alt_text)}</image:title>
      </image:image>
    </url>
  `.trim()
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}
