"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { US_STATES } from "@/lib/types"
import { sanitizeHtml, usdToBtc } from "@/lib/sanitize-html"
import { detectSpam } from "@/lib/spam-detection"

export type FieldConfig = {
  name: string
  label: string
  type: "text" | "textarea" | "select" | "number" | "email" | "tel" | "date" | "checkbox" | "radio"
  required?: boolean
  placeholder?: string
  options?: { value: string; label: string }[]
  min?: number
  max?: number
  rows?: number
}

export type SectionConfig = {
  section: string
  sectionLabel: string
  subcategories: { value: string; label: string }[]
  fields: FieldConfig[]
  showPrice?: boolean
  showAge?: boolean
  priceLabel?: string
}

type Props = {
  config: SectionConfig
}

export function SubmissionForm({ config }: Props) {
  const { user } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [spamWarning, setSpamWarning] = useState<{ isSpam: boolean; reasons: string[] } | null>(null)
  
  const [formData, setFormData] = useState<Record<string, any>>({
    title: "",
    subcategory: "",
    description: "",
    price: "",
    location: "",
    contactEmail: "",
    contactPhone: "",
    posterAge: "",
    address: "",
    adType: "free" as "free" | "sponsored",
    promoCode: "",
    images: [] as string[],
  })
  
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [appliedPromo, setAppliedPromo] = useState<{ 
    code: string; 
    discount_type: string; 
    discount_value: number;
  } | null>(null)
  const [promoError, setPromoError] = useState("")
  const [selectedCrypto, setSelectedCrypto] = useState<"BTC" | "ETH" | "USDC" | "USDT">("USDC")
  const [walletBalances, setWalletBalances] = useState<{ btc: number; eth: number; usdc: number; usdt: number } | null>(null)
  const [paymentError, setPaymentError] = useState("")

  const sponsoredAdPrice = 10

  useEffect(() => {
    setMounted(true)
    if (user) {
      setFormData(prev => ({ ...prev, contactEmail: user.email }))
      fetch("/api/wallet/balance")
        .then(res => res.json())
        .then(data => {
          if (data.balances) {
            setWalletBalances({
              btc: data.balances.btc || 0,
              eth: data.balances.eth || 0,
              usdc: data.balances.usdc || 0,
              usdt: data.balances.usdt || 0,
            })
          }
        })
        .catch(err => console.error("Failed to fetch wallet:", err))
    }
  }, [user])

  if (!mounted) return null

  if (!user) {
    if (typeof window !== "undefined") {
      router.push("/login")
    }
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Please log in to post an ad.</p>
        <a href="/login" style={{ color: "#0000EE" }}>Go to Login</a>
      </div>
    )
  }

  const handleApplyPromo = async () => {
    setPromoError("")
    try {
      const res = await fetch(`/api/promo-codes?code=${formData.promoCode.toUpperCase()}`)
      const data = await res.json()
      if (res.ok && data.valid) {
        setAppliedPromo({
          code: data.code,
          discount_type: data.discount_type,
          discount_value: data.discount_value,
        })
      } else {
        setAppliedPromo(null)
        setPromoError(data.error || "Invalid or inactive promo code")
      }
    } catch {
      setPromoError("Failed to validate promo code")
    }
  }

  const getFinalPrice = () => {
    if (formData.adType === "free") return { usd: 0, btc: 0 }
    if (!appliedPromo) return { usd: sponsoredAdPrice, btc: usdToBtc(sponsoredAdPrice) }

    let discountedPrice = sponsoredAdPrice
    if (appliedPromo.discount_type === "percentage" || appliedPromo.discount_type === "free") {
      discountedPrice = sponsoredAdPrice * (1 - appliedPromo.discount_value / 100)
    } else {
      discountedPrice = Math.max(0, sponsoredAdPrice - appliedPromo.discount_value)
    }
    return { usd: discountedPrice, btc: usdToBtc(discountedPrice) }
  }

  const finalPrice = getFinalPrice()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const combinedText = `${formData.title} ${formData.description}`
    const spamCheck = detectSpam(combinedText)

    if (spamCheck.isSpam) {
      setSpamWarning(spamCheck)
      const proceed = confirm(`Warning: Your ad may contain spam content:\n${spamCheck.reasons.join("\n")}\n\nProceed anyway?`)
      if (!proceed) return
    }

    if (formData.adType === "sponsored") {
      setShowPayment(true)
      return
    }

    await submitAd()
  }

  const handlePayment = async () => {
    setPaymentError("")
    setIsSubmitting(true)

    if (finalPrice.usd === 0) {
      await submitAd()
      return
    }

    if (!walletBalances) {
      setPaymentError("Unable to verify wallet balance")
      setIsSubmitting(false)
      return
    }

    const balanceKey = selectedCrypto.toLowerCase() as "btc" | "eth" | "usdc" | "usdt"
    const userBalance = walletBalances[balanceKey]
    const cryptoRates: Record<string, number> = { btc: 95000, eth: 3500, usdc: 1, usdt: 1 }
    const cryptoAmount = finalPrice.usd / cryptoRates[balanceKey]

    if (userBalance < cryptoAmount) {
      setPaymentError(`Insufficient ${selectedCrypto} balance.`)
      setIsSubmitting(false)
      return
    }

    try {
      const paymentRes = await fetch("/api/ads/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          adId: "pending",
          cryptoType: selectedCrypto,
          amountCrypto: cryptoAmount,
        }),
      })

      if (!paymentRes.ok) {
        const error = await paymentRes.json()
        setPaymentError(error.error || "Payment failed")
        setIsSubmitting(false)
        return
      }

      await submitAd()
    } catch (error) {
      console.error("Payment error:", error)
      setPaymentError("Payment failed. Please try again.")
      setIsSubmitting(false)
    }
  }

  const submitAd = async () => {
    setIsSubmitting(true)
    const sanitizedDescription = sanitizeHtml(formData.description)

    // Build extra fields from config
    const extraFields: Record<string, any> = {}
    for (const field of config.fields) {
      if (formData[field.name] !== undefined) {
        extraFields[field.name] = formData[field.name]
      }
    }

    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          title: formData.title,
          category: `${config.section}/${formData.subcategory}`,
          description: sanitizedDescription,
          price: formData.price ? parseFloat(formData.price) : null,
          priceInBtc: formData.price ? usdToBtc(parseFloat(formData.price)) : null,
          location: formData.location,
          posterAge: formData.posterAge ? parseInt(formData.posterAge) : null,
          address: formData.address || null,
          contactEmail: formData.contactEmail,
          contactPhone: formData.contactPhone || null,
          images: formData.images,
          adType: formData.adType,
          extraFields,
        }),
      })

      if (res.ok) {
        alert("Ad submitted successfully! It will be reviewed before going live.")
        router.push("/dashboard")
      } else {
        alert("Failed to submit ad. Please try again.")
      }
    } catch (error) {
      console.error("Submit error:", error)
      alert("Failed to submit ad. Please try again.")
    }

    setIsSubmitting(false)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length + imagePreviews.length > 6) {
      alert("Maximum 6 images allowed")
      return
    }

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setImagePreviews((prev) => [...prev, result])
        setFormData((prev) => ({ ...prev, images: [...prev.images, result] }))
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
    setFormData((prev) => ({ ...prev, images: prev.images.filter((_, i: number) => i !== index) }))
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #93C5FD",
    borderRadius: "4px",
    fontSize: "14px",
    outline: "none",
  }

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontWeight: 600,
    fontSize: "14px",
    marginBottom: "4px",
  }

  // Payment screen
  if (showPayment) {
    const cryptoRates: Record<string, number> = { btc: 95000, eth: 3500, usdc: 1, usdt: 1 }
    const cryptoOptions = [
      { key: "USDC", label: "USDC", rate: 1 },
      { key: "USDT", label: "USDT", rate: 1 },
      { key: "BTC", label: "Bitcoin", rate: 95000 },
      { key: "ETH", label: "Ethereum", rate: 3500 },
    ]
    const selectedCryptoAmount = finalPrice.usd / cryptoRates[selectedCrypto.toLowerCase()]
    const balanceKey = selectedCrypto.toLowerCase() as "btc" | "eth" | "usdc" | "usdt"
    const currentBalance = walletBalances?.[balanceKey] || 0
    const hasEnoughBalance = currentBalance >= selectedCryptoAmount

    return (
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "32px 16px" }}>
        <div style={{ border: "1px solid #93C5FD", borderRadius: "8px", background: "white", padding: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>Complete Payment</h2>
          <p style={{ color: "#666", fontSize: "14px", marginBottom: "24px" }}>Pay with crypto to post your {config.sectionLabel} ad</p>

          {paymentError && (
            <div style={{ background: "#FEE2E2", border: "1px solid #EF4444", borderRadius: "4px", padding: "12px", marginBottom: "16px", color: "#DC2626", fontSize: "14px" }}>
              {paymentError}
            </div>
          )}

          <div style={{ background: "#F0F7FF", padding: "16px", borderRadius: "8px", marginBottom: "16px" }}>
            <h3 style={{ fontWeight: 600, marginBottom: "12px" }}>Order Summary</h3>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "4px" }}>
              <span>Sponsored Ad - {config.sectionLabel}</span>
              <span>${sponsoredAdPrice.toFixed(2)}</span>
            </div>
            {appliedPromo && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "green", marginBottom: "4px" }}>
                <span>Promo: {appliedPromo.code}</span>
                <span>-${(sponsoredAdPrice - finalPrice.usd).toFixed(2)}</span>
              </div>
            )}
            <div style={{ borderTop: "1px solid #93C5FD", paddingTop: "8px", marginTop: "8px", display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <span>Total</span>
              <span>${finalPrice.usd.toFixed(2)}</span>
            </div>
          </div>

          {finalPrice.usd > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>Select Payment Method</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
                {cryptoOptions.map((crypto) => {
                  const amount = finalPrice.usd / crypto.rate
                  const balance = walletBalances?.[crypto.key.toLowerCase() as "btc" | "eth" | "usdc" | "usdt"] || 0
                  const canAfford = balance >= amount
                  return (
                    <button
                      key={crypto.key}
                      type="button"
                      onClick={() => setSelectedCrypto(crypto.key as "BTC" | "ETH" | "USDC" | "USDT")}
                      style={{
                        padding: "12px",
                        border: selectedCrypto === crypto.key ? "2px solid #6B7FA8" : "1px solid #93C5FD",
                        borderRadius: "8px",
                        background: selectedCrypto === crypto.key ? "#F0F7FF" : "white",
                        cursor: "pointer",
                        textAlign: "left",
                        opacity: canAfford ? 1 : 0.6,
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>{crypto.label}</div>
                      <div style={{ fontSize: "12px", color: "#666" }}>
                        {amount.toFixed(crypto.rate > 100 ? 6 : 2)} {crypto.key}
                      </div>
                      <div style={{ fontSize: "11px", color: canAfford ? "#059669" : "#DC2626", marginTop: "4px" }}>
                        Balance: {balance.toFixed(crypto.rate > 100 ? 6 : 2)}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={handlePayment}
              disabled={isSubmitting || (finalPrice.usd > 0 && !hasEnoughBalance)}
              style={{ 
                flex: 1, 
                padding: "10px", 
                background: (isSubmitting || (finalPrice.usd > 0 && !hasEnoughBalance)) ? "#9CA3AF" : "#6B7FA8", 
                color: "white", 
                border: "none", 
                borderRadius: "4px", 
                cursor: (isSubmitting || (finalPrice.usd > 0 && !hasEnoughBalance)) ? "not-allowed" : "pointer", 
                fontWeight: 600 
              }}
            >
              {isSubmitting ? "Processing..." : finalPrice.usd === 0 ? "Submit Free Ad" : `Pay & Submit`}
            </button>
            <button
              onClick={() => { setShowPayment(false); setPaymentError(""); }}
              style={{ padding: "10px 20px", background: "white", border: "1px solid #93C5FD", borderRadius: "4px", cursor: "pointer" }}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  const renderField = (field: FieldConfig) => {
    const value = formData[field.name] || ""
    
    switch (field.type) {
      case "textarea":
        return (
          <textarea
            required={field.required}
            value={value}
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            placeholder={field.placeholder}
            rows={field.rows || 4}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        )
      case "select":
        return (
          <select
            required={field.required}
            value={value}
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            style={inputStyle}
          >
            <option value="">{field.placeholder || "Select..."}</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        )
      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.checked })}
            style={{ width: "auto", marginRight: "8px" }}
          />
        )
      case "number":
        return (
          <input
            type="number"
            required={field.required}
            value={value}
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            placeholder={field.placeholder}
            min={field.min}
            max={field.max}
            style={inputStyle}
          />
        )
      default:
        return (
          <input
            type={field.type}
            required={field.required}
            value={value}
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            placeholder={field.placeholder}
            style={inputStyle}
          />
        )
    }
  }

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ border: "1px solid #93C5FD", borderRadius: "8px", background: "white", padding: "24px" }}>
        <div style={{ background: "#6B7FA8", color: "white", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: 700, margin: 0 }}>Post in {config.sectionLabel}</h2>
        </div>

        {spamWarning && spamWarning.isSpam && (
          <div style={{ background: "#FEF3C7", border: "1px solid #F59E0B", borderRadius: "4px", padding: "12px", marginBottom: "16px" }}>
            <strong>Spam Warning:</strong> {spamWarning.reasons.join(", ")}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Title *</label>
            <input
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter a descriptive title"
              style={inputStyle}
            />
          </div>

          {/* Subcategory */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Category *</label>
            <select
              required
              value={formData.subcategory}
              onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
              style={inputStyle}
            >
              <option value="">Select a category</option>
              {config.subcategories.map((cat) => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          {/* Section-specific fields */}
          {config.fields.map((field) => (
            <div key={field.name} style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>
                {field.label} {field.required && "*"}
              </label>
              {renderField(field)}
            </div>
          ))}

          {/* Description */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Description *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide details about your listing"
              rows={6}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Price */}
          {config.showPrice !== false && (
            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>{config.priceLabel || "Price"} (USD)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                min="0"
                step="0.01"
                style={inputStyle}
              />
            </div>
          )}

          {/* Poster Age - for dating section */}
          {config.showAge && (
            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Your Age *</label>
              <input
                type="number"
                required
                value={formData.posterAge}
                onChange={(e) => setFormData({ ...formData, posterAge: e.target.value })}
                placeholder="Must be 18+"
                min="18"
                max="99"
                style={inputStyle}
              />
            </div>
          )}

          {/* Location */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Location *</label>
            <select
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              style={inputStyle}
            >
              <option value="">Select state/region</option>
              {US_STATES.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          {/* Address */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Address / Neighborhood</label>
            <input
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Optional - City, neighborhood, or cross streets"
              style={inputStyle}
            />
          </div>

          {/* Contact Info */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                required
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                type="tel"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                placeholder="Optional"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Images */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Images (Max 6)</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              style={inputStyle}
            />
            {imagePreviews.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginTop: "8px" }}>
                {imagePreviews.map((preview, index) => (
                  <div key={index} style={{ position: "relative" }}>
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      style={{ width: "100%", height: "80px", objectFit: "cover", borderRadius: "4px", border: "1px solid #93C5FD" }}
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      style={{
                        position: "absolute", top: "2px", right: "2px",
                        background: "red", color: "white", border: "none",
                        borderRadius: "50%", width: "20px", height: "20px",
                        cursor: "pointer", fontSize: "12px"
                      }}
                    >
                      X
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Ad Type */}
          <div style={{ marginBottom: "16px", padding: "16px", background: "#F0F7FF", borderRadius: "8px" }}>
            <label style={labelStyle}>Listing Type</label>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="adType"
                  checked={formData.adType === "free"}
                  onChange={() => setFormData({ ...formData, adType: "free" })}
                  style={{ marginRight: "8px" }}
                />
                <span>Free Listing</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="adType"
                  checked={formData.adType === "sponsored"}
                  onChange={() => setFormData({ ...formData, adType: "sponsored" })}
                  style={{ marginRight: "8px" }}
                />
                <span>Sponsored ($10) - Featured placement</span>
              </label>
            </div>
          </div>

          {/* Promo Code */}
          {formData.adType === "sponsored" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Promo Code</label>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  value={formData.promoCode}
                  onChange={(e) => setFormData({ ...formData, promoCode: e.target.value })}
                  placeholder="Enter promo code"
                  style={{ ...inputStyle, flex: 1 }}
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  style={{ padding: "8px 16px", background: "#6B7FA8", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                >
                  Apply
                </button>
              </div>
              {promoError && <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>{promoError}</p>}
              {appliedPromo && (
                <p style={{ color: "green", fontSize: "12px", marginTop: "4px" }}>
                  Promo applied: {appliedPromo.discount_type === "free" ? "FREE" : `${appliedPromo.discount_value}% off`}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "12px",
              background: isSubmitting ? "#9CA3AF" : "#6B7FA8",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Submitting..." : formData.adType === "sponsored" ? "Continue to Payment" : "Submit Listing"}
          </button>
        </form>
      </div>
    </div>
  )
}
