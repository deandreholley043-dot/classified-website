"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Eye, Check, X } from "lucide-react"

export default function AdminReportsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [reports, setReports] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/")
      return
    }
    fetchReports()
  }, [user, router])

  const fetchReports = async () => {
    try {
      const res = await fetch("/api/admin/reports")
      if (res.ok) {
        const data = await res.json()
        setReports(data.reports || [])
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleResolveReport = async (reportId: string, action: "resolved" | "dismissed") => {
    try {
      const res = await fetch(`/api/admin/reports/${reportId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: action }),
      })
      if (res.ok) {
        fetchReports()
      }
    } catch (error) {
      console.error("Failed to update report:", error)
    }
  }

  if (!user || user.role !== "admin") {
    return null
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  const pendingReports = reports.filter((r) => r.status === "pending")
  const resolvedReports = reports.filter((r) => r.status === "resolved")
  const dismissedReports = reports.filter((r) => r.status === "dismissed")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Button variant="outline" asChild className="mb-4 border-primary bg-transparent">
            <a href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Admin
            </a>
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Reports Management</h1>
          <p className="text-muted-foreground">Review and manage user-reported content</p>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="border border-primary">
            <TabsTrigger value="pending">Pending ({pendingReports.length})</TabsTrigger>
            <TabsTrigger value="resolved">Resolved ({resolvedReports.length})</TabsTrigger>
            <TabsTrigger value="dismissed">Dismissed ({dismissedReports.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Pending Reports</CardTitle>
                <CardDescription>Reports awaiting review</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingReports.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No pending reports</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ad Title</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Reported By</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingReports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">{report.ad_title}</TableCell>
                          <TableCell>{report.reason}</TableCell>
                          <TableCell>{report.reporter_email}</TableCell>
                          <TableCell>{new Date(report.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" asChild className="border-primary bg-transparent">
                                <a href={`/ad/${report.ad_id}`} target="_blank" rel="noreferrer">
                                  <Eye className="h-4 w-4 mr-1" />
                                  View Ad
                                </a>
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleResolveReport(report.id, "resolved")}
                                className="bg-green-600 hover:bg-green-700 text-white"
                              >
                                <Check className="h-4 w-4 mr-1" />
                                Resolve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleResolveReport(report.id, "dismissed")}
                                className="border-red-600 text-red-600 hover:bg-red-50"
                              >
                                <X className="h-4 w-4 mr-1" />
                                Dismiss
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resolved">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Resolved Reports</CardTitle>
                <CardDescription>Reports that have been addressed</CardDescription>
              </CardHeader>
              <CardContent>
                {resolvedReports.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No resolved reports</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ad Title</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Resolved Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {resolvedReports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">{report.ad_title}</TableCell>
                          <TableCell>{report.reason}</TableCell>
                          <TableCell>{new Date(report.updated_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dismissed">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Dismissed Reports</CardTitle>
                <CardDescription>Reports that were dismissed</CardDescription>
              </CardHeader>
              <CardContent>
                {dismissedReports.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No dismissed reports</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ad Title</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Dismissed Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {dismissedReports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell className="font-medium">{report.ad_title}</TableCell>
                          <TableCell>{report.reason}</TableCell>
                          <TableCell>{new Date(report.updated_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
