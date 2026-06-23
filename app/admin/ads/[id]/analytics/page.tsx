"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Eye, MousePointerClick, Users, MapPin, Ban } from "lucide-react"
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

interface CityStats {
  city: string
  region: string
  country: string
  visitor_count: number
  unique_visitors: number
}

interface RecentVisitor {
  ip_address: string
  city: string
  region: string
  country: string
  user_agent: string
  created_at: string
}

interface TimelineData {
  date: string
  views: number
  unique_visitors: number
}

interface Analytics {
  totalViews: number
  totalClicks: number
  cityStats: CityStats[]
  recentVisitors: RecentVisitor[]
  timeline: TimelineData[]
}

export default function AdAnalyticsPage() {
  const params = useParams()
  const router = useRouter()
  const adId = params.id as string

  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [showBlockDialog, setShowBlockDialog] = useState(false)
  const [selectedIp, setSelectedIp] = useState("")
  const [blockReason, setBlockReason] = useState("")

  useEffect(() => {
    fetchAnalytics()
  }, [adId])

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`/api/admin/ads/${adId}/analytics`)
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data)
      }
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBlockIp = async () => {
    if (!selectedIp || !blockReason.trim()) return

    try {
      const response = await fetch("/api/admin/blocked-ips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ipAddress: selectedIp, reason: blockReason }),
      })

      if (response.ok) {
        alert(`IP ${selectedIp} has been blocked successfully`)
        setShowBlockDialog(false)
        setSelectedIp("")
        setBlockReason("")
        fetchAnalytics()
      } else {
        const data = await response.json()
        alert(data.error || "Failed to block IP")
      }
    } catch (error) {
      console.error("Error blocking IP:", error)
      alert("Failed to block IP")
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <p>Loading analytics...</p>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="container mx-auto p-6">
        <p>Failed to load analytics</p>
      </div>
    )
  }

  const ctr = analytics.totalViews > 0 ? ((analytics.totalClicks / analytics.totalViews) * 100).toFixed(2) : "0.00"

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold">Ad Analytics</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalViews}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalClicks}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Click-Through Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ctr}%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Visitors by City
          </CardTitle>
          <CardDescription>Geographic distribution of ad visitors</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>City</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Country</TableHead>
                <TableHead className="text-right">Total Visits</TableHead>
                <TableHead className="text-right">Unique Visitors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analytics.cityStats.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No visitor data yet
                  </TableCell>
                </TableRow>
              ) : (
                analytics.cityStats.map((stat, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{stat.city}</TableCell>
                    <TableCell>{stat.region}</TableCell>
                    <TableCell>{stat.country}</TableCell>
                    <TableCell className="text-right">{stat.visitor_count}</TableCell>
                    <TableCell className="text-right">{stat.unique_visitors}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Visitors</CardTitle>
          <CardDescription>Last 50 visitors to this ad</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>IP Address</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analytics.recentVisitors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No visitors yet
                  </TableCell>
                </TableRow>
              ) : (
                analytics.recentVisitors.map((visitor, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono text-sm">{visitor.ip_address}</TableCell>
                    <TableCell>
                      {visitor.city}, {visitor.region}, {visitor.country}
                    </TableCell>
                    <TableCell>{new Date(visitor.created_at).toLocaleString()}</TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedIp(visitor.ip_address)
                          setShowBlockDialog(true)
                        }}
                        className="border-red-600 text-red-600 hover:bg-red-50"
                      >
                        <Ban className="h-4 w-4 mr-1" />
                        Block IP
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Block IP Address</DialogTitle>
            <DialogDescription>
              Block {selectedIp} from accessing the platform. This action can be reversed later.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="block-reason">Reason for Blocking</Label>
              <Textarea
                id="block-reason"
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
                placeholder="Enter reason for blocking this IP address..."
                rows={4}
                className="border-2 border-primary/20 focus:border-primary"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowBlockDialog(false)
                setSelectedIp("")
                setBlockReason("")
              }}
              className="border-primary"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBlockIp}
              disabled={!blockReason.trim()}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Block IP Address
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
