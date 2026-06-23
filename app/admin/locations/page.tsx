"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Users,
  FileText,
  DollarSign,
  Download,
  RefreshCw,
  ArrowLeft,
  Globe,
  TrendingUp,
  Eye,
  AlertTriangle,
} from "lucide-react"

export default function LocationIntelligencePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("30")
  const [activeTab, setActiveTab] = useState("traffic")
  const [stats, setStats] = useState<any>(null)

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
      const res = await fetch(`/api/admin/stats?section=geo&days=${dateRange}`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch geo stats:", error)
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin" />
            <span>Loading location data...</span>
          </div>
        </div>
      </div>
    )
  }

  // Get top locations sorted by different metrics
  const topByTraffic = [...(stats?.topLocations || [])].sort((a, b) => b.visitors - a.visitors).slice(0, 20)
  const topByRevenue = [...(stats?.geoStats || [])].sort((a, b) => (b.revenue_usd || 0) - (a.revenue_usd || 0)).slice(0, 20)
  const topByListings = [...(stats?.geoStats || [])].sort((a, b) => (b.listings || 0) - (a.listings || 0)).slice(0, 20)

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
              <Globe className="h-6 w-6 text-blue-600" />
              Location Intelligence
            </h1>
            <p className="text-muted-foreground text-sm">Geographic analytics and regional insights</p>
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
            <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            label="Total Locations"
            value={stats?.topLocations?.length || 0}
            icon={<MapPin className="h-4 w-4" />}
          />
          <StatCard
            label="Countries"
            value={[...new Set(stats?.geoStats?.map((g: any) => g.country) || [])].length}
            icon={<Globe className="h-4 w-4" />}
          />
          <StatCard
            label="Total Visitors"
            value={stats?.topLocations?.reduce((sum: number, l: any) => sum + (l.visitors || 0), 0) || 0}
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="Total Revenue"
            value={`$${(stats?.geoStats?.reduce((sum: number, g: any) => sum + (g.revenue_usd || 0), 0) || 0).toLocaleString()}`}
            icon={<DollarSign className="h-4 w-4" />}
          />
        </div>

        {/* Visual Map Placeholder */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Visitor Distribution Map
            </CardTitle>
            <CardDescription>Geographic distribution of site visitors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 min-h-[300px]">
              {/* Simple visual representation */}
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {stats?.topLocations?.slice(0, 16).map((loc: any, i: number) => {
                  const size = Math.max(40, Math.min(80, 30 + (loc.visitors || 0) / 10))
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-center p-2 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
                      title={`${loc.location}: ${loc.visitors} visitors`}
                    >
                      <div
                        className="rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold mb-1"
                        style={{ width: size / 2, height: size / 2 }}
                      >
                        {loc.visitors}
                      </div>
                      <span className="text-xs text-center truncate w-full">{loc.location?.split(",")[0]}</span>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-blue-300" />
                  <span>Low traffic</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-blue-500" />
                  <span>Medium traffic</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-blue-700" />
                  <span>High traffic</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for different rankings */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="traffic" className="gap-1">
              <Eye className="h-4 w-4" />
              By Traffic
            </TabsTrigger>
            <TabsTrigger value="revenue" className="gap-1">
              <DollarSign className="h-4 w-4" />
              By Revenue
            </TabsTrigger>
            <TabsTrigger value="listings" className="gap-1">
              <FileText className="h-4 w-4" />
              By Listings
            </TabsTrigger>
            <TabsTrigger value="detailed" className="gap-1">
              <TrendingUp className="h-4 w-4" />
              Detailed
            </TabsTrigger>
          </TabsList>

          {/* Traffic Tab */}
          <TabsContent value="traffic">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Top 20 Locations by Traffic</CardTitle>
                <CardDescription>Ranked by visitor count</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Visitors</TableHead>
                      <TableHead className="text-right">% of Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topByTraffic.map((loc: any, i: number) => {
                      const total = stats?.topLocations?.reduce((sum: number, l: any) => sum + (l.visitors || 0), 0) || 1
                      const percent = ((loc.visitors || 0) / total * 100).toFixed(1)
                      return (
                        <TableRow key={i}>
                          <TableCell>
                            <Badge variant={i < 3 ? "default" : "outline"}>#{i + 1}</Badge>
                          </TableCell>
                          <TableCell className="font-medium">{loc.location}</TableCell>
                          <TableCell className="text-right font-bold">{loc.visitors || 0}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant="secondary">{percent}%</Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Top 20 Locations by Revenue</CardTitle>
                <CardDescription>Ranked by total revenue generated</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topByRevenue.map((geo: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell>
                          <Badge variant={i < 3 ? "default" : "outline"}>#{i + 1}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{geo.city}</TableCell>
                        <TableCell>{geo.region}</TableCell>
                        <TableCell>{geo.country}</TableCell>
                        <TableCell className="text-right font-bold text-green-700">
                          ${(geo.revenue_usd || 0).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Top 20 Locations by Listings</CardTitle>
                <CardDescription>Ranked by number of active listings</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead className="text-right">Listings</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topByListings.map((geo: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell>
                          <Badge variant={i < 3 ? "default" : "outline"}>#{i + 1}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{geo.city}</TableCell>
                        <TableCell>{geo.region}</TableCell>
                        <TableCell>{geo.country}</TableCell>
                        <TableCell className="text-right font-bold">{geo.listings || 0}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Detailed Tab */}
          <TabsContent value="detailed">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Detailed Regional Statistics</CardTitle>
                <CardDescription>Complete breakdown by location</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>City</TableHead>
                        <TableHead>Region</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead className="text-right">Visitors</TableHead>
                        <TableHead className="text-right">Listings</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                        <TableHead className="text-right">Rev/Visitor</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stats?.geoStats?.map((geo: any, i: number) => {
                        const revPerVisitor = geo.visitors > 0 
                          ? (geo.revenue_usd / geo.visitors).toFixed(2) 
                          : "0.00"
                        return (
                          <TableRow key={i}>
                            <TableCell className="font-medium">{geo.city}</TableCell>
                            <TableCell>{geo.region}</TableCell>
                            <TableCell>{geo.country}</TableCell>
                            <TableCell className="text-right">{geo.visitors || 0}</TableCell>
                            <TableCell className="text-right">{geo.listings || 0}</TableCell>
                            <TableCell className="text-right font-medium text-green-700">
                              ${(geo.revenue_usd || 0).toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge variant="secondary">${revPerVisitor}</Badge>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Stat Card Component
function StatCard({
  label,
  value,
  icon,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-muted-foreground">{icon}</span>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  )
}
