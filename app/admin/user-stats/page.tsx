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
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Search,
  Download,
  RefreshCw,
  ArrowLeft,
  DollarSign,
  FileText,
  MessageSquare,
  Flag,
  Shield,
  Clock,
  Mail,
  Activity,
} from "lucide-react"
import { query } from "@/lib/db"

export default function UserStatsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("30")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("created_at")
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
      const res = await fetch(`/api/admin/user-stats?days=${dateRange}`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch user stats:", error)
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
            <span>Loading user statistics...</span>
          </div>
        </div>
      </div>
    )
  }

  const filteredUsers = stats?.users?.filter((u: any) =>
    !searchQuery ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.id?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || []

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
              <Users className="h-6 w-6 text-blue-600" />
              User Statistics
            </h1>
            <p className="text-muted-foreground text-sm">Track user activity and engagement</p>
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
                <SelectItem value="365">Last year</SelectItem>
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
            label="Total Users"
            value={stats?.totalUsers || 0}
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="New Users"
            value={stats?.newUsers || 0}
            icon={<UserPlus className="h-4 w-4" />}
            highlight
          />
          <StatCard
            label="Active Users"
            value={stats?.activeUsers || 0}
            icon={<UserCheck className="h-4 w-4" />}
          />
          <StatCard
            label="Banned/Suspended"
            value={stats?.bannedUsers || 0}
            icon={<UserX className="h-4 w-4" />}
            alert={stats?.bannedUsers > 0}
          />
        </div>

        {/* User Activity Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Top Users by Listings */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Top by Listings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats?.topByListings?.slice(0, 5).map((u: any, i: number) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <span className="truncate max-w-[120px]">{u.email || u.id}</span>
                    </div>
                    <Badge variant="secondary">{u.listing_count}</Badge>
                  </div>
                ))}
                {(!stats?.topByListings || stats.topByListings.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-2">No data</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Top Users by Revenue */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Top by Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats?.topByRevenue?.slice(0, 5).map((u: any, i: number) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <span className="truncate max-w-[120px]">{u.email || u.id}</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">${u.total_revenue?.toFixed(0) || 0}</Badge>
                  </div>
                ))}
                {(!stats?.topByRevenue || stats.topByRevenue.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-2">No data</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* User Activity Score */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Most Active
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats?.mostActive?.slice(0, 5).map((u: any, i: number) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <span className="truncate max-w-[120px]">{u.email || u.id}</span>
                    </div>
                    <Badge variant="secondary">{u.activity_score}</Badge>
                  </div>
                ))}
                {(!stats?.mostActive || stats.mostActive.length === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-2">No data</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Role Breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">User Role Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats?.roleBreakdown && Object.entries(stats.roleBreakdown).map(([role, count]: [string, any]) => {
                  const total = Object.values(stats.roleBreakdown).reduce((a: number, b: any) => a + b, 0) as number
                  const percent = total > 0 ? (count / total) * 100 : 0
                  return (
                    <div key={role} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="capitalize font-medium">{role}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            role === "admin" ? "bg-purple-500" :
                            role === "moderator" ? "bg-blue-500" :
                            "bg-green-500"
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

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Account Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-green-50 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-700">{stats?.verifiedUsers || 0}</p>
                  <p className="text-xs text-green-600">Verified</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg text-center">
                  <p className="text-2xl font-bold text-amber-700">{stats?.unverifiedUsers || 0}</p>
                  <p className="text-xs text-amber-600">Unverified</p>
                </div>
                <div className="p-3 bg-red-50 rounded-lg text-center">
                  <p className="text-2xl font-bold text-red-700">{stats?.bannedUsers || 0}</p>
                  <p className="text-xs text-red-600">Banned</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg text-center">
                  <p className="text-2xl font-bold text-blue-700">{stats?.activeToday || 0}</p>
                  <p className="text-xs text-blue-600">Active Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-base">All Users</CardTitle>
                <CardDescription>Detailed user information and metrics</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 w-[200px]"
                  />
                </div>
                <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="max-h-[500px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-right">Listings</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="text-right">Logins</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((u: any, i: number) => (
                    <TableRow key={i}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">{u.name || "N/A"}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={u.role === "admin" ? "default" : "secondary"}>
                          {u.role || "user"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{u.listing_count || 0}</TableCell>
                      <TableCell className="text-right">
                        ${(u.total_revenue || 0).toFixed(0)}
                      </TableCell>
                      <TableCell className="text-right">{u.login_count || 0}</TableCell>
                      <TableCell>
                        {u.is_banned ? (
                          <Badge variant="destructive">Banned</Badge>
                        ) : u.is_verified ? (
                          <Badge className="bg-green-100 text-green-800">Verified</Badge>
                        ) : (
                          <Badge variant="secondary">Pending</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString() : "N/A"}
                      </TableCell>
                    </TableRow>
                  ))}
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
  alert,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  highlight?: boolean
  alert?: boolean
}) {
  return (
    <Card className={highlight ? "bg-blue-50 border-blue-200" : alert ? "bg-red-50 border-red-200" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className={highlight ? "text-blue-600" : alert ? "text-red-600" : "text-muted-foreground"}>
            {icon}
          </span>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <p className={`text-2xl font-bold ${highlight ? "text-blue-700" : alert ? "text-red-700" : ""}`}>
          {value}
        </p>
      </CardContent>
    </Card>
  )
}
