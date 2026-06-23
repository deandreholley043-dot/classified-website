import { NextResponse } from "next/server"
import { query } from "@/lib/db"

// Money Maker Tracker API - Isolated revenue tracking system
// Does NOT interfere with existing analytics or marketplace systems

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get("month") || new Date().toISOString().slice(0, 7)
    const action = searchParams.get("action") || "dashboard"

    if (action === "dashboard") {
      return await getDashboardData(month)
    } else if (action === "daily") {
      return await getDailyStats(month)
    } else if (action === "categories") {
      return await getCategoryBreakdown(month)
    } else if (action === "projections") {
      return await getProjections(month)
    } else if (action === "metrics") {
      return await getKeyMetrics()
    } else if (action === "calculator") {
      return await getUsersNeededCalculator(month)
    } else if (action === "history") {
      return await getMonthlyHistory()
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 })
  } catch (error) {
    console.error("[MoneyMaker] GET error:", error)
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action } = body

    if (action === "update_goal") {
      return await updateGoal(body)
    } else if (action === "add_adjustment") {
      return await addManualAdjustment(body)
    } else if (action === "add_note") {
      return await addDailyNote(body)
    } else if (action === "reset_month") {
      return await resetMonth(body)
    } else if (action === "export_csv") {
      return await exportCSV(body)
    } else if (action === "log_revenue") {
      return await logRevenue(body)
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 })
  } catch (error) {
    console.error("[MoneyMaker] POST error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}

// Dashboard data
async function getDashboardData(month: string) {
  const settings = await query<any[]>("SELECT * FROM money_maker_settings LIMIT 1")
  const goal = settings[0]?.monthly_goal || 6000

  const revenueLogs = await query<any[]>(
    "SELECT * FROM money_maker_revenue_logs WHERE month = ?",
    [month]
  )
  
  const dailyStats = await query<any[]>(
    "SELECT * FROM money_maker_daily_stats WHERE month = ? ORDER BY date DESC",
    [month]
  )

  const adjustments = await query<any[]>(
    "SELECT * FROM money_maker_manual_adjustments WHERE month = ?",
    [month]
  )

  // Calculate totals
  const categoryTotal = revenueLogs.reduce((sum, r) => sum + (r.amount || 0), 0)
  const adjustmentTotal = adjustments.reduce((sum, a) => sum + (a.amount || 0), 0)
  const currentRevenue = categoryTotal + adjustmentTotal

  const remaining = Math.max(0, goal - currentRevenue)
  const percentage = Math.min(100, Math.round((currentRevenue / goal) * 100))

  // Days calculation
  const now = new Date()
  const currentMonthStr = now.toISOString().slice(0, 7)
  const isCurrentMonth = month === currentMonthStr
  
  const daysInMonth = new Date(
    parseInt(month.split("-")[0]),
    parseInt(month.split("-")[1]),
    0
  ).getDate()
  
  const currentDay = isCurrentMonth ? now.getDate() : daysInMonth
  const daysRemaining = isCurrentMonth ? daysInMonth - currentDay : 0
  const dailyAverageNeeded = daysRemaining > 0 ? remaining / daysRemaining : 0

  // Status badge
  let status: "on_track" | "warning" | "behind"
  const expectedProgress = (currentDay / daysInMonth) * goal
  if (currentRevenue >= expectedProgress * 0.9) {
    status = "on_track"
  } else if (currentRevenue >= expectedProgress * 0.7) {
    status = "warning"
  } else {
    status = "behind"
  }

  return NextResponse.json({
    month,
    goal,
    currentRevenue,
    remaining,
    percentage,
    daysInMonth,
    currentDay,
    daysRemaining,
    dailyAverageNeeded: Math.round(dailyAverageNeeded * 100) / 100,
    status,
    categoryTotal,
    adjustmentTotal,
    settings: settings[0] || null,
  })
}

// Daily stats table
async function getDailyStats(month: string) {
  const stats = await query<any[]>(
    "SELECT * FROM money_maker_daily_stats WHERE month = ? ORDER BY date DESC",
    [month]
  )
  return NextResponse.json({ dailyStats: stats })
}

// Category breakdown
async function getCategoryBreakdown(month: string) {
  const revenueLogs = await query<any[]>(
    "SELECT * FROM money_maker_revenue_logs WHERE month = ?",
    [month]
  )

  const total = revenueLogs.reduce((sum, r) => sum + (r.amount || 0), 0)
  
  const categories = revenueLogs.map(log => ({
    ...log,
    percentage: total > 0 ? Math.round((log.amount / total) * 100) : 0,
  }))

  // Sort by amount descending
  categories.sort((a, b) => b.amount - a.amount)

  return NextResponse.json({ categories, total })
}

// Projections
async function getProjections(month: string) {
  const settings = await query<any[]>("SELECT * FROM money_maker_settings LIMIT 1")
  const goal = settings[0]?.monthly_goal || 6000

  const dailyStats = await query<any[]>(
    "SELECT * FROM money_maker_daily_stats WHERE month = ? ORDER BY date ASC",
    [month]
  )

  const revenueLogs = await query<any[]>(
    "SELECT * FROM money_maker_revenue_logs WHERE month = ?",
    [month]
  )
  const adjustments = await query<any[]>(
    "SELECT * FROM money_maker_manual_adjustments WHERE month = ?",
    [month]
  )

  const currentRevenue = 
    revenueLogs.reduce((sum, r) => sum + (r.amount || 0), 0) +
    adjustments.reduce((sum, a) => sum + (a.amount || 0), 0)

  const now = new Date()
  const currentMonthStr = now.toISOString().slice(0, 7)
  const isCurrentMonth = month === currentMonthStr

  const daysInMonth = new Date(
    parseInt(month.split("-")[0]),
    parseInt(month.split("-")[1]),
    0
  ).getDate()

  const currentDay = isCurrentMonth ? now.getDate() : daysInMonth
  const daysRemaining = isCurrentMonth ? daysInMonth - currentDay : 0

  // Calculate daily average from actual daily stats
  const totalDailyRevenue = dailyStats.reduce((sum, d) => sum + (d.revenue || 0), 0)
  const avgDailyRevenue = dailyStats.length > 0 ? totalDailyRevenue / dailyStats.length : 0

  // Projected monthly revenue
  const projectedRevenue = currentRevenue + (avgDailyRevenue * daysRemaining)
  const willHitGoal = projectedRevenue >= goal

  // Revenue needed per remaining day
  const remaining = Math.max(0, goal - currentRevenue)
  const revenuePerDayNeeded = daysRemaining > 0 ? remaining / daysRemaining : 0

  let projectionStatus: "ahead" | "on_track" | "behind"
  if (projectedRevenue >= goal * 1.1) {
    projectionStatus = "ahead"
  } else if (projectedRevenue >= goal * 0.9) {
    projectionStatus = "on_track"
  } else {
    projectionStatus = "behind"
  }

  return NextResponse.json({
    currentRevenue,
    projectedRevenue: Math.round(projectedRevenue),
    goal,
    willHitGoal,
    revenuePerDayNeeded: Math.round(revenuePerDayNeeded * 100) / 100,
    avgDailyRevenue: Math.round(avgDailyRevenue * 100) / 100,
    daysRemaining,
    projectionStatus,
  })
}

// Key metrics
async function getKeyMetrics() {
  // Read from existing user data (read-only, no modifications)
  const users = await query<any[]>("SELECT * FROM users")
  const ads = await query<any[]>("SELECT * FROM ads")
  const transactions = await query<any[]>("SELECT * FROM transactions")

  const totalUsers = users.length
  const payingUsers = users.filter(u => 
    (u.btc_balance || 0) > 0 || 
    (u.eth_balance || 0) > 0 || 
    (u.usdc_balance || 0) > 0 || 
    (u.usdt_balance || 0) > 0
  ).length
  const freeUsers = totalUsers - payingUsers
  const conversionRate = totalUsers > 0 ? Math.round((payingUsers / totalUsers) * 100) : 0

  const totalRevenue = transactions
    .filter(t => t.type === "payment" && t.status === "completed")
    .reduce((sum, t) => sum + (t.amount_usd || 0), 0)

  const arpu = totalUsers > 0 ? Math.round((totalRevenue / totalUsers) * 100) / 100 : 0
  
  const activeListings = ads.filter(a => a.status === "active").length
  const paidListings = ads.filter(a => a.is_sponsored === 1).length
  const revenuePerListing = activeListings > 0 ? Math.round((totalRevenue / activeListings) * 100) / 100 : 0

  const completedTransactions = transactions.filter(t => t.status === "completed")
  const avgOrderValue = completedTransactions.length > 0 
    ? Math.round((totalRevenue / completedTransactions.length) * 100) / 100 
    : 0

  return NextResponse.json({
    totalUsers,
    payingUsers,
    freeUsers,
    conversionRate,
    arpu,
    revenuePerListing,
    avgOrderValue,
    totalRevenue,
    activeListings,
    paidListings,
  })
}

// Users needed calculator
async function getUsersNeededCalculator(month: string) {
  const settings = await query<any[]>("SELECT * FROM money_maker_settings LIMIT 1")
  const goal = settings[0]?.monthly_goal || 6000

  const revenueLogs = await query<any[]>(
    "SELECT * FROM money_maker_revenue_logs WHERE month = ?",
    [month]
  )
  const adjustments = await query<any[]>(
    "SELECT * FROM money_maker_manual_adjustments WHERE month = ?",
    [month]
  )

  const currentRevenue = 
    revenueLogs.reduce((sum, r) => sum + (r.amount || 0), 0) +
    adjustments.reduce((sum, a) => sum + (a.amount || 0), 0)

  const remaining = Math.max(0, goal - currentRevenue)

  // Pricing tiers
  const calculations = [
    { label: "Users at $49/month", price: 49, needed: Math.ceil(remaining / 49) },
    { label: "Users at $99/month", price: 99, needed: Math.ceil(remaining / 99) },
    { label: "Paid listings at $10 each", price: 10, needed: Math.ceil(remaining / 10) },
    { label: "Featured listings at $20 each", price: 20, needed: Math.ceil(remaining / 20) },
    { label: "Sponsored ads at $50 each", price: 50, needed: Math.ceil(remaining / 50) },
    { label: "Sponsored ads at $150 each", price: 150, needed: Math.ceil(remaining / 150) },
    { label: "Agency accounts at $250 each", price: 250, needed: Math.ceil(remaining / 250) },
  ]

  // Get current counts from revenue logs
  const currentPaidUsers = revenueLogs.find(r => r.category === "membership_subscriptions")?.transaction_count || 0
  const currentListings = revenueLogs.find(r => r.category === "paid_listings")?.transaction_count || 0

  return NextResponse.json({
    goal,
    currentRevenue,
    remaining,
    calculations,
    currentPaidUsers,
    currentListings,
  })
}

// Monthly history
async function getMonthlyHistory() {
  const revenueLogs = await query<any[]>("SELECT * FROM money_maker_revenue_logs")
  const adjustments = await query<any[]>("SELECT * FROM money_maker_manual_adjustments")
  const settings = await query<any[]>("SELECT * FROM money_maker_settings LIMIT 1")
  const goal = settings[0]?.monthly_goal || 6000

  // Group by month
  const monthlyData: Record<string, { revenue: number; adjustments: number }> = {}
  
  revenueLogs.forEach(log => {
    if (!monthlyData[log.month]) {
      monthlyData[log.month] = { revenue: 0, adjustments: 0 }
    }
    monthlyData[log.month].revenue += log.amount || 0
  })

  adjustments.forEach(adj => {
    if (!monthlyData[adj.month]) {
      monthlyData[adj.month] = { revenue: 0, adjustments: 0 }
    }
    monthlyData[adj.month].adjustments += adj.amount || 0
  })

  const history = Object.entries(monthlyData)
    .map(([month, data]) => ({
      month,
      revenue: data.revenue,
      adjustments: data.adjustments,
      total: data.revenue + data.adjustments,
      goal,
      percentage: Math.round(((data.revenue + data.adjustments) / goal) * 100),
      hitGoal: (data.revenue + data.adjustments) >= goal,
    }))
    .sort((a, b) => b.month.localeCompare(a.month))

  return NextResponse.json({ history })
}

// Admin actions
async function updateGoal(body: any) {
  const { goal } = body
  if (!goal || goal < 0) {
    return NextResponse.json({ error: "Invalid goal" }, { status: 400 })
  }

  await query(
    "UPDATE money_maker_settings SET monthly_goal = ?, updated_at = ?",
    [goal, new Date().toISOString()]
  )

  return NextResponse.json({ success: true, goal })
}

async function addManualAdjustment(body: any) {
  const { month, amount, reason, adminId } = body
  if (!month || amount === undefined || !reason) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const id = `mm-adj-${Date.now()}`
  await query(
    "INSERT INTO money_maker_manual_adjustments (id, month, amount, reason, admin_id, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [id, month, amount, reason, adminId || "admin", new Date().toISOString()]
  )

  return NextResponse.json({ success: true, id })
}

async function addDailyNote(body: any) {
  const { date, note } = body
  if (!date || !note) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  await query(
    "UPDATE money_maker_daily_stats SET admin_notes = ? WHERE date = ?",
    [note, date]
  )

  return NextResponse.json({ success: true })
}

async function resetMonth(body: any) {
  const { month } = body
  if (!month) {
    return NextResponse.json({ error: "Month required" }, { status: 400 })
  }

  // Delete all data for the month
  await query("DELETE FROM money_maker_revenue_logs WHERE month = ?", [month])
  await query("DELETE FROM money_maker_daily_stats WHERE month = ?", [month])
  await query("DELETE FROM money_maker_manual_adjustments WHERE month = ?", [month])

  return NextResponse.json({ success: true })
}

async function exportCSV(body: any) {
  const { month, type } = body
  
  let data: any[] = []
  let filename = ""

  if (type === "daily") {
    data = await query<any[]>(
      "SELECT * FROM money_maker_daily_stats WHERE month = ? ORDER BY date",
      [month]
    )
    filename = `money-maker-daily-${month}.csv`
  } else if (type === "categories") {
    data = await query<any[]>(
      "SELECT * FROM money_maker_revenue_logs WHERE month = ?",
      [month]
    )
    filename = `money-maker-categories-${month}.csv`
  } else if (type === "adjustments") {
    data = await query<any[]>(
      "SELECT * FROM money_maker_manual_adjustments WHERE month = ?",
      [month]
    )
    filename = `money-maker-adjustments-${month}.csv`
  }

  // Log export
  const exportId = `mm-exp-${Date.now()}`
  await query(
    "INSERT INTO money_maker_exports (id, month, type, filename, created_at) VALUES (?, ?, ?, ?, ?)",
    [exportId, month, type, filename, new Date().toISOString()]
  )

  // Convert to CSV
  if (data.length === 0) {
    return NextResponse.json({ csv: "", filename })
  }

  const headers = Object.keys(data[0]).join(",")
  const rows = data.map(row => Object.values(row).map(v => `"${v}"`).join(","))
  const csv = [headers, ...rows].join("\n")

  return NextResponse.json({ csv, filename })
}

async function logRevenue(body: any) {
  const { month, category, amount, transactionCount } = body
  if (!month || !category || amount === undefined) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  // Check if category exists for this month
  const existing = await query<any[]>(
    "SELECT * FROM money_maker_revenue_logs WHERE month = ? AND category = ?",
    [month, category]
  )

  if (existing.length > 0) {
    // Update existing
    await query(
      "UPDATE money_maker_revenue_logs SET amount = amount + ?, transaction_count = transaction_count + ?, updated_at = ? WHERE month = ? AND category = ?",
      [amount, transactionCount || 1, new Date().toISOString(), month, category]
    )
  } else {
    // Insert new
    const id = `mm-rev-${Date.now()}`
    await query(
      "INSERT INTO money_maker_revenue_logs (id, month, category, amount, transaction_count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [id, month, category, amount, transactionCount || 1, new Date().toISOString(), new Date().toISOString()]
    )
  }

  return NextResponse.json({ success: true })
}
