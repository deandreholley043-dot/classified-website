"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  Download,
  RefreshCw,
  ArrowLeft,
  Target,
  Wallet,
  CreditCard,
  PiggyBank,
  Calendar,
  ChevronRight,
} from "lucide-react"

export default function MoneyMakerPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("30")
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
      const res = await fetch(`/api/admin/stats?section=revenue&days=${dateRange}`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch revenue stats:", error)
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
            <span>Loading revenue data...</span>
          </div>
        </div>
      </div>
    )
  }

  const monthlyTarget = stats?.monthlyTarget || 6000
  const monthRevenue = stats?.monthRevenue || 0
  const progressPercent = Math.min(100, (monthRevenue / monthlyTarget) * 100)
  const remaining = Math.max(0, monthlyTarget - monthRevenue)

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
              <PiggyBank className="h-6 w-6 text-green-600" />
              Money Maker Dashboard
            </h1>
            <p className="text-muted-foreground text-sm">Revenue tracking and financial analytics</p>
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
                <SelectItem value="365">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Monthly Target Card - Hero Section */}
        <Card className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-5 w-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-green-800">Monthly Revenue Target</h2>
                </div>
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-4xl font-bold text-green-700">${monthRevenue.toFixed(2)}</span>
                  <span className="text-muted-foreground">/ ${monthlyTarget.toLocaleString()}</span>
                </div>
                <Progress value={progressPercent} className="h-3 mb-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-green-700 font-medium">{progressPercent.toFixed(1)}% achieved</span>
                  <span className="text-muted-foreground">${remaining.toFixed(2)} remaining</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:w-[300px]">
                <div className="text-center p-3 bg-white rounded-lg border border-green-100">
                  <p className="text-xs text-muted-foreground">Avg/User</p>
                  <p className="text-xl font-bold">${stats?.avgRevenuePerUser || "0"}</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-green-100">
                  <p className="text-xs text-muted-foreground">Users Needed</p>
                  <p className="text-xl font-bold">{stats?.usersNeededForTarget || 0}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Revenue Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <RevenueCard
            label="Today"
            value={stats?.todayRevenue || 0}
            icon={<Calendar className="h-4 w-4" />}
            highlight
          />
          <RevenueCard
            label="This Week"
            value={stats?.weekRevenue || 0}
            icon={<TrendingUp className="h-4 w-4" />}
          />
          <RevenueCard
            label="This Month"
            value={stats?.monthRevenue || 0}
            icon={<Wallet className="h-4 w-4" />}
          />
          <RevenueCard
            label="This Year"
            value={stats?.yearRevenue || 0}
            icon={<DollarSign className="h-4 w-4" />}
          />
        </div>

        {/* Payment Status & Crypto Breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Payment Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Payment Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="font-medium">Completed</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">{stats?.totalTransactions || 0}</p>
                    <p className="text-xs text-muted-foreground">transactions</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                    <span className="font-medium">Pending</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-amber-700">{stats?.pendingPayments || 0}</p>
                    <p className="text-xs text-muted-foreground">${stats?.pendingTotal?.toFixed(2) || "0"}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <span className="font-medium">Failed</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-700">{stats?.failedPayments || 0}</p>
                    <p className="text-xs text-muted-foreground">transactions</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Crypto */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                Revenue by Cryptocurrency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats?.revenueByCrypto && Object.entries(stats.revenueByCrypto).length > 0 ? (
                  Object.entries(stats.revenueByCrypto)
                    .sort((a: any, b: any) => b[1] - a[1])
                    .map(([crypto, amount]: [string, any]) => {
                      const totalCrypto = Object.values(stats.revenueByCrypto).reduce((a: number, b: any) => a + b, 0) as number
                      const percent = totalCrypto > 0 ? (amount / totalCrypto) * 100 : 0
                      return (
                        <div key={crypto} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-mono font-medium">{crypto}</span>
                            <span className="font-bold">${amount.toFixed(2)}</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                crypto === "BTC" ? "bg-orange-500" :
                                crypto === "ETH" ? "bg-blue-500" :
                                crypto === "USDC" ? "bg-blue-400" :
                                crypto === "USDT" ? "bg-green-500" :
                                "bg-gray-400"
                              }`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground text-right">{percent.toFixed(1)}%</p>
                        </div>
                      )
                    })
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No crypto revenue data yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Daily Revenue Chart (simplified table view) */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Daily Revenue Trend</CardTitle>
                <CardDescription>Last 30 days revenue breakdown</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
                  <Download className="h-4 w-4 mr-1" />
                  CSV
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleExport("pdf")}>
                  <Download className="h-4 w-4 mr-1" />
                  PDF
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Total USD</TableHead>
                    <TableHead className="text-right">BTC</TableHead>
                    <TableHead className="text-right">ETH</TableHead>
                    <TableHead className="text-right">USDC</TableHead>
                    <TableHead className="text-right">USDT</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                    <TableHead className="text-right">New Users</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stats?.dailyRevenue?.map((day: any, i: number) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{day.date}</TableCell>
                      <TableCell className="text-right font-bold text-green-700">${day.total_usd}</TableCell>
                      <TableCell className="text-right">${day.btc_usd || 0}</TableCell>
                      <TableCell className="text-right">${day.eth_usd || 0}</TableCell>
                      <TableCell className="text-right">${day.usdc_usd || 0}</TableCell>
                      <TableCell className="text-right">${day.usdt_usd || 0}</TableCell>
                      <TableCell className="text-right">{day.transactions_count}</TableCell>
                      <TableCell className="text-right">{day.new_users}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Top Customers */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Top Revenue Customers
                </CardTitle>
                <CardDescription>Highest value customers by total spend</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleExport("customers")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead className="text-right">Total Revenue</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats?.topCustomers?.map((customer: any, i: number) => (
                  <TableRow key={i}>
                    <TableCell>
                      <Badge variant={i === 0 ? "default" : i === 1 ? "secondary" : "outline"}>
                        #{i + 1}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{customer.userId}</TableCell>
                    <TableCell className="text-right font-bold text-green-700">
                      ${customer.revenue.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Revenue Card Component
function RevenueCard({
  label,
  value,
  icon,
  highlight,
}: {
  label: string
  value: number
  icon: React.ReactNode
  highlight?: boolean
}) {
  return (
    <Card className={highlight ? "bg-green-50 border-green-200" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className={highlight ? "text-green-600" : "text-muted-foreground"}>{icon}</span>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <p className={`text-2xl font-bold ${highlight ? "text-green-700" : ""}`}>
          ${value.toFixed(2)}
        </p>
      </CardContent>
    </Card>
  )
}
