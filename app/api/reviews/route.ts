import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const adId = searchParams.get("adId")
    const userId = searchParams.get("userId")

    if (adId) {
      const reviews = await query<any[]>(
        `SELECT 
          r.*,
          u.name as user_name,
          u.avatar as user_avatar
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        WHERE r.ad_id = ?
        ORDER BY r.created_at DESC`,
        [adId],
      )

      const transformedReviews = reviews.map((review) => ({
        id: review.id,
        adId: review.ad_id,
        userId: review.user_id,
        userName: review.user_name,
        userAvatar: review.user_avatar,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.created_at,
        updatedAt: review.updated_at,
      }))

      return NextResponse.json(transformedReviews)
    } else if (userId) {
      const reviews = await query<any[]>(
        `SELECT 
          r.*,
          u.name as reviewer_name,
          u.avatar as reviewer_avatar,
          a.title as ad_title,
          a.id as ad_id
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        JOIN ads a ON r.ad_id = a.id
        WHERE a.user_id = ?
        ORDER BY r.created_at DESC`,
        [userId],
      )

      const transformedReviews = reviews.map((review) => ({
        id: review.id,
        adId: review.ad_id,
        adTitle: review.ad_title,
        userId: review.user_id,
        reviewerName: review.reviewer_name,
        reviewerAvatar: review.reviewer_avatar,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.created_at,
      }))

      return NextResponse.json(transformedReviews)
    } else {
      return NextResponse.json({ error: "Ad ID or User ID is required" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Get reviews error:", error)
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const review = await request.json()
    const { randomUUID } = await import("crypto")
    const reviewId = randomUUID()

    const existing = await query<any[]>("SELECT id FROM reviews WHERE user_id = ? AND ad_id = ?", [
      review.userId,
      review.adId,
    ])

    if (existing.length > 0) {
      return NextResponse.json({ error: "You have already reviewed this ad" }, { status: 400 })
    }

    await query(
      `INSERT INTO reviews (id, ad_id, user_id, rating, comment)
       VALUES (?, ?, ?, ?, ?)`,
      [reviewId, review.adId, review.userId, review.rating, review.comment || null],
    )

    return NextResponse.json({ id: reviewId })
  } catch (error) {
    console.error("[v0] Create review error:", error)
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 })
  }
}
