"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface BlockedIP {
  id: number
  ip_address: string
  reason: string
  blocked_at: string
  blocked_by_email: string
  blocked_by_username: string
}

export default function BlockedIPsPage() {
  const [blockedIps, setBlockedIps] = useState<BlockedIP[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newIp, setNewIp] = useState("")
  const [reason, setReason] = useState("")

  useEffect(() => {
    fetchBlockedIps()
  }, [])

  const fetchBlockedIps = async () => {
    try {
      const response = await fetch("/api/admin/blocked-ips")
      const data = await response.json()
      setBlockedIps(data.blockedIps || [])
    } catch (error) {
      console.error("Error fetching blocked IPs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBlockIp = async () => {
    if (!newIp) return

    try {
      const response = await fetch("/api/admin/blocked-ips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ipAddress: newIp, reason }),
      })

      if (response.ok) {
        setIsDialogOpen(false)
        setNewIp("")
        setReason("")
        fetchBlockedIps()
      } else {
        const data = await response.json()
        alert(data.error || "Failed to block IP")
      }
    } catch (error) {
      console.error("Error blocking IP:", error)
      alert("Failed to block IP")
    }
  }

  const handleUnblockIp = async (ipAddress: string) => {
    if (!confirm(`Are you sure you want to unblock ${ipAddress}?`)) return

    try {
      const response = await fetch(`/api/admin/blocked-ips/${encodeURIComponent(ipAddress)}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchBlockedIps()
      } else {
        alert("Failed to unblock IP")
      }
    } catch (error) {
      console.error("Error unblocking IP:", error)
      alert("Failed to unblock IP")
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Blocked IP Addresses</h1>
          <p className="text-muted-foreground">Manage blocked IP addresses to prevent spam and abuse</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="border-2 border-primary">Block New IP</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Block IP Address</DialogTitle>
              <DialogDescription>Enter the IP address you want to block and provide a reason</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="ip">IP Address</Label>
                <Input
                  id="ip"
                  placeholder="192.168.1.1"
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  className="border-2 border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <Label htmlFor="reason">Reason</Label>
                <Textarea
                  id="reason"
                  placeholder="Spam, abuse, etc."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="border-2 border-primary/20 focus:border-primary"
                />
              </div>
              <Button onClick={handleBlockIp} className="w-full border-2 border-primary">
                Block IP Address
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle>Blocked IPs ({blockedIps.length})</CardTitle>
          <CardDescription>List of all blocked IP addresses</CardDescription>
        </CardHeader>
        <CardContent>
          {blockedIps.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No blocked IP addresses</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Blocked By</TableHead>
                  <TableHead>Blocked At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blockedIps.map((ip) => (
                  <TableRow key={ip.id}>
                    <TableCell className="font-mono">{ip.ip_address}</TableCell>
                    <TableCell>{ip.reason}</TableCell>
                    <TableCell>{ip.blocked_by_username || ip.blocked_by_email}</TableCell>
                    <TableCell>{new Date(ip.blocked_at).toLocaleString()}</TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUnblockIp(ip.ip_address)}
                        className="border-2 border-primary/20"
                      >
                        Unblock
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
