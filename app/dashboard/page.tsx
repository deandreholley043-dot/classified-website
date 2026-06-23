"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, MousePointerClick, Edit, Trash2, Plus, Power, PowerOff, Wallet, Bitcoin } from "lucide-react"
import Link from "next/link"
import type { Ad } from "@/lib/types"
import { CalendarClock } from "@/components/calendar-clock"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [userAds, setUserAds] = useState<Ad[]>([])
  const [loading, setLoading] = useState(true)
  const [userReviews, setUserReviews] = useState<any[]>([])

  const cryptoPrices = {
    btc: 65000,
    eth: 3500,
    usdc: 1,
    usdt: 1,
  }

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    Promise.all([
      fetch(`/api/ads?userId=${user.id}`).then((res) => res.json()),
      fetch(`/api/reviews?userId=${user.id}`).then((res) => res.json()),
    ])
      .then(([adsData, reviewsData]) => {
        setUserAds(adsData)
        setUserReviews(reviewsData)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Failed to fetch data:", error)
        setLoading(false)
      })
  }, [user, router])

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Loading your ads...</p>
      </div>
    )
  }

  const pendingAds = userAds.filter((ad) => ad.status === "pending")
  const activeAds = userAds.filter((ad) => ad.status === "active")
  const deactivatedAds = userAds.filter((ad) => ad.status === "deactivated")
  const expiredAds = userAds.filter((ad) => ad.status === "expired")
  const rejectedAds = userAds.filter((ad) => ad.status === "rejected")

  const totalBalanceUsd =
    user.btcBalance * cryptoPrices.btc +
    user.ethBalance * cryptoPrices.eth +
    user.usdcBalance * cryptoPrices.usdc +
    user.usdtBalance * cryptoPrices.usdt

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
            <p className="text-muted-foreground">Manage your classified ads</p>
          </div>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/post-ad">
              <Plus className="mr-2 h-4 w-4" />
              Post New Ad
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <Card className="border-primary bg-gradient-to-br from-primary/5 to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-primary" />
                  Account Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="lg:col-span-1 p-4 bg-background rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground mb-1">Total (USD)</p>
                    <p className="text-2xl font-bold text-foreground">${totalBalanceUsd.toFixed(2)}</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Bitcoin className="h-4 w-4 text-orange-500" />
                      <p className="text-sm text-muted-foreground">Bitcoin</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">{user.btcBalance.toFixed(6)}</p>
                    <p className="text-xs text-muted-foreground">${(user.btcBalance * cryptoPrices.btc).toFixed(2)}</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-4 w-4 rounded-full bg-purple-500" />
                      <p className="text-sm text-muted-foreground">Ethereum</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">{user.ethBalance.toFixed(6)}</p>
                    <p className="text-xs text-muted-foreground">${(user.ethBalance * cryptoPrices.eth).toFixed(2)}</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-4 w-4 rounded-full bg-blue-500" />
                      <p className="text-sm text-muted-foreground">USDC</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">{user.usdcBalance.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">${user.usdcBalance.toFixed(2)}</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-4 w-4 rounded-full bg-green-500" />
                      <p className="text-sm text-muted-foreground">Tether</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">{user.usdtBalance.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">${user.usdtBalance.toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Button asChild variant="outline" className="border-primary bg-transparent">
                    <Link href="/wallet">
                      <Wallet className="mr-2 h-4 w-4" />
                      Manage Wallet
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <CalendarClock />
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="border border-primary">
            <TabsTrigger value="all">All Ads ({userAds.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeAds.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingAds.length})</TabsTrigger>
            <TabsTrigger value="deactivated">Deactivated ({deactivatedAds.length})</TabsTrigger>
            <TabsTrigger value="expired">Expired ({expiredAds.length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedAds.length})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({userReviews.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {userAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground mb-4">You haven't posted any ads yet.</p>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/post-ad">Post Your First Ad</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              userAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            {activeAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No active ads</CardContent>
              </Card>
            ) : (
              activeAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            {pendingAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No pending ads</CardContent>
              </Card>
            ) : (
              pendingAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="deactivated" className="space-y-4">
            {deactivatedAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No deactivated ads</CardContent>
              </Card>
            ) : (
              deactivatedAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="expired" className="space-y-4">
            {expiredAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No expired ads</CardContent>
              </Card>
            ) : (
              expiredAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-4">
            {rejectedAds.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No rejected ads</CardContent>
              </Card>
            ) : (
              rejectedAds.map((ad) => <AdCard key={ad.id} ad={ad} onUpdate={() => window.location.reload()} />)
            )}
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4">
            {userReviews.length === 0 ? (
              <Card className="border-primary">
                <CardContent className="py-12 text-center text-muted-foreground">No reviews yet</CardContent>
              </Card>
            ) : (
              userReviews.map((review) => (
                <Card key={review.id} className="border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{review.adTitle}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          By {review.reviewerName} • {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < review.rating ? "text-yellow-500" : "text-gray-300"}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">{review.comment}</p>
                    <Button variant="outline" size="sm" asChild className="mt-4 border-primary bg-transparent">
                      <Link href={`/ad/${review.adId}`}>View Ad</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function AdCard({ ad, onUpdate }: { ad: Ad; onUpdate: () => void }) {
  const handleToggleStatus = async () => {
    const newStatus = ad.status === "active" ? "deactivated" : "active"
    try {
      const response = await fetch(`/api/ads/${ad.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        onUpdate()
      }
    } catch (error) {
      console.error("[v0] Failed to toggle ad status:", error)
    }
  }

  const getStatusBadge = () => {
    switch (ad.status) {
      case "pending":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300">
            Pending Review
          </Badge>
        )
      case "active":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-300">
            Active
          </Badge>
        )
      case "deactivated":
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800 border-gray-300">
            Deactivated
          </Badge>
        )
      case "expired":
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-300">
            Expired
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-300">
            Rejected
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <Card className="border-primary">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <CardTitle className="text-lg">{ad.title}</CardTitle>
              {getStatusBadge()}
              {ad.adType === "sponsored" && (
                <Badge className="bg-primary/10 text-primary border-primary">Sponsored</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {ad.category.replace("-", " ")} • {ad.location}
            </p>
            {ad.expirationDate && ad.status === "active" && (
              <p className="text-xs text-muted-foreground mt-1">
                Expires: {new Date(ad.expirationDate).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{ad.views} views</span>
            </div>
            <div className="flex items-center gap-1">
              <MousePointerClick className="h-4 w-4" />
              <span>{ad.clicks} clicks</span>
            </div>
            <span>Posted {new Date(ad.datePosted).toLocaleDateString()}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild className="border-primary bg-transparent">
              <Link href={`/ad/${ad.id}`}>View</Link>
            </Button>
            {(ad.status === "active" || ad.status === "deactivated" || ad.status === "rejected") && (
              <Button variant="outline" size="sm" asChild className="border-primary bg-transparent">
                <Link href={`/dashboard/edit/${ad.id}`}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Link>
              </Button>
            )}
            {(ad.status === "active" || ad.status === "deactivated") && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleStatus}
                className="border-primary bg-transparent"
              >
                {ad.status === "active" ? (
                  <>
                    <PowerOff className="h-4 w-4 mr-1" />
                    Deactivate
                  </>
                ) : (
                  <>
                    <Power className="h-4 w-4 mr-1" />
                    Activate
                  </>
                )}
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {ad.status === "rejected" && ad.rejectionReason && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">
              <strong>Rejection Reason:</strong> {ad.rejectionReason}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
