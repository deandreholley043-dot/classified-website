"use client"

import { useState, useEffect, useCallback } from "react"

// Money Maker Tracker - Isolated Revenue Tracking Dashboard
// Completely separate from existing analytics systems

type DashboardData = {
  month: string
  goal: number
  currentRevenue: number
  remaining: number
  percentage: number
  daysInMonth: number
  currentDay: number
  daysRemaining: number
  dailyAverageNeeded: number
  status: "on_track" | "warning" | "behind"
}

type CategoryData = {
  id: string
  category: string
  amount: number
  transaction_count: number
  percentage: number
}

type DailyStat = {
  id: string
  date: string
  revenue: number
  new_users: number
  new_paid_users: number
  new_listings: number
  bumped_listings: number
  featured_ads: number
  sponsored_ads: number
  credits_purchased: number
  admin_notes: string | null
}

type Projection = {
  currentRevenue: number
  projectedRevenue: number
  goal: number
  willHitGoal: boolean
  revenuePerDayNeeded: number
  avgDailyRevenue: number
  daysRemaining: number
  projectionStatus: "ahead" | "on_track" | "behind"
}

type KeyMetrics = {
  totalUsers: number
  payingUsers: number
  freeUsers: number
  conversionRate: number
  arpu: number
  revenuePerListing: number
  avgOrderValue: number
  totalRevenue: number
  activeListings: number
  paidListings: number
}

type CalculatorData = {
  goal: number
  currentRevenue: number
  remaining: number
  calculations: Array<{ label: string; price: number; needed: number }>
  currentPaidUsers: number
  currentListings: number
}

const CATEGORY_LABELS: Record<string, string> = {
  membership_subscriptions: "Membership Subscriptions",
  paid_listings: "Paid Listings/Posts",
  featured_listings: "Featured Listings",
  bumped_listings: "Bumped Listings",
  sponsored_ads: "Sponsored Ads",
  agency_accounts: "Agency Accounts",
  provider_accounts: "Provider Accounts",
  banner_ads: "Banner Ads",
  verification_fees: "Verification Fees",
  addons_upgrades: "Add-ons & Upgrades",
  manual_adjustment: "Manual Adjustments",
}

