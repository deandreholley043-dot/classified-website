"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Check, X, Eye, FileText, Tag, SettingsIcon, BarChart3, Activity } from "lucide-react"

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [ads, setAds] = useState<any[]>([])
  const [promoCodes, setPromoCodes] = useState<any[]>([])
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [statCounterData, setStatCounterData] = useState<any>(null)
  const [autoApproveEnabled, setAutoApproveEnabled] = useState(false)
  const [selectedAd, setSelectedAd] = useState<any>(null)
  const [rejectionReason, setRejectionReason] = useState("")
  const [showRejectDialog, setShowRejectDialog] = useState(false)
  const [showStatsDialog, setShowStatsDialog] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/")
      return
    }
    fetchDashboardData()
    fetchAds()
    fetchPromoCodes()
    fetchSettings()
    fetchStatCounterData()
  }, [user, router])

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/admin/dashboard")
      if (res.ok) {
        const data = await res.json()
        setDashboardData(data)
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    }
  }

  const fetchAds = async () => {
    try {
      const res = await fetch("/api/admin/ads")
      if (res.ok) {
        const data = await res.json()
        setAds(data.ads || [])
      }
    } catch (error) {
      console.error("Failed to fetch ads:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPromoCodes = async () => {
    try {
      const res = await fetch("/api/promo-codes")
      if (res.ok) {
        const data = await res.json()
        setPromoCodes(data.promoCodes || [])
      }
    } catch (error) {
      console.error("Failed to fetch promo codes:", error)
    }
  }

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings")
      if (res.ok) {
        const data = await res.json()
        setAutoApproveEnabled(data.settings?.auto_approve_enabled || false)
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error)
    }
  }

  const fetchStatCounterData = async () => {
    try {
      const res = await fetch("/api/admin/stat-counter")
      if (res.ok) {
        const data = await res.json()
        setStatCounterData(data)
      }
    } catch (error) {
      console.error("Failed to fetch StatCounter data:", error)
    }
  }

  const handleApprove = async (adId: string) => {
    try {
      const res = await fetch(`/api/admin/ads/${adId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approval_status: "approved" }),
      })
      if (res.ok) {
        fetchAds()
        fetchDashboardData()
      }
    } catch (error) {
      console.error("Failed to approve ad:", error)
    }
  }

  const handleReject = async () => {
    if (!selectedAd) return
    try {
      const res = await fetch(`/api/admin/ads/${selectedAd.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          approval_status: "rejected",
          rejection_reason: rejectionReason,
        }),
      })
      if (res.ok) {
        fetchAds()
        fetchDashboardData()
        setShowRejectDialog(false)
        setSelectedAd(null)
        setRejectionReason("")
      }
    } catch (error) {
      console.error("Failed to reject ad:", error)
    }
  }

  const handleDelete = async (adId: string) => {
    if (confirm("Are you sure you want to delete this ad?")) {
      try {
        const res = await fetch(`/api/admin/ads/${adId}`, {
          method: "DELETE",
        })
        if (res.ok) {
          fetchAds()
          fetchDashboardData()
        }
      } catch (error) {
        console.error("Failed to delete ad:", error)
      }
    }
  }

  const handleAutoApproveToggle = async (enabled: boolean) => {
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auto_approve_enabled: enabled }),
      })
      if (res.ok) {
        setAutoApproveEnabled(enabled)
      }
    } catch (error) {
      console.error("Failed to update settings:", error)
    }
  }

  const handleCreatePromoCode = async () => {
    const code = prompt("Enter promo code:")
    const discount = prompt("Enter discount percentage (0-100):")
    if (code && discount) {
      try {
        const res = await fetch("/api/promo-codes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code: code.toUpperCase(),
            discount_percentage: Number.parseInt(discount),
            usage_limit: 100,
          }),
        })
        if (res.ok) {
          fetchPromoCodes()
        }
      } catch (error) {
        console.error("Failed to create promo code:", error)
      }
    }
  }

  const handleTogglePromoCode = async (id: string) => {
    const promo = promoCodes.find((p) => p.id === id)
    if (!promo) return
    try {
      const res = await fetch(`/api/promo-codes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !promo.active }),
      })
      if (res.ok) {
        fetchPromoCodes()
      }
    } catch (error) {
      console.error("Failed to toggle promo code:", error)
    }
  }

  const handleViewStats = (ad: any) => {
    setSelectedAd(ad)
    setShowStatsDialog(true)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  const pendingAds = ads.filter((ad) => ad.approval_status === "pending")
  const approvedAds = ads.filter((ad) => ad.approval_status === "approved")
  const rejectedAds = ads.filter((ad) => ad.approval_status === "rejected")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Control Panel</h1>
          <p className="text-muted-foreground">Manage ads, users, and platform settings</p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="/admin/stats">Stats & Intelligence</a>
            </Button>
            <Button asChild className="bg-green-600 text-white hover:bg-green-700">
              <a href="/admin/money-maker-tracker">Money Maker Tracker</a>
            </Button>
            <Button variant="outline" asChild className="border-primary bg-transparent">
              <a href="/admin/users">Manage Users</a>
            </Button>
            <Button variant="outline" asChild className="border-primary bg-transparent">
              <a href="/admin/categories">Manage Categories</a>
            </Button>
            <Button variant="outline" asChild className="border-primary bg-transparent">
              <a href="/admin/reports">View Reports</a>
            </Button>
            <Button variant="outline" asChild className="border-primary bg-transparent">
              <a href="/admin/audit-logs">Audit Logs</a>
            </Button>
            <Button variant="outline" asChild className="border-primary bg-transparent">
              <a href="/admin/blocked-ips">Blocked IPs</a>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="border border-primary">
            <TabsTrigger value="pending">
              <FileText className="mr-2 h-4 w-4" />
              Pending ({pendingAds.length})
            </TabsTrigger>
            <TabsTrigger value="approved">
              <Check className="mr-2 h-4 w-4" />
              Approved ({approvedAds.length})
            </TabsTrigger>
            <TabsTrigger value="rejected">
              <X className="mr-2 h-4 w-4" />
              Rejected ({rejectedAds.length})
            </TabsTrigger>
            <TabsTrigger value="promo">
              <Tag className="mr-2 h-4 w-4" />
              Promo Codes
            </TabsTrigger>
            <TabsTrigger value="statcounter">
              <Activity className="mr-2 h-4 w-4" />
              Visitor Analytics
            </TabsTrigger>
            <TabsTrigger value="settings">
              <SettingsIcon className="mr-2 h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Pending Ads Review</CardTitle>
                <CardDescription>Review and approve or reject submitted ads</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingAds.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No pending ads to review</p>
                ) : (
                  <div className="space-y-4">
                    {pendingAds.map((ad) => (
                      <Card key={ad.id} className="border-primary/50">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold">{ad.title}</h3>
                                {ad.ad_type === "sponsored" && (
                                  <Badge className="bg-primary/10 text-primary border-primary">Sponsored</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {ad.category} • {ad.location_state}
                              </p>
                              <div
                                className="text-sm prose prose-sm max-w-none line-clamp-3"
                                dangerouslySetInnerHTML={{ __html: ad.description }}
                              />
                              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                                <span>Posted: {new Date(ad.created_at).toLocaleDateString()}</span>
                                {ad.price_usd && <span>Price: ${ad.price_usd.toLocaleString()}</span>}
                              </div>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button
                                size="sm"
                                onClick={() => handleApprove(ad.id)}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                <Check className="mr-1 h-4 w-4" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedAd(ad)
                                  setShowRejectDialog(true)
                                }}
                                className="border-red-600 text-red-600 hover:bg-red-50"
                              >
                                <X className="mr-1 h-4 w-4" />
                                Reject
                              </Button>
                              <Button size="sm" variant="outline" asChild className="border-primary bg-transparent">
                                <a href={`/ad/${ad.id}`} target="_blank" rel="noreferrer">
                                  <Eye className="mr-1 h-4 w-4" />
                                  View
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approved">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Approved Ads</CardTitle>
                <CardDescription>All approved and live ads with statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {approvedAds.map((ad) => (
                      <TableRow key={ad.id}>
                        <TableCell className="font-medium">{ad.title}</TableCell>
                        <TableCell className="capitalize">{ad.category.replace("-", " ")}</TableCell>
                        <TableCell>{ad.views || 0}</TableCell>
                        <TableCell className="capitalize">{ad.status}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewStats(ad)}
                              className="border-primary bg-transparent"
                            >
                              <BarChart3 className="h-4 w-4 mr-1" />
                              Stats
                            </Button>
                            <Button size="sm" variant="outline" asChild className="border-primary bg-transparent">
                              <a href={`/ad/${ad.id}`} target="_blank" rel="noreferrer">
                                View
                              </a>
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(ad.id)}
                              className="border-destructive text-destructive hover:bg-destructive/10"
                            >
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rejected">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Rejected Ads</CardTitle>
                <CardDescription>Ads that were rejected during review</CardDescription>
              </CardHeader>
              <CardContent>
                {rejectedAds.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No rejected ads</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rejectedAds.map((ad) => (
                        <TableRow key={ad.id}>
                          <TableCell className="font-medium">{ad.title}</TableCell>
                          <TableCell>{ad.user_name}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {ad.rejection_reason || "N/A"}
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(ad.id)}
                              className="border-destructive text-destructive hover:bg-destructive/10"
                            >
                              Delete
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="promo">
            <Card className="border-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Promo Codes</CardTitle>
                    <CardDescription>Manage discount codes for sponsored ads</CardDescription>
                  </div>
                  <Button
                    onClick={handleCreatePromoCode}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Create Promo Code
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Discount</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {promoCodes.map((promo) => (
                      <TableRow key={promo.id}>
                        <TableCell className="font-mono font-semibold">{promo.code}</TableCell>
                        <TableCell>{promo.discount_percentage}%</TableCell>
                        <TableCell>
                          {promo.usage_count} / {promo.usage_limit}
                        </TableCell>
                        <TableCell>
                          {promo.active ? (
                            <Badge className="bg-green-100 text-green-800 border-green-300">Active</Badge>
                          ) : (
                            <Badge variant="secondary">Inactive</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleTogglePromoCode(promo.id)}
                            className="border-primary"
                          >
                            {promo.active ? "Deactivate" : "Activate"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statcounter">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Visitor Analytics (StatCounter)</CardTitle>
                <CardDescription>Track visitor behavior, page views, and geographic distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {statCounterData ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="border-primary/50">
                        <CardContent className="p-6 text-center">
                          <p className="text-4xl font-bold text-primary">
                            {statCounterData.totalVisitors.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">Total Unique Visitors (7 days)</p>
                        </CardContent>
                      </Card>
                      <Card className="border-primary/50">
                        <CardContent className="p-6 text-center">
                          <p className="text-4xl font-bold text-primary">
                            {statCounterData.totalPageViews.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">Total Page Views (7 days)</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Card className="border-primary/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Visitors by City</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>City</TableHead>
                              <TableHead>Region</TableHead>
                              <TableHead>Country</TableHead>
                              <TableHead className="text-right">Visitors</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {statCounterData.visitorsByCity.map((city: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{city.city}</TableCell>
                                <TableCell>{city.region}</TableCell>
                                <TableCell>{city.country}</TableCell>
                                <TableCell className="text-right">{city.count}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>

                    <Card className="border-primary/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Visitors by Country</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {statCounterData.visitorsByCountry.map((country: any, index: number) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                              <span className="font-medium">{country.country}</span>
                              <Badge className="bg-primary/10 text-primary border-primary">
                                {country.count} visitors
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-primary/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Top Pages</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Page URL</TableHead>
                              <TableHead>Title</TableHead>
                              <TableHead className="text-right">Views</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {statCounterData.topPages.map((page: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="font-mono text-sm">{page.page_url}</TableCell>
                                <TableCell>{page.page_title || "N/A"}</TableCell>
                                <TableCell className="text-right">{page.views}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>

                    {statCounterData.topReferrers.length > 0 && (
                      <Card className="border-primary/50">
                        <CardHeader>
                          <CardTitle className="text-lg">Top Referrers</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {statCounterData.topReferrers.map((referrer: any, index: number) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                              >
                                <span className="text-sm truncate flex-1">{referrer.referrer}</span>
                                <Badge variant="secondary">{referrer.count} visits</Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </>
                ) : (
                  <p className="text-center py-8 text-muted-foreground">Loading analytics data...</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>Configure platform behavior and features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-primary/20 rounded-lg">
                  <div className="space-y-1">
                    <Label htmlFor="auto-approve" className="text-base font-semibold">
                      Auto-Approve Ads
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      When enabled, new ads will be automatically approved and go live immediately
                    </p>
                  </div>
                  <Switch id="auto-approve" checked={autoApproveEnabled} onCheckedChange={handleAutoApproveToggle} />
                </div>

                {dashboardData && (
                  <div className="p-4 border border-primary/20 rounded-lg">
                    <h3 className="font-semibold mb-4">Platform Statistics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-secondary rounded-lg">
                        <p className="text-3xl font-bold text-primary">{dashboardData.totalAds}</p>
                        <p className="text-sm text-muted-foreground">Total Ads</p>
                      </div>
                      <div className="text-center p-4 bg-secondary rounded-lg">
                        <p className="text-3xl font-bold text-primary">{dashboardData.pendingAds}</p>
                        <p className="text-sm text-muted-foreground">Pending Review</p>
                      </div>
                      <div className="text-center p-4 bg-secondary rounded-lg">
                        <p className="text-3xl font-bold text-primary">{dashboardData.totalUsers}</p>
                        <p className="text-sm text-muted-foreground">Total Users</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Ad</DialogTitle>
              <DialogDescription>Please provide a reason for rejecting this ad</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="reason">Rejection Reason</Label>
                <Textarea
                  id="reason"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Enter reason for rejection..."
                  rows={4}
                  className="border-primary"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowRejectDialog(false)} className="border-primary">
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                disabled={!rejectionReason.trim()}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Reject Ad
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={showStatsDialog} onOpenChange={setShowStatsDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ad Statistics</DialogTitle>
              <DialogDescription>Detailed performance metrics for this ad</DialogDescription>
            </DialogHeader>
            {selectedAd && (
              <div className="space-y-6 py-4">
                <div>
                  <h3 className="font-semibold mb-2">{selectedAd.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Posted by {selectedAd.user_name} on {new Date(selectedAd.created_at).toLocaleDateString()}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-secondary rounded-lg border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary">{selectedAd.views}</p>
                    <p className="text-xs text-muted-foreground">Total Views</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary">{selectedAd.clicks}</p>
                    <p className="text-xs text-muted-foreground">Total Clicks</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary">
                      {selectedAd.views > 0 ? ((selectedAd.clicks / selectedAd.views) * 100).toFixed(1) : 0}%
                    </p>
                    <p className="text-xs text-muted-foreground">Click Rate</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary capitalize">{selectedAd.location_state}</p>
                    <p className="text-xs text-muted-foreground">Location</p>
                  </div>
                </div>

                <div className="p-4 bg-secondary rounded-lg border border-primary/20">
                  <h4 className="font-semibold mb-2">Ad Details</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="capitalize">{selectedAd.category.replace("-", " ")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="capitalize">{selectedAd.ad_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="capitalize">{selectedAd.status}</span>
                    </div>
                    {selectedAd.price_usd && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price:</span>
                        <span>${selectedAd.price_usd.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => setShowStatsDialog(false)} className="bg-primary text-primary-foreground">
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
