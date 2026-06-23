"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

export default function AdminPricingPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    freeAdEnabled: true,
    sponsoredAdPriceUsd: 10,
    sponsoredAdPriceBtc: null as number | null,
    sponsoredAdPriceEth: null as number | null,
    sponsoredAdPriceUsdc: null as number | null,
    sponsoredAdPriceUsdt: null as number | null,
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/admin/pricing")
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error("[v0] Error fetching pricing:", error)
      toast({
        title: "Error",
        description: "Failed to load pricing settings",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch("/api/admin/pricing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Pricing settings updated successfully",
        })
      } else {
        throw new Error("Failed to update")
      }
    } catch (error) {
      console.error("[v0] Error saving pricing:", error)
      toast({
        title: "Error",
        description: "Failed to update pricing settings",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Pricing Management</h1>

      <Card>
        <CardHeader>
          <CardTitle>Ad Posting Prices</CardTitle>
          <CardDescription>Set the prices for sponsored ads in different cryptocurrencies</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="free-ads">Enable Free Ads</Label>
              <p className="text-sm text-muted-foreground">Allow users to post free classified ads</p>
            </div>
            <Switch
              id="free-ads"
              checked={settings.freeAdEnabled}
              onCheckedChange={(checked) => setSettings({ ...settings, freeAdEnabled: checked })}
            />
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Sponsored Ad Prices</h3>

            <div className="grid gap-4">
              <div>
                <Label htmlFor="price-usd">Price in USD (Base)</Label>
                <Input
                  id="price-usd"
                  type="number"
                  step="0.01"
                  value={settings.sponsoredAdPriceUsd}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sponsoredAdPriceUsd: Number.parseFloat(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <Label htmlFor="price-btc">Price in BTC (Optional)</Label>
                <Input
                  id="price-btc"
                  type="number"
                  step="0.00000001"
                  placeholder="Leave empty to calculate from USD"
                  value={settings.sponsoredAdPriceBtc || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sponsoredAdPriceBtc: e.target.value ? Number.parseFloat(e.target.value) : null,
                    })
                  }
                />
              </div>

              <div>
                <Label htmlFor="price-eth">Price in ETH (Optional)</Label>
                <Input
                  id="price-eth"
                  type="number"
                  step="0.00000001"
                  placeholder="Leave empty to calculate from USD"
                  value={settings.sponsoredAdPriceEth || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sponsoredAdPriceEth: e.target.value ? Number.parseFloat(e.target.value) : null,
                    })
                  }
                />
              </div>

              <div>
                <Label htmlFor="price-usdc">Price in USDC (Optional)</Label>
                <Input
                  id="price-usdc"
                  type="number"
                  step="0.01"
                  placeholder="Leave empty to calculate from USD"
                  value={settings.sponsoredAdPriceUsdc || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sponsoredAdPriceUsdc: e.target.value ? Number.parseFloat(e.target.value) : null,
                    })
                  }
                />
              </div>

              <div>
                <Label htmlFor="price-usdt">Price in USDT (Optional)</Label>
                <Input
                  id="price-usdt"
                  type="number"
                  step="0.01"
                  placeholder="Leave empty to calculate from USD"
                  value={settings.sponsoredAdPriceUsdt || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sponsoredAdPriceUsdt: e.target.value ? Number.parseFloat(e.target.value) : null,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? "Saving..." : "Save Pricing Settings"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
