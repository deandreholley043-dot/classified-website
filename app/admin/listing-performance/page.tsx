"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import {
  FileText,
  Eye,
  Phone,
  Globe,
  Heart,
  Share2,
  Search,
  TrendingUp,
  BarChart3,
  Download,
  RefreshCw,
  ArrowLeft,
  Flag,
  MousePointer,
} from "lucide-react"

export default function ListingPerformancePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("30")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("detail_views")
  const [stats, setStats] = useState<any>(null)
  const [listingDetails, setListingDetails] = useState<any>(null)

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
      const res = await fetch(`/api/admin/stats?section=listings&days=${dateRange}`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch listing stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchStats()
    setRefreshing(false)
  }

  const handleExport = (format: string) => {
    alert(`Exporting ${format.toUpperCase()} - Feature coming soon`)
  }

  const getSortedListings = () => {
    if (!stats?.topByViews) return []
    let listings = [...stats.topByViews]
    
    // Filter by search
    if (searchQuery) {
      listings = listings.filter(l => 
        l.listing_id?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // Sort
    listings.sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0))
    
    return listings
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin" />
            <span>Loading listing performance data...</span>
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
              <Button variant="ghost" size="sm" onClick={() => router.push("/admin/stats")}>
                <ArrowLeft className="h-4 w-4 mr-1" />
                Stats
              </Button>
            </div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-purple-600" />
              Listing Performance
            </h1>
            <p className="text-muted-foreground text-sm">Track ad performance and engagement metrics</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            label="Total Listings"
            value={stats?.totalListings || 0}
            icon={<FileText className="h-4 w-4" />}
          />
          <StatCard
            label="New Listings"
            value={stats?.newListings || 0}
            icon={<TrendingUp className="h-4 w-4" />}
            highlight
          />
          <StatCard
            label="Active"
            value={stats?.statusBreakdown?.active || 0}
            icon={<Eye className="h-4 w-4" />}
          />
          <StatCard
            label="Pending"
            value={stats?.statusBreakdown?.pending || 0}
            icon={<FileText className="h-4 w-4" />}
          />
        </div>

        {/* Status & Category Breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Status Breakdown */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats?.statusBreakdown && Object.entries(stats.statusBreakdown).map(([status, count]: [string, any]) => {
                  const total = Object.values(stats.statusBreakdown).reduce((a: number, b: any) => a + b, 0) as number
                  const percent = total > 0 ? (count / total) * 100 : 0
                  return (
                    <div key={status} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="capitalize font-medium">{status}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            status === "active" ? "bg-green-500" :
                            status === "pending" ? "bg-amber-500" :
                            status === "rejected" ? "bg-red-500" :
                            status === "expired" ? "bg-gray-400" :
                            "bg-blue-500"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Top Categories */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Top Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {stats?.categoryBreakdown && Object.entries(stats.categoryBreakdown)
                  .sort((a: any, b: any) => b[1] - a[1])
                  .slice(0, 10)
                  .map(([category, count]: [string, any], i: number) => (
                    <div key={category} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                        <span className="capitalize truncate">{category.replace(/-/g, " ")}</span>
                      </div>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Locations */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Top 20 Locations by Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats?.topLocations?.slice(0, 20).map((loc: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                  <span className="text-sm truncate flex-1">{loc.location}</span>
                  <Badge variant="secondary" className="ml-2">{loc.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Listing Performance Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-base">Listing Performance Rankings</CardTitle>
                <CardDescription>Detailed metrics for each listing</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search listing ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 w-[200px]"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="detail_views">Views</SelectItem>
                    <SelectItem value="contact_clicks">Contacts</SelectItem>
                    <SelectItem value="phone_clicks">Phone Clicks</SelectItem>
                    <SelectItem value="favorite_saves">Favorites</SelectItem>
                    <SelectItem value="shares">Shares</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="max-h-[600px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Listing ID</TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Eye className="h-3 w-3" />
                        Views
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <MousePointer className="h-3 w-3" />
                        Contacts
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Phone className="h-3 w-3" />
                        Phone
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Globe className="h-3 w-3" />
                        Website
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Heart className="h-3 w-3" />
                        Favorites
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Share2 className="h-3 w-3" />
                        Shares
                      </div>
                    </TableHead>
                    <TableHead className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Flag className="h-3 w-3" />
                        Reports
                      </div>
                    </TableHead>
                    <TableHead className="text-right">CTR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getSortedListings().map((listing: any, i: number) => {
                    const ctr = listing.impressions > 0 
                      ? ((listing.detail_views / listing.impressions) * 100).toFixed(1)
                      : "0"
                    return (
                      <TableRow key={i}>
                        <TableCell>
                          <Badge variant={i < 3 ? "default" : "outline"}>#{i + 1}</Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{listing.listing_id}</TableCell>
                        <TableCell className="text-right font-medium">{listing.detail_views || 0}</TableCell>
                        <TableCell className="text-right">{listing.contact_clicks || 0}</TableCell>
                        <TableCell className="text-right">{listing.phone_clicks || 0}</TableCell>
                        <TableCell className="text-right">{listing.website_clicks || 0}</TableCell>
                        <TableCell className="text-right">{listing.favorite_saves || 0}</TableCell>
                        <TableCell className="text-right">{listing.shares || 0}</TableCell>
                        <TableCell className="text-right">
                          {listing.reports_filed > 0 ? (
                            <Badge variant="destructive">{listing.reports_filed}</Badge>
                          ) : (
                            <span className="text-muted-foreground">0</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary">{ctr}%</Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Stat Card Component
function StatCard({
  label,
  value,
  icon,
  highlight,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  highlight?: boolean
}) {
  return (
    <Card className={highlight ? "bg-purple-50 border-purple-200" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className={highlight ? "text-purple-600" : "text-muted-foreground"}>{icon}</span>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <p className={`text-2xl font-bold ${highlight ? "text-purple-700" : ""}`}>{value}</p>
      </CardContent>
    </Card>
  )
}
