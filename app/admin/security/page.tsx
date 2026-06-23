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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  AlertTriangle,
  Ban,
  Search,
  Download,
  RefreshCw,
  ArrowLeft,
  Eye,
  Smartphone,
  Globe,
  Lock,
  UserX,
  Activity,
  Zap,
  XCircle,
} from "lucide-react"

export default function SecurityDashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("7")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("overview")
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
      const res = await fetch(`/api/admin/stats?section=security&days=${dateRange}`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch security stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchStats()
    setRefreshing(false)
  }

  const handleBlockIp = async (ip: string) => {
    if (!confirm(`Block IP address ${ip}?`)) return
    alert(`IP ${ip} blocked - Feature coming soon`)
  }

  const handleBlockDevice = async (fingerprint: string) => {
    if (!confirm(`Block this device?`)) return
    alert(`Device blocked - Feature coming soon`)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin" />
            <span>Loading security data...</span>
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
              <Shield className="h-6 w-6 text-red-600" />
              Security & Abuse Tracking
            </h1>
            <p className="text-muted-foreground text-sm">Monitor threats and suspicious activity</p>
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
            label="Security Events"
            value={stats?.totalEvents || 0}
            icon={<Activity className="h-4 w-4" />}
          />
          <StatCard
            label="High Risk"
            value={stats?.highRiskCount || 0}
            icon={<AlertTriangle className="h-4 w-4" />}
            alert={stats?.highRiskCount > 0}
          />
          <StatCard
            label="Blocked IPs"
            value={stats?.blockedIpsCount || 0}
            icon={<Ban className="h-4 w-4" />}
          />
          <StatCard
            label="Blocked Devices"
            value={stats?.blockedDevicesCount || 0}
            icon={<Smartphone className="h-4 w-4" />}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview" className="gap-1">
              <Eye className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-1">
              <Zap className="h-4 w-4" />
              Events
            </TabsTrigger>
            <TabsTrigger value="ips" className="gap-1">
              <Globe className="h-4 w-4" />
              IP Analysis
            </TabsTrigger>
            <TabsTrigger value="blocked" className="gap-1">
              <Ban className="h-4 w-4" />
              Blocked
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Event Type Breakdown */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Event Type Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats?.eventTypes && Object.entries(stats.eventTypes)
                      .sort((a: any, b: any) => b[1] - a[1])
                      .map(([type, count]: [string, any]) => {
                        const total = Object.values(stats.eventTypes).reduce((a: number, b: any) => a + b, 0) as number
                        const percent = total > 0 ? (count / total) * 100 : 0
                        const isHighRisk = ["spam_keyword", "rapid_posting", "duplicate_content", "failed_login"].includes(type)
                        return (
                          <div key={type} className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                {isHighRisk && <AlertTriangle className="h-3 w-3 text-amber-500" />}
                                <span className="capitalize">{type.replace(/_/g, " ")}</span>
                              </div>
                              <span className="font-medium">{count}</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${isHighRisk ? "bg-amber-500" : "bg-blue-500"}`}
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>

              {/* Suspicious IPs */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    Suspicious IPs (Risk Score 40+)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto">
                    {stats?.suspiciousIps?.map((ip: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${
                            ip.riskScore >= 70 ? "bg-red-500" : 
                            ip.riskScore >= 50 ? "bg-amber-500" : 
                            "bg-yellow-500"
                          }`} />
                          <span className="font-mono text-sm">{ip.ip}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={ip.riskScore >= 70 ? "destructive" : "secondary"}>
                            Risk: {ip.riskScore}
                          </Badge>
                          <Button variant="ghost" size="sm" onClick={() => handleBlockIp(ip.ip)}>
                            <Ban className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {(!stats?.suspiciousIps || stats.suspiciousIps.length === 0) && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No suspicious IPs detected
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Risk Score Legend */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Risk Score Legend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <div>
                      <p className="text-sm font-medium">0-25: Low</p>
                      <p className="text-xs text-muted-foreground">Normal activity</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">26-50: Medium</p>
                      <p className="text-xs text-muted-foreground">Monitor closely</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <div>
                      <p className="text-sm font-medium">51-70: High</p>
                      <p className="text-xs text-muted-foreground">Review required</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div>
                      <p className="text-sm font-medium">71-100: Critical</p>
                      <p className="text-xs text-muted-foreground">Immediate action</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Recent Security Events</CardTitle>
                    <CardDescription>All security-related events in chronological order</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search events..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 w-[200px]"
                      />
                    </div>
                    <Button variant="outline" size="sm">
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
                        <TableHead>Type</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stats?.recentEvents
                        ?.filter((e: any) => 
                          !searchQuery || 
                          e.event_type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.ip_address?.includes(searchQuery)
                        )
                        .map((event: any, i: number) => {
                          let details = ""
                          try {
                            const parsed = typeof event.details === "string" 
                              ? JSON.parse(event.details) 
                              : event.details
                            details = Object.entries(parsed || {})
                              .map(([k, v]) => `${k}: ${v}`)
                              .join(", ")
                          } catch {
                            details = event.details || ""
                          }
                          return (
                            <TableRow key={i}>
                              <TableCell>
                                <Badge variant={
                                  event.risk_score >= 70 ? "destructive" : 
                                  event.risk_score >= 50 ? "secondary" : 
                                  "outline"
                                }>
                                  {event.event_type?.replace(/_/g, " ")}
                                </Badge>
                              </TableCell>
                              <TableCell className="font-mono text-xs">{event.ip_address}</TableCell>
                              <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">
                                {details}
                              </TableCell>
                              <TableCell>
                                <RiskBadge score={event.risk_score} />
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground">
                                {new Date(event.created_at).toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Button variant="ghost" size="sm" onClick={() => handleBlockIp(event.ip_address)}>
                                  <Ban className="h-4 w-4" />
                                </Button>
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

          {/* IP Analysis Tab */}
          <TabsContent value="ips" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">IP Address Analysis</CardTitle>
                <CardDescription>Analyze IP addresses by activity and risk</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>IP Address</TableHead>
                      <TableHead className="text-right">Events</TableHead>
                      <TableHead>Risk Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stats?.suspiciousIps?.map((ip: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono">{ip.ip}</TableCell>
                        <TableCell className="text-right">-</TableCell>
                        <TableCell>
                          <RiskBadge score={ip.riskScore} />
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">Active</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleBlockIp(ip.ip)}>
                              <Ban className="h-4 w-4 mr-1" />
                              Block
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

          {/* Blocked Tab */}
          <TabsContent value="blocked" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Blocked IPs */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Blocked IP Addresses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stats?.blockedIpsCount > 0 ? (
                      <p className="text-sm text-muted-foreground">
                        {stats.blockedIpsCount} IP addresses blocked
                      </p>
                    ) : (
                      <div className="text-center py-8">
                        <Lock className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                        <p className="text-sm text-muted-foreground">No blocked IPs</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Blocked Devices */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    Blocked Devices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stats?.blockedDevicesCount > 0 ? (
                      <p className="text-sm text-muted-foreground">
                        {stats.blockedDevicesCount} devices blocked
                      </p>
                    ) : (
                      <div className="text-center py-8">
                        <Lock className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                        <p className="text-sm text-muted-foreground">No blocked devices</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                    <Ban className="h-5 w-5" />
                    <span className="text-xs">Block IP</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                    <Smartphone className="h-5 w-5" />
                    <span className="text-xs">Block Device</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                    <UserX className="h-5 w-5" />
                    <span className="text-xs">Shadow Ban</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                    <XCircle className="h-5 w-5" />
                    <span className="text-xs">Clear Blocks</span>
                  </Button>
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
  alert,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  alert?: boolean
}) {
  return (
    <Card className={alert ? "bg-red-50 border-red-200" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className={alert ? "text-red-600" : "text-muted-foreground"}>{icon}</span>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <p className={`text-2xl font-bold ${alert ? "text-red-700" : ""}`}>{value}</p>
      </CardContent>
    </Card>
  )
}

// Risk Badge Component
function RiskBadge({ score }: { score: number }) {
  if (score >= 70) {
    return <Badge variant="destructive">Critical: {score}</Badge>
  }
  if (score >= 50) {
    return <Badge className="bg-amber-100 text-amber-800 border-amber-300">High: {score}</Badge>
  }
  if (score >= 25) {
    return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">Medium: {score}</Badge>
  }
  return <Badge variant="secondary">Low: {score}</Badge>
}
