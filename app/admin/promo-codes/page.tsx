"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

type PromoCodeExtended = {
  id: string
  code: string
  discountType: "percentage" | "fixed" | "free"
  discountPercentage?: number
  discountValue?: number
  active: boolean
  usageLimit: number
  usageCount: number
  postsPerDay?: number | null
  postsPerWeek?: number | null
  postsPerMonth?: number | null
  expiresAt?: string | null
  createdAt?: string
}

export default function AdminPromoCodesPage() {
  const { toast } = useToast()
  const [promoCodes, setPromoCodes] = useState<PromoCodeExtended[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    code: "",
    discountType: "percentage" as "percentage" | "fixed" | "free",
    discountPercentage: 10,
    discountAmount: 5,
    usageLimit: 100,
    postsPerDay: "",
    postsPerWeek: "",
    postsPerMonth: "",
    expiresAt: "",
  })

  useEffect(() => {
    fetchPromoCodes()
  }, [])

  const fetchPromoCodes = async () => {
    try {
      const response = await fetch("/api/promo-codes")
      if (response.ok) {
        const data = await response.json()
        setPromoCodes(data)
      }
    } catch (error) {
      console.error("[v0] Error fetching promo codes:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      const payload = {
        code: formData.code,
        discountType: formData.discountType,
        discountPercentage: formData.discountType === "percentage" ? formData.discountPercentage : 0,
        discountValue: formData.discountType === "fixed" ? formData.discountAmount : formData.discountPercentage,
        usageLimit: formData.usageLimit,
        postsPerDay: formData.postsPerDay ? parseInt(formData.postsPerDay) : null,
        postsPerWeek: formData.postsPerWeek ? parseInt(formData.postsPerWeek) : null,
        postsPerMonth: formData.postsPerMonth ? parseInt(formData.postsPerMonth) : null,
        expiresAt: formData.expiresAt || null,
      }

      const response = await fetch("/api/promo-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Promo code created successfully",
        })
        setShowForm(false)
        setFormData({
          code: "",
          discountType: "percentage",
          discountPercentage: 10,
          discountAmount: 5,
          usageLimit: 100,
          postsPerDay: "",
          postsPerWeek: "",
          postsPerMonth: "",
          expiresAt: "",
        })
        fetchPromoCodes()
      }
    } catch (error) {
      console.error("[v0] Error creating promo code:", error)
      toast({
        title: "Error",
        description: "Failed to create promo code",
        variant: "destructive",
      })
    }
  }

  const handleToggle = async (id: string, active: boolean) => {
    try {
      const response = await fetch(`/api/promo-codes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !active }),
      })

      if (response.ok) {
        fetchPromoCodes()
      }
    } catch (error) {
      console.error("[v0] Error toggling promo code:", error)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Promo Codes</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Cancel" : "Create Promo Code"}</Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Create New Promo Code</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="SUMMER2024"
              />
            </div>

            <div>
              <Label htmlFor="discount-type">Discount Type</Label>
              <Select
                value={formData.discountType}
                onValueChange={(value: "percentage" | "fixed" | "free") => setFormData({ ...formData, discountType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free (100% off)</SelectItem>
                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                  <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.discountType === "percentage" && (
              <div>
                <Label htmlFor="discount-percentage">Discount Percentage</Label>
                <Input
                  id="discount-percentage"
                  type="number"
                  min="1"
                  max="100"
                  value={formData.discountPercentage}
                  onChange={(e) => setFormData({ ...formData, discountPercentage: Number.parseInt(e.target.value) })}
                />
              </div>
            )}

            {formData.discountType === "fixed" && (
              <div>
                <Label htmlFor="discount-amount">Discount Amount (USD)</Label>
                <Input
                  id="discount-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.discountAmount}
                  onChange={(e) => setFormData({ ...formData, discountAmount: Number.parseFloat(e.target.value) })}
                />
              </div>
            )}

            <div>
              <Label htmlFor="usage-limit">Total Usage Limit</Label>
              <Input
                id="usage-limit"
                type="number"
                min="1"
                value={formData.usageLimit}
                onChange={(e) => setFormData({ ...formData, usageLimit: Number.parseInt(e.target.value) })}
              />
            </div>

            <div className="border-t pt-4 mt-4">
              <h4 className="font-semibold mb-3">Post Limits (Optional)</h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="posts-per-day">Posts / Day</Label>
                  <Input
                    id="posts-per-day"
                    type="number"
                    min="0"
                    placeholder="Unlimited"
                    value={formData.postsPerDay}
                    onChange={(e) => setFormData({ ...formData, postsPerDay: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="posts-per-week">Posts / Week</Label>
                  <Input
                    id="posts-per-week"
                    type="number"
                    min="0"
                    placeholder="Unlimited"
                    value={formData.postsPerWeek}
                    onChange={(e) => setFormData({ ...formData, postsPerWeek: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="posts-per-month">Posts / Month</Label>
                  <Input
                    id="posts-per-month"
                    type="number"
                    min="0"
                    placeholder="Unlimited"
                    value={formData.postsPerMonth}
                    onChange={(e) => setFormData({ ...formData, postsPerMonth: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="expires-at">Expiration Date (Optional)</Label>
              <Input
                id="expires-at"
                type="datetime-local"
                value={formData.expiresAt}
                onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
              />
            </div>

            <Button onClick={handleCreate} className="w-full">
              Create Promo Code
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Post Limits</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {promoCodes.map((promo) => (
                <TableRow key={promo.id}>
                  <TableCell className="font-mono font-bold">{promo.code}</TableCell>
                  <TableCell>
                    <Badge variant={promo.discountType === "free" ? "default" : "secondary"}>
                      {promo.discountType === "free" ? "FREE" : promo.discountType === "percentage" ? "%" : "$"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {promo.discountType === "free" 
                      ? "100% off" 
                      : promo.discountType === "percentage" 
                        ? `${promo.discountValue || promo.discountPercentage}%` 
                        : `$${promo.discountValue}`}
                  </TableCell>
                  <TableCell className="text-xs">
                    {promo.postsPerDay || promo.postsPerWeek || promo.postsPerMonth ? (
                      <div>
                        {promo.postsPerDay && <div>{promo.postsPerDay}/day</div>}
                        {promo.postsPerWeek && <div>{promo.postsPerWeek}/week</div>}
                        {promo.postsPerMonth && <div>{promo.postsPerMonth}/mo</div>}
                      </div>
                    ) : (
                      <span className="text-gray-400">Unlimited</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {promo.usageCount} / {promo.usageLimit}
                  </TableCell>
                  <TableCell className="text-xs">
                    {promo.expiresAt 
                      ? new Date(promo.expiresAt).toLocaleDateString() 
                      : <span className="text-gray-400">Never</span>}
                  </TableCell>
                  <TableCell>
                    <Badge variant={promo.active ? "default" : "secondary"}>
                      {promo.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" onClick={() => handleToggle(promo.id, promo.active)}>
                      {promo.active ? "Deactivate" : "Activate"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