export default function MoneyMakerPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "daily" | "categories" | "projections" | "metrics" | "calculator" | "settings">("overview")
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().toISOString().slice(0, 7))
  const [loading, setLoading] = useState(true)
  
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [categories, setCategories] = useState<CategoryData[]>([])
  const [dailyStats, setDailyStats] = useState<DailyStat[]>([])
  const [projection, setProjection] = useState<Projection | null>(null)
  const [metrics, setMetrics] = useState<KeyMetrics | null>(null)
  const [calculator, setCalculator] = useState<CalculatorData | null>(null)

  // Settings state
  const [newGoal, setNewGoal] = useState("")
  const [adjustmentAmount, setAdjustmentAmount] = useState("")
  const [adjustmentReason, setAdjustmentReason] = useState("")
  const [noteDate, setNoteDate] = useState("")
  const [noteText, setNoteText] = useState("")

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const [dashRes, catRes, dailyRes, projRes, metRes, calcRes] = await Promise.all([
        fetch(`/api/admin/money-maker?action=dashboard&month=${selectedMonth}`),
        fetch(`/api/admin/money-maker?action=categories&month=${selectedMonth}`),
        fetch(`/api/admin/money-maker?action=daily&month=${selectedMonth}`),
        fetch(`/api/admin/money-maker?action=projections&month=${selectedMonth}`),
        fetch(`/api/admin/money-maker?action=metrics`),
        fetch(`/api/admin/money-maker?action=calculator&month=${selectedMonth}`),
      ])

      const [dashData, catData, dailyData, projData, metData, calcData] = await Promise.all([
        dashRes.json(),
        catRes.json(),
        dailyRes.json(),
        projRes.json(),
        metRes.json(),
        calcRes.json(),
      ])

      setDashboard(dashData)
      setCategories(catData.categories || [])
      setDailyStats(dailyData.dailyStats || [])
      setProjection(projData)
      setMetrics(metData)
      setCalculator(calcData)
      setNewGoal(String(dashData.goal || 6000))
    } catch (error) {
      console.error("[MoneyMaker] Fetch error:", error)
    } finally {
      setLoading(false)
    }
  }, [selectedMonth])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleUpdateGoal = async () => {
    const goal = parseFloat(newGoal)
    if (isNaN(goal) || goal <= 0) return alert("Invalid goal amount")
    
    await fetch("/api/admin/money-maker", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_goal", goal }),
    })
    fetchData()
  }

  const handleAddAdjustment = async () => {
    const amount = parseFloat(adjustmentAmount)
    if (isNaN(amount)) return alert("Invalid amount")
    if (!adjustmentReason.trim()) return alert("Reason required")
    
    await fetch("/api/admin/money-maker", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        action: "add_adjustment", 
        month: selectedMonth, 
        amount, 
        reason: adjustmentReason 
      }),
    })
    setAdjustmentAmount("")
    setAdjustmentReason("")
    fetchData()
  }

  const handleAddNote = async () => {
    if (!noteDate || !noteText.trim()) return alert("Date and note required")
    
    await fetch("/api/admin/money-maker", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add_note", date: noteDate, note: noteText }),
    })
    setNoteDate("")
    setNoteText("")
    fetchData()
  }

  const handleResetMonth = async () => {
    if (!confirm(`Are you sure you want to reset all data for ${selectedMonth}? This cannot be undone.`)) return
    
    await fetch("/api/admin/money-maker", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset_month", month: selectedMonth }),
    })
    fetchData()
  }

  const handleExportCSV = async (type: string) => {
    const res = await fetch("/api/admin/money-maker", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "export_csv", month: selectedMonth, type }),
    })
    const { csv, filename } = await res.json()
    
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on_track":
      case "ahead":
        return { bg: "#10B981", text: "#ECFDF5", border: "#059669" }
      case "warning":
        return { bg: "#F59E0B", text: "#FFFBEB", border: "#D97706" }
      case "behind":
        return { bg: "#EF4444", text: "#FEF2F2", border: "#DC2626" }
      default:
        return { bg: "#6B7280", text: "#F9FAFB", border: "#4B5563" }
    }
  }

  const formatCurrency = (amount: number) => `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  if (loading) {
    return (
      <div style={{ padding: "32px", textAlign: "center" }}>
        <div style={{ fontSize: "18px", color: "#6B7280" }}>Loading Money Maker Tracker...</div>
      </div>
    )
  }

  return (
    <div style={{ padding: "24px", maxWidth: "1400px", margin: "0 auto", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Header */}
      <div style={{ marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#111827", margin: 0 }}>Money Maker Tracker</h1>
          <p style={{ color: "#6B7280", margin: "4px 0 0 0" }}>Track your marketplace revenue progress</p>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <label style={{ fontSize: "14px", color: "#374151" }}>Month:</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={{ padding: "8px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
          />
          <a href="/admin" style={{ padding: "8px 16px", background: "#6B7FA8", color: "white", borderRadius: "6px", textDecoration: "none", fontSize: "14px" }}>
            Back to Admin
          </a>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "24px", borderBottom: "1px solid #E5E7EB", paddingBottom: "4px", flexWrap: "wrap" }}>
        {[
          { key: "overview", label: "Overview" },
          { key: "daily", label: "Daily Stats" },
          { key: "categories", label: "Revenue Sources" },
          { key: "projections", label: "Projections" },
          { key: "metrics", label: "Key Metrics" },
          { key: "calculator", label: "Calculator" },
          { key: "settings", label: "Settings" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            style={{
              padding: "10px 16px",
              background: activeTab === tab.key ? "#6B7FA8" : "transparent",
              color: activeTab === tab.key ? "white" : "#4B5563",
              border: "none",
              borderRadius: "6px 6px 0 0",
              cursor: "pointer",
              fontWeight: activeTab === tab.key ? "600" : "400",
              fontSize: "14px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && dashboard && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {/* Main Progress Card */}
          <div style={{ gridColumn: "span 2", background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
              <div>
                <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: 0 }}>Monthly Revenue Progress</h2>
                <p style={{ color: "#6B7280", margin: "4px 0 0 0", fontSize: "14px" }}>{selectedMonth}</p>
              </div>
              <div style={{
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                background: getStatusColor(dashboard.status).bg,
                color: "white",
              }}>
                {dashboard.status === "on_track" ? "On Track" : dashboard.status === "warning" ? "Warning" : "Behind"}
              </div>
            </div>

            {/* Big Numbers */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "16px" }}>
              <span style={{ fontSize: "48px", fontWeight: "700", color: "#111827" }}>{formatCurrency(dashboard.currentRevenue)}</span>
              <span style={{ fontSize: "24px", color: "#9CA3AF" }}>/ {formatCurrency(dashboard.goal)}</span>
            </div>

            {/* Progress Bar */}
            <div style={{ background: "#E5E7EB", borderRadius: "8px", height: "24px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{
                width: `${dashboard.percentage}%`,
                height: "100%",
                background: dashboard.status === "on_track" ? "#10B981" : dashboard.status === "warning" ? "#F59E0B" : "#EF4444",
                borderRadius: "8px",
                transition: "width 0.5s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <span style={{ color: "white", fontWeight: "600", fontSize: "12px" }}>{dashboard.percentage}%</span>
              </div>
            </div>

            {/* Stats Row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
              <div style={{ textAlign: "center", padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#DC2626" }}>{formatCurrency(dashboard.remaining)}</div>
                <div style={{ fontSize: "12px", color: "#6B7280" }}>Remaining</div>
              </div>
              <div style={{ textAlign: "center", padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#7C3AED" }}>{formatCurrency(dashboard.dailyAverageNeeded)}</div>
                <div style={{ fontSize: "12px", color: "#6B7280" }}>Needed/Day</div>
              </div>
              <div style={{ textAlign: "center", padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#2563EB" }}>{dashboard.daysRemaining}</div>
                <div style={{ fontSize: "12px", color: "#6B7280" }}>Days Left</div>
              </div>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div style={{ background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)", borderRadius: "12px", padding: "20px", color: "white" }}>
            <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>Day {dashboard.currentDay} of {dashboard.daysInMonth}</div>
            <div style={{ fontSize: "32px", fontWeight: "700" }}>{Math.round((dashboard.currentDay / dashboard.daysInMonth) * 100)}%</div>
            <div style={{ fontSize: "12px", opacity: 0.8 }}>Month Progress</div>
          </div>

          <div style={{ background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)", borderRadius: "12px", padding: "20px", color: "white" }}>
            <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>Average Daily</div>
            <div style={{ fontSize: "32px", fontWeight: "700" }}>{formatCurrency(dashboard.currentRevenue / Math.max(1, dashboard.currentDay))}</div>
            <div style={{ fontSize: "12px", opacity: 0.8 }}>So Far This Month</div>
          </div>
        </div>
      )}

      {/* Daily Stats Tab */}
      {activeTab === "daily" && (
        <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: 0 }}>Daily Revenue Table</h2>
            <button
              onClick={() => handleExportCSV("daily")}
              style={{ padding: "8px 16px", background: "#10B981", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}
            >
              Export CSV
            </button>
          </div>
          
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#F9FAFB" }}>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Date</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Revenue</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>New Users</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Paid Users</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Listings</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Bumped</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Featured</th>
                  <th style={{ padding: "12px", textAlign: "right", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Sponsored</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #E5E7EB", fontWeight: "600" }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {dailyStats.map((stat) => (
                  <tr key={stat.id} style={{ borderBottom: "1px solid #E5E7EB" }}>
                    <td style={{ padding: "12px" }}>{stat.date}</td>
                    <td style={{ padding: "12px", textAlign: "right", fontWeight: "600", color: "#10B981" }}>{formatCurrency(stat.revenue)}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.new_users}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.new_paid_users}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.new_listings}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.bumped_listings}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.featured_ads}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{stat.sponsored_ads}</td>
                    <td style={{ padding: "12px", fontSize: "12px", color: "#6B7280" }}>{stat.admin_notes || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Revenue Sources Tab */}
      {activeTab === "categories" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "20px" }}>
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: 0 }}>Revenue by Category</h2>
              <button
                onClick={() => handleExportCSV("categories")}
                style={{ padding: "8px 16px", background: "#10B981", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}
              >
                Export CSV
              </button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {categories.map((cat, i) => (
                <div key={cat.id} style={{ padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontWeight: "500", color: "#374151" }}>{CATEGORY_LABELS[cat.category] || cat.category}</span>
                    <span style={{ fontWeight: "600", color: "#111827" }}>{formatCurrency(cat.amount)}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ flex: 1, height: "8px", background: "#E5E7EB", borderRadius: "4px", overflow: "hidden" }}>
                      <div style={{
                        width: `${cat.percentage}%`,
                        height: "100%",
                        background: `hsl(${220 + i * 25}, 70%, 50%)`,
                        borderRadius: "4px",
                      }} />
                    </div>
                    <span style={{ fontSize: "12px", color: "#6B7280", minWidth: "40px" }}>{cat.percentage}%</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "4px" }}>{cat.transaction_count} transactions</div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Totals Summary */}
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: "0 0 20px 0" }}>Category Summary</h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ padding: "16px", background: "linear-gradient(135deg, #10B981 0%, #059669 100%)", borderRadius: "8px", color: "white" }}>
                <div style={{ fontSize: "14px", opacity: 0.9 }}>Total Category Revenue</div>
                <div style={{ fontSize: "32px", fontWeight: "700" }}>{formatCurrency(categories.reduce((s, c) => s + c.amount, 0))}</div>
              </div>
              
              <div style={{ padding: "16px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "14px", color: "#6B7280" }}>Total Transactions</div>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#111827" }}>{categories.reduce((s, c) => s + c.transaction_count, 0)}</div>
              </div>

              <div style={{ padding: "16px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "14px", color: "#6B7280" }}>Top Revenue Source</div>
                <div style={{ fontSize: "18px", fontWeight: "600", color: "#111827" }}>
                  {categories[0] ? CATEGORY_LABELS[categories[0].category] || categories[0].category : "N/A"}
                </div>
                <div style={{ fontSize: "14px", color: "#10B981" }}>
                  {categories[0] ? formatCurrency(categories[0].amount) : "$0.00"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Projections Tab */}
      {activeTab === "projections" && projection && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          <div style={{ gridColumn: "span 2", background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: 0 }}>Monthly Projection</h2>
              <div style={{
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                background: getStatusColor(projection.projectionStatus).bg,
                color: "white",
              }}>
                {projection.projectionStatus === "ahead" ? "Ahead" : projection.projectionStatus === "on_track" ? "On Track" : "Behind"}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
              <div>
                <div style={{ fontSize: "14px", color: "#6B7280", marginBottom: "4px" }}>Projected Monthly Revenue</div>
                <div style={{ fontSize: "36px", fontWeight: "700", color: projection.willHitGoal ? "#10B981" : "#EF4444" }}>
                  {formatCurrency(projection.projectedRevenue)}
                </div>
                <div style={{ fontSize: "14px", color: "#6B7280" }}>
                  {projection.willHitGoal ? "On pace to hit goal!" : `${formatCurrency(projection.goal - projection.projectedRevenue)} short of goal`}
                </div>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                  <div style={{ fontSize: "12px", color: "#6B7280" }}>Avg Daily Revenue</div>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>{formatCurrency(projection.avgDailyRevenue)}</div>
                </div>
                <div style={{ padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                  <div style={{ fontSize: "12px", color: "#6B7280" }}>Needed Per Day</div>
                  <div style={{ fontSize: "20px", fontWeight: "600", color: "#DC2626" }}>{formatCurrency(projection.revenuePerDayNeeded)}</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: projection.willHitGoal ? "linear-gradient(135deg, #10B981 0%, #059669 100%)" : "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)", borderRadius: "12px", padding: "24px", color: "white", textAlign: "center" }}>
            <div style={{ fontSize: "64px", marginBottom: "8px" }}>{projection.willHitGoal ? "✓" : "!"}</div>
            <div style={{ fontSize: "20px", fontWeight: "600" }}>{projection.willHitGoal ? "Goal Achievable" : "Goal at Risk"}</div>
            <div style={{ fontSize: "14px", opacity: 0.9, marginTop: "8px" }}>
              {projection.daysRemaining} days remaining
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics Tab */}
      {activeTab === "metrics" && metrics && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          {[
            { label: "Total Users", value: metrics.totalUsers, color: "#2563EB" },
            { label: "Paying Users", value: metrics.payingUsers, color: "#10B981" },
            { label: "Free Users", value: metrics.freeUsers, color: "#6B7280" },
            { label: "Conversion Rate", value: `${metrics.conversionRate}%`, color: "#7C3AED" },
            { label: "ARPU", value: formatCurrency(metrics.arpu), color: "#F59E0B" },
            { label: "Revenue/Listing", value: formatCurrency(metrics.revenuePerListing), color: "#EC4899" },
            { label: "Avg Order Value", value: formatCurrency(metrics.avgOrderValue), color: "#14B8A6" },
            { label: "Total Revenue", value: formatCurrency(metrics.totalRevenue), color: "#10B981" },
            { label: "Active Listings", value: metrics.activeListings, color: "#3B82F6" },
            { label: "Paid Listings", value: metrics.paidListings, color: "#8B5CF6" },
          ].map((metric) => (
            <div key={metric.label} style={{ background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
              <div style={{ fontSize: "13px", color: "#6B7280", marginBottom: "8px" }}>{metric.label}</div>
              <div style={{ fontSize: "28px", fontWeight: "700", color: metric.color }}>{metric.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Calculator Tab */}
      {activeTab === "calculator" && calculator && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "20px" }}>
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: "0 0 8px 0" }}>Users Needed Calculator</h2>
            <p style={{ color: "#6B7280", margin: "0 0 20px 0", fontSize: "14px" }}>How many sales to hit {formatCurrency(calculator.goal)}</p>

            <div style={{ padding: "16px", background: "#FEF2F2", borderRadius: "8px", marginBottom: "20px" }}>
              <div style={{ fontSize: "14px", color: "#991B1B" }}>Remaining to Goal</div>
              <div style={{ fontSize: "28px", fontWeight: "700", color: "#DC2626" }}>{formatCurrency(calculator.remaining)}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {calculator.calculations.map((calc) => (
                <div key={calc.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#F9FAFB", borderRadius: "8px" }}>
                  <span style={{ color: "#374151", fontSize: "14px" }}>{calc.label}</span>
                  <span style={{ fontWeight: "700", fontSize: "18px", color: "#2563EB" }}>{calc.needed}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#111827", margin: "0 0 20px 0" }}>Current Progress</h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ padding: "16px", background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)", borderRadius: "8px", color: "white" }}>
                <div style={{ fontSize: "14px", opacity: 0.9 }}>Current Revenue</div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>{formatCurrency(calculator.currentRevenue)}</div>
              </div>
              
              <div style={{ padding: "16px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "14px", color: "#6B7280" }}>Current Paid Users</div>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#111827" }}>{calculator.currentPaidUsers}</div>
              </div>

              <div style={{ padding: "16px", background: "#F9FAFB", borderRadius: "8px" }}>
                <div style={{ fontSize: "14px", color: "#6B7280" }}>Current Paid Listings</div>
                <div style={{ fontSize: "24px", fontWeight: "600", color: "#111827" }}>{calculator.currentListings}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "20px" }}>
          {/* Change Goal */}
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111827", margin: "0 0 16px 0" }}>Monthly Revenue Goal</h3>
            <div style={{ display: "flex", gap: "12px" }}>
              <input
                type="number"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="6000"
                style={{ flex: 1, padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
              />
              <button
                onClick={handleUpdateGoal}
                style={{ padding: "10px 20px", background: "#2563EB", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}
              >
                Update Goal
              </button>
            </div>
          </div>

          {/* Manual Adjustment */}
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111827", margin: "0 0 16px 0" }}>Add Manual Adjustment</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="number"
                value={adjustmentAmount}
                onChange={(e) => setAdjustmentAmount(e.target.value)}
                placeholder="Amount (can be negative)"
                style={{ padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
              />
              <input
                type="text"
                value={adjustmentReason}
                onChange={(e) => setAdjustmentReason(e.target.value)}
                placeholder="Reason for adjustment"
                style={{ padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
              />
              <button
                onClick={handleAddAdjustment}
                style={{ padding: "10px 20px", background: "#7C3AED", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}
              >
                Add Adjustment
              </button>
            </div>
          </div>

          {/* Add Note */}
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111827", margin: "0 0 16px 0" }}>Add Daily Note</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="date"
                value={noteDate}
                onChange={(e) => setNoteDate(e.target.value)}
                style={{ padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
              />
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Note text"
                style={{ padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "6px", fontSize: "14px" }}
              />
              <button
                onClick={handleAddNote}
                style={{ padding: "10px 20px", background: "#10B981", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}
              >
                Add Note
              </button>
            </div>
          </div>

          {/* Export & Reset */}
          <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111827", margin: "0 0 16px 0" }}>Export & Reset</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  onClick={() => handleExportCSV("daily")}
                  style={{ padding: "8px 16px", background: "#F3F4F6", color: "#374151", border: "1px solid #D1D5DB", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}
                >
                  Export Daily
                </button>
                <button
                  onClick={() => handleExportCSV("categories")}
                  style={{ padding: "8px 16px", background: "#F3F4F6", color: "#374151", border: "1px solid #D1D5DB", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}
                >
                  Export Categories
                </button>
                <button
                  onClick={() => handleExportCSV("adjustments")}
                  style={{ padding: "8px 16px", background: "#F3F4F6", color: "#374151", border: "1px solid #D1D5DB", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}
                >
                  Export Adjustments
                </button>
              </div>
              <button
                onClick={handleResetMonth}
                style={{ padding: "10px 20px", background: "#EF4444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}
              >
                Reset Month Data
              </button>
              <p style={{ fontSize: "12px", color: "#9CA3AF", margin: 0 }}>Warning: Reset will permanently delete all data for {selectedMonth}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
