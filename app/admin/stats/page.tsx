"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart3,
  Users,
  Eye,
  DollarSign,
  Shield,
  MapPin,
  FileText,
  Bell,
  TrendingUp,
  Clock,
  AlertTriangle,
  Activity,
  Download,
  RefreshCw,
  ArrowLeft,
} from "lucide-react"

interface OverviewStats {
  liveVisitors: number
  todaySignups: number
  todayListings: number
  todayRevenue: number
  pendingApprovals: number
  flaggedContent: number
  unreadAlerts: number
  totalUsers: number
  totalListings: number
  topLocations: { location: string; count: number }[]
  topMoneyMakers: { userId: string; revenue: number }[]
  topPerformingAds: any[]
  recentActivity: any[]
  suspiciousAccounts: string[]
  alerts: any[]
}

export default function StatsIntelligencePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [dateRange, setDateRange] = useState("7")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [overviewStats, setOverviewStats] = useState<OverviewStats | null>(null)
  const [visitorStats, setVisitorStats] = useState<any>(null)
  const [revenueStats, setRevenueStats] = useState<any>(null)
  const [listingStats, setListingStats] = useState<any>(null)
  const [securityStats, setSecurityStats] = useState<any>(null)
  const [moderationStats, setModerationStats] = useState<any>(null)
  const [geoStats, setGeoStats] = useState<any>(null)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/")
      return
    }
    fetchStats()
  }, [user, router, dateRange])

  const fetchStats = async () => {
    setLoading(true)
    try {
      const sections = ["overview", "visitors", "revenue", "listings", "security", "moderation", "geo"]
      const results = await Promise.all(
        sections.map(section =>
          fetch(`/api/admin/stats?section=${section}&days=${dateRange}`).then(r => r.json())
        )
      )
      setOverviewStats(results[0])
      setVisitorStats(results[1])
      setRevenueStats(results[2])
      setListingStats(results[3])
      setSecurityStats(results[4])
      setModerationStats(results[5])
      setGeoStats(results[6])
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchStats()
    setRefreshing(false)
  }

  const handleExport = (type: string) => {
    // In production, this would generate actual exports
    alert(`Export ${type} report - Feature coming soon`)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin" />
            <span>Loading analytics...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Button variant="ghost" size="sm" onClick={() => router.push("/admin")}>
                <ArrowLeft className="h-4 w-4 mr-1" />
                Admin
              </Button>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Stats & Intelligence</h1>
            <p className="text-muted-foreground text-sm">Comprehensive analytics dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Today</SelectItem>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport("full")}>
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Live Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          <StatWidget
            label="Live Visitors"
            value={overviewStats?.liveVisitors || 0}
            icon={<Activity className="h-4 w-4 text-green-500" />}
            pulse
          />
          <StatWidget
            label="Signups Today"
            value={overviewStats?.todaySignups || 0}
            icon={<Users className="h-4 w-4 text-blue-500" />}
          />
          <StatWidget
            label="Listings Today"
            value={overviewStats?.todayListings || 0}
            icon={<FileText className="h-4 w-4 text-purple-500" />}
          />
          <StatWidget
            label="Revenue Today"
            value={`$${(overviewStats?.todayRevenue || 0).toFixed(0)}`}
            icon={<DollarSign className="h-4 w-4 text-green-500" />}
          />
          <StatWidget
            label="Pending"
            value={overviewStats?.pendingApprovals || 0}
            icon={<Clock className="h-4 w-4 text-amber-500" />}
            alert={overviewStats?.pendingApprovals && overviewStats.pendingApprovals > 5}
          />
          <StatWidget
            label="Flagged"
            value={overviewStats?.flaggedContent || 0}
            icon={<AlertTriangle className="h-4 w-4 text-red-500" />}
            alert={overviewStats?.flaggedContent && overviewStats.flaggedContent > 0}
          />
          <StatWidget
            label="Alerts"
            value={overviewStats?.unreadAlerts || 0}
            icon={<Bell className="h-4 w-4 text-orange-500" />}
            alert={overviewStats?.unreadAlerts && overviewStats.unreadAlerts > 0}
          />
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="flex-wrap h-auto gap-1">
            <TabsTrigger value="overview" className="gap-1">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="visitors" className="gap-1">
              <Eye className="h-4 w-4" />
              Visitors
            </TabsTrigger>
            <TabsTrigger value="revenue" className="gap-1">
              <DollarSign className="h-4 w-4" />
              Revenue
            </TabsTrigger>
            <TabsTrigger value="listings" className="gap-1">
              <FileText className="h-4 w-4" />
              Listings
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-1">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="moderation" className="gap-1">
              <Users className="h-4 w-4" />
              Moderation
            </TabsTrigger>
            <TabsTrigger value="geo" className="gap-1">
              <MapPin className="h-4 w-4" />
              Locations
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Top Locations */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Top 5 Locations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {overviewStats?.topLocations?.map((loc, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground truncate flex-1">{loc.location}</span>
                        <Badge variant="secondary">{loc.count}</Badge>
                      </div>
                    ))}
                    {(!overviewStats?.topLocations || overviewStats.topLocations.length === 0) && (
                      <p className="text-sm text-muted-foreground">No location data yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Top Money Makers */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Top Money Makers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {overviewStats?.topMoneyMakers?.map((user, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground truncate flex-1">User: {user.userId.slice(0, 8)}...</span>
                        <Badge className="bg-green-100 text-green-800">${user.revenue.toFixed(0)}</Badge>
                      </div>
                    ))}
                    {(!overviewStats?.topMoneyMakers || overviewStats.topMoneyMakers.length === 0) && (
                      <p className="text-sm text-muted-foreground">No revenue data yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Alerts */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {overviewStats?.alerts?.map((alert, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <Badge
                          variant={alert.severity === "error" ? "destructive" : alert.severity === "warning" ? "secondary" : "outline"}
                          className="shrink-0"
                        >
                          {alert.severity}
                        </Badge>
                        <span className="text-muted-foreground text-xs line-clamp-2">{alert.message}</span>
                      </div>
                    ))}
                    {(!overviewStats?.alerts || overviewStats.alerts.length === 0) && (
                      <p className="text-sm text-muted-foreground">No alerts</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Performing Ads */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Top Performing Listings</CardTitle>
                <CardDescription>By detail page views</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Listing ID</TableHead>
                      <TableHead className="text-right">Views</TableHead>
                      <TableHead className="text-right">Contacts</TableHead>
                      <TableHead className="text-right">Favorites</TableHead>
                      <TableHead className="text-right">CTR</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overviewStats?.topPerformingAds?.map((ad, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs">{ad.listing_id}</TableCell>
                        <TableCell className="text-right">{ad.detail_views || 0}</TableCell>
                        <TableCell className="text-right">{ad.contact_clicks || 0}</TableCell>
                        <TableCell className="text-right">{ad.favorite_saves || 0}</TableCell>
                        <TableCell className="text-right">
                          {ad.impressions > 0
                            ? ((ad.detail_views / ad.impressions) * 100).toFixed(1)
                            : 0}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Visitors Tab */}
          <TabsContent value="visitors" className="space-y-4">
            <div className="grid md:grid-cols-4 gap-4">
              <MetricCard label="Total Visits" value={visitorStats?.totalVisits || 0} />
              <MetricCard label="Unique Visitors" value={visitorStats?.uniqueVisitors || 0} />
              <MetricCard label="Returning Visitors" value={visitorStats?.returningVisitors || 0} />
              <MetricCard label="Total Page Views" value={visitorStats?.totalPageViews || 0} />
            </div>
            <div className="grid md:grid-cols-4 gap-4">
              <MetricCard label="Pages/Session" value={visitorStats?.pagesPerSession || "0"} />
              <MetricCard label="Avg Session (sec)" value={visitorStats?.avgSessionDuration || 0} />
              <MetricCard label="Bounce Rate" value={`${visitorStats?.bounceRate || 0}%`} />
              <MetricCard label="Direct Traffic" value={visitorStats?.topReferrers?.filter((r: any) => !r.referrer)?.length || 0} />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Devices */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Device Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {visitorStats?.devices && Object.entries(visitorStats.devices).map(([device, count]: [string, any]) => (
                      <div key={device} className="flex items-center justify-between text-sm">
                        <span className="capitalize">{device}</span>
                        <Badge variant="secondary">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Browsers */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Browser Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {visitorStats?.browsers && Object.entries(visitorStats.browsers).map(([browser, count]: [string, any]) => (
                      <div key={browser} className="flex items-center justify-between text-sm">
                        <span>{browser}</span>
                        <Badge variant="secondary">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Pages */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Top Pages</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Page</TableHead>
                      <TableHead className="text-right">Views</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visitorStats?.topPages?.slice(0, 10).map((page: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs">{page.page}</TableCell>
                        <TableCell className="text-right">{page.views}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Top Referrers */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Top Referrers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Referrer</TableHead>
                      <TableHead className="text-right">Visits</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visitorStats?.topReferrers?.map((ref: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs truncate max-w-[300px]">{ref.referrer || "Direct"}</TableCell>
                        <TableCell className="text-right">{ref.count}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-4">
            <RevenueSection stats={revenueStats} onExport={handleExport} />
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings" className="space-y-4">
            <ListingsSection stats={listingStats} />
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-4">
            <SecuritySection stats={securityStats} />
          </TabsContent>

          {/* Moderation Tab */}
          <TabsContent value="moderation" className="space-y-4">
            <ModerationSection stats={moderationStats} />
          </TabsContent>

          {/* Geo Tab */}
          <TabsContent value="geo" className="space-y-4">
            <GeoSection stats={geoStats} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Stat Widget Component
function StatWidget({
  label,
  value,
  icon,
  pulse,
  alert,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  pulse?: boolean
  alert?: boolean
}) {
  return (
    <Card className={alert ? "border-red-300 bg-red-50/50" : ""}>
      <CardContent className="p-3">
        <div className="flex items-center gap-2">
          <div className={pulse ? "animate-pulse" : ""}>{icon}</div>
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-lg font-bold">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Metric Card Component
function MetricCard({ label, value }: { label: string; value: number | string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  )
}

// Revenue Section Component
function RevenueSection({ stats, onExport }: { stats: any; onExport: (type: string) => void }) {
  if (!stats) return <p className="text-muted-foreground">Loading revenue stats...</p>

  const progressPercent = parseFloat(stats.progressPercent || 0)

  return (
    <>
      {/* Revenue Summary */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <p className="text-sm text-green-700">Today</p>
            <p className="text-2xl font-bold text-green-800">${stats.todayRevenue?.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">This Week</p>
            <p className="text-2xl font-bold">${stats.weekRevenue?.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">This Month</p>
            <p className="text-2xl font-bold">${stats.monthRevenue?.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">This Year</p>
            <p className="text-2xl font-bold">${stats.yearRevenue?.toFixed(2)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Target Progress */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Monthly Target Progress
          </CardTitle>
          <CardDescription>Target: ${stats.monthlyTarget?.toLocaleString()}/month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>${stats.monthRevenue?.toFixed(2)} earned</span>
              <span>{progressPercent.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${progressPercent >= 100 ? "bg-green-500" : progressPercent >= 50 ? "bg-blue-500" : "bg-amber-500"}`}
                style={{ width: `${Math.min(100, progressPercent)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Need ~{stats.usersNeededForTarget} more paying users at ${stats.avgRevenuePerUser} avg to hit target
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Revenue by Crypto */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Revenue by Crypto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.revenueByCrypto && Object.entries(stats.revenueByCrypto).map(([crypto, amount]: [string, any]) => (
                <div key={crypto} className="flex items-center justify-between text-sm">
                  <span className="font-mono">{crypto}</span>
                  <Badge variant="secondary">${amount.toFixed(2)}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Completed</span>
                <Badge className="bg-green-100 text-green-800">{stats.totalTransactions}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Pending</span>
                <Badge className="bg-amber-100 text-amber-800">{stats.pendingPayments}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Failed</span>
                <Badge className="bg-red-100 text-red-800">{stats.failedPayments}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Customers */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Top Customers</CardTitle>
            <Button variant="outline" size="sm" onClick={() => onExport("revenue")}>
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User ID</TableHead>
                <TableHead className="text-right">Total Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.topCustomers?.map((customer: any, i: number) => (
                <TableRow key={i}>
                  <TableCell className="font-mono text-xs">{customer.userId}</TableCell>
                  <TableCell className="text-right font-medium">${customer.revenue.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

// Listings Section Component
function ListingsSection({ stats }: { stats: any }) {
  if (!stats) return <p className="text-muted-foreground">Loading listing stats...</p>

  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        <MetricCard label="Total Listings" value={stats.totalListings || 0} />
        <MetricCard label="New Listings" value={stats.newListings || 0} />
        <MetricCard label="Active" value={stats.statusBreakdown?.active || 0} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Status Breakdown */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.statusBreakdown && Object.entries(stats.statusBreakdown).map(([status, count]: [string, any]) => (
                <div key={status} className="flex items-center justify-between text-sm">
                  <span className="capitalize">{status}</span>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Top Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              {stats.categoryBreakdown && Object.entries(stats.categoryBreakdown)
                .sort((a: any, b: any) => b[1] - a[1])
                .slice(0, 10)
                .map(([category, count]: [string, any]) => (
                  <div key={category} className="flex items-center justify-between text-sm">
                    <span className="capitalize truncate flex-1">{category.replace(/-/g, " ")}</span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Top Listings by Views</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Listing ID</TableHead>
                <TableHead className="text-right">Views</TableHead>
                <TableHead className="text-right">Contacts</TableHead>
                <TableHead className="text-right">Shares</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.topByViews?.map((listing: any, i: number) => (
                <TableRow key={i}>
                  <TableCell className="font-mono text-xs">{listing.listing_id}</TableCell>
                  <TableCell className="text-right">{listing.detail_views || 0}</TableCell>
                  <TableCell className="text-right">{listing.contact_clicks || 0}</TableCell>
                  <TableCell className="text-right">{listing.shares || 0}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Top Locations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Top Locations by Listings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Listings</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.topLocations?.map((loc: any, i: number) => (
                <TableRow key={i}>
                  <TableCell>{loc.location}</TableCell>
                  <TableCell className="text-right">{loc.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

// Security Section Component
function SecuritySection({ stats }: { stats: any }) {
  if (!stats) return <p className="text-muted-foreground">Loading security stats...</p>

  return (
    <>
      <div className="grid md:grid-cols-4 gap-4">
        <MetricCard label="Security Events" value={stats.totalEvents || 0} />
        <MetricCard label="High Risk" value={stats.highRiskCount || 0} />
        <MetricCard label="Blocked IPs" value={stats.blockedIpsCount || 0} />
        <MetricCard label="Blocked Devices" value={stats.blockedDevicesCount || 0} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Event Types */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Event Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.eventTypes && Object.entries(stats.eventTypes).map(([type, count]: [string, any]) => (
                <div key={type} className="flex items-center justify-between text-sm">
                  <span className="capitalize">{type.replace(/_/g, " ")}</span>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Suspicious IPs */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Suspicious IPs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.suspiciousIps?.map((ip: any, i: number) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="font-mono text-xs">{ip.ip}</span>
                  <Badge variant={ip.riskScore >= 70 ? "destructive" : "secondary"}>
                    Risk: {ip.riskScore}
                  </Badge>
                </div>
              ))}
              {(!stats.suspiciousIps || stats.suspiciousIps.length === 0) && (
                <p className="text-sm text-muted-foreground">No suspicious IPs detected</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Security Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Recent Security Events</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.recentEvents?.map((event: any, i: number) => (
                <TableRow key={i}>
                  <TableCell className="capitalize">{event.event_type?.replace(/_/g, " ")}</TableCell>
                  <TableCell className="font-mono text-xs">{event.ip_address}</TableCell>
                  <TableCell>
                    <Badge variant={event.risk_score >= 70 ? "destructive" : event.risk_score >= 40 ? "secondary" : "outline"}>
                      {event.risk_score}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(event.created_at).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

// Moderation Section Component
function ModerationSection({ stats }: { stats: any }) {
  if (!stats) return <p className="text-muted-foreground">Loading moderation stats...</p>

  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        <Card className={stats.pendingCount > 0 ? "border-amber-300 bg-amber-50/50" : ""}>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending Review</p>
            <p className="text-2xl font-bold">{stats.pendingCount || 0}</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <p className="text-sm text-green-700">Approved Today</p>
            <p className="text-2xl font-bold text-green-800">{stats.approvedToday || 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Rejected Today</p>
            <p className="text-2xl font-bold">{stats.rejectedToday || 0}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Action Breakdown */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Action Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.actionBreakdown && Object.entries(stats.actionBreakdown).map(([action, count]: [string, any]) => (
                <div key={action} className="flex items-center justify-between text-sm">
                  <span className="capitalize">{action.replace(/_/g, " ")}</span>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Rejection Reasons */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Top Rejection Reasons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.rejectionReasons && Object.entries(stats.rejectionReasons).map(([reason, count]: [string, any]) => (
                <div key={reason} className="flex items-center justify-between text-sm">
                  <span className="truncate flex-1">{reason}</span>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
              {(!stats.rejectionReasons || Object.keys(stats.rejectionReasons).length === 0) && (
                <p className="text-sm text-muted-foreground">No rejections recorded</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Recent Moderation Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.recentActions?.map((action: any, i: number) => (
                <TableRow key={i}>
                  <TableCell>
                    <Badge variant={action.action === "approve" ? "default" : action.action === "reject" ? "destructive" : "secondary"}>
                      {action.action}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    {action.target_type}: {action.target_id?.slice(0, 12)}...
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground truncate max-w-[200px]">
                    {action.details}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(action.created_at).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

// Geo Section Component
function GeoSection({ stats }: { stats: any }) {
  if (!stats) return <p className="text-muted-foreground">Loading location stats...</p>

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Top 20 Locations by Traffic</CardTitle>
          <CardDescription>Based on visitor sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Visitors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.topLocations?.map((loc: any, i: number) => (
                <TableRow key={i}>
                  <TableCell>{loc.location}</TableCell>
                  <TableCell className="text-right">{loc.visitors}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Regional Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>City</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Country</TableHead>
                <TableHead className="text-right">Visitors</TableHead>
                <TableHead className="text-right">Listings</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.geoStats?.map((geo: any, i: number) => (
                <TableRow key={i}>
                  <TableCell>{geo.city}</TableCell>
                  <TableCell>{geo.region}</TableCell>
                  <TableCell>{geo.country}</TableCell>
                  <TableCell className="text-right">{geo.visitors}</TableCell>
                  <TableCell className="text-right">{geo.listings}</TableCell>
                  <TableCell className="text-right">${geo.revenue_usd}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
