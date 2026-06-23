"use client"

import { use, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, DollarSign, Mail, Phone, Calendar, Eye, MousePointerClick, Flag, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { trackAdView, trackAdClick } from "@/lib/spam-detection"
import type { Ad, Review } from "@/lib/types"

export default function AdDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { user } = useAuth()
  const [ad, setAd] = useState<Ad | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [reportReason, setReportReason] = useState("")
  const [rating, setRating] = useState(5)
  const [reviewComment, setReviewComment] = useState("")

  useEffect(() => {
    fetch(`/api/ads/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setAd(data)
        trackAdView(id)
      })
      .catch((error) => console.error("[v0] Failed to fetch ad:", error))

    fetch(`/api/reviews?adId=${id}`)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((error) => console.error("[v0] Failed to fetch reviews:", error))
  }, [id])

  const handleContactClick = () => {
    if (ad) {
      trackAdClick(ad.id)
    }
  }

  const handleReport = () => {
    if (!reportReason.trim()) {
      alert("Please provide a reason for reporting")
      return
    }

    console.log("[v0] Reporting ad:", ad?.id, "Reason:", reportReason)
    alert("Thank you for your report. Our team will review this ad.")
    setShowReportDialog(false)
    setReportReason("")
  }

  const handleSubmitReview = async () => {
    if (!user) {
      alert("Please log in to leave a review")
      return
    }

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adId: id,
          userId: user.id,
          rating,
          comment: reviewComment,
        }),
      })

      if (response.ok) {
        alert("Review submitted successfully!")
        setShowReviewDialog(false)
        setReviewComment("")
        setRating(5)
        // Refresh reviews
        const reviewsRes = await fetch(`/api/reviews?adId=${id}`)
        const reviewsData = await reviewsRes.json()
        setReviews(reviewsData)
      } else {
        const error = await response.json()
        alert(error.error || "Failed to submit review")
      }
    } catch (error) {
      console.error("[v0] Failed to submit review:", error)
      alert("Failed to submit review")
    }
  }

  if (!ad) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Loading...</h1>
      </div>
    )
  }

  const averageRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/">← Back to Listings</Link>
        </Button>

        <Card className="border-primary">
          <CardHeader className="border-b border-primary/20">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src={ad.userAvatar || "/placeholder.svg"} alt={ad.userName} />
                  <AvatarFallback>{ad.userName[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-foreground mb-1">{ad.title}</h1>
                  <p className="text-muted-foreground">Posted by {ad.userName}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(ad.datePosted).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{ad.views} views</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MousePointerClick className="h-4 w-4" />
                      <span>{ad.clicks} clicks</span>
                    </div>
                  </div>
                  {reviews.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${star <= averageRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {averageRating.toFixed(1)} ({reviews.length} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {ad.adType === "sponsored" && (
                  <Badge className="bg-primary/10 text-primary border-primary">Sponsored</Badge>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowReportDialog(true)}
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  <Flag className="h-4 w-4 mr-1" />
                  Report
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            {ad.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {ad.images.map((image, index) => (
                  <div key={index} className="relative h-64 rounded-lg overflow-hidden border border-primary/20">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${ad.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-2">Description</h2>
                <div
                  className="prose prose-sm max-w-none text-foreground"
                  dangerouslySetInnerHTML={{ __html: ad.description }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-primary/20">
                <div>
                  <h3 className="font-semibold mb-2">Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{ad.location}</span>
                    </div>
                    {ad.price && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="font-semibold">
                          ${ad.price.toLocaleString()} ({ad.priceInBtc?.toFixed(4)} BTC)
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="font-medium">Category:</span>{" "}
                      <span className="capitalize">{ad.category.replace("-", " ")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <a
                        href={`mailto:${ad.contactEmail}`}
                        className="text-primary hover:underline"
                        onClick={handleContactClick}
                      >
                        {ad.contactEmail}
                      </a>
                    </div>
                    {ad.contactPhone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <a
                          href={`tel:${ad.contactPhone}`}
                          className="text-primary hover:underline"
                          onClick={handleContactClick}
                        >
                          {ad.contactPhone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {user && user.id !== ad.userId && (
                <div className="pt-4 flex gap-2">
                  <Button
                    onClick={handleContactClick}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Contact Seller
                  </Button>
                  <Button
                    onClick={() => setShowReviewDialog(true)}
                    variant="outline"
                    className="border-primary bg-transparent"
                  >
                    <Star className="h-4 w-4 mr-1" />
                    Leave Review
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {reviews.length > 0 && (
          <Card className="border-primary mt-6">
            <CardHeader>
              <h2 className="text-xl font-bold">Reviews ({reviews.length})</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-primary/20 pb-4 last:border-0">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10 border border-primary">
                      <AvatarImage src={review.userAvatar || "/placeholder.svg"} alt={review.userName} />
                      <AvatarFallback>{review.userName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{review.userName}</span>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                      {review.comment && <p className="text-sm">{review.comment}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Report Ad</DialogTitle>
              <DialogDescription>
                Please provide a reason for reporting this ad. Our team will review it promptly.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="report-reason">Reason for Report</Label>
                <Textarea
                  id="report-reason"
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  placeholder="e.g., Spam, inappropriate content, misleading information..."
                  rows={4}
                  className="border-primary"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowReportDialog(false)} className="border-primary">
                Cancel
              </Button>
              <Button onClick={handleReport} className="bg-red-600 hover:bg-red-700 text-white">
                Submit Report
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Leave a Review</DialogTitle>
              <DialogDescription>Share your experience with this listing</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setRating(star)}>
                      <Star
                        className={`h-8 w-8 cursor-pointer ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="review-comment">Comment (Optional)</Label>
                <Textarea
                  id="review-comment"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your thoughts about this listing..."
                  rows={4}
                  className="border-primary"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowReviewDialog(false)} className="border-primary">
                Cancel
              </Button>
              <Button onClick={handleSubmitReview} className="bg-primary hover:bg-primary/90">
                Submit Review
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
