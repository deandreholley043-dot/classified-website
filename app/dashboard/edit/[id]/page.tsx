"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sanitizeHtml } from "@/lib/sanitize-html"
import { US_STATES } from "@/lib/constants"
import type { Ad } from "@/lib/types"

export default function EditAdPage() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const adId = params.id as string

  const [ad, setAd] = useState<Ad | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    location: "",
    contactEmail: "",
    contactPhone: "",
  })

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    fetch(`/api/ads/${adId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.userId !== user.id) {
          router.push("/dashboard")
          return
        }
        setAd(data)
        setFormData({
          title: data.title,
          category: data.category,
          description: data.description,
          price: data.price?.toString() || "",
          location: data.location,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone || "",
        })
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Failed to fetch ad:", error)
        setLoading(false)
      })
  }, [user, router, adId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const sanitizedDescription = sanitizeHtml(formData.description)

      const response = await fetch(`/api/ads/${adId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          category: formData.category,
          description: sanitizedDescription,
          price: formData.price ? Number.parseFloat(formData.price) : null,
          location: formData.location,
          contactEmail: formData.contactEmail,
          contactPhone: formData.contactPhone,
          status: "pending", // Resubmit for approval after edit
        }),
      })

      if (response.ok) {
        router.push("/dashboard")
      } else {
        alert("Failed to update ad")
      }
    } catch (error) {
      console.error("[v0] Failed to update ad:", error)
      alert("Failed to update ad")
    } finally {
      setSubmitting(false)
    }
  }

  if (!user || loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!ad) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Ad not found</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Edit Ad</h1>

        <Card className="border-primary">
          <CardHeader>
            <CardTitle>Update Your Listing</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="border-primary"
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="border-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jobs">Jobs</SelectItem>
                    <SelectItem value="marketplace">Marketplace</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="vehicles">Vehicles</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={8}
                  required
                  className="border-primary"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  HTML formatting allowed. Hyperlinks will be automatically removed.
                </p>
              </div>

              <div>
                <Label htmlFor="price">Price (USD)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="border-primary"
                />
              </div>

              <div>
                <Label htmlFor="location">Location (State) *</Label>
                <Select
                  value={formData.location}
                  onValueChange={(value) => setFormData({ ...formData, location: value })}
                >
                  <SelectTrigger className="border-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {US_STATES.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="contactEmail">Contact Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  required
                  className="border-primary"
                />
              </div>

              <div>
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  className="border-primary"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {submitting ? "Updating..." : "Update Ad"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                  className="border-primary bg-transparent"
                >
                  Cancel
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                * Your ad will be resubmitted for admin approval after updating.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
