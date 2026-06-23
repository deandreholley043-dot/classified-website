import { STAT_CONFIG } from "./stat-counter-config"
import { getVisitorStats } from "./stat-counter"

export interface EmailSummary {
  period: "daily" | "weekly"
  startDate: Date
  endDate: Date
  stats: {
    totalVisitors: number
    totalPageViews: number
    topPages: Array<{ page_url: string; page_title: string; views: number }>
    topCountries: Array<{ country: string; count: number }>
    topCities: Array<{ city: string; region: string; country: string; count: number }>
  }
}

// Generate HTML email template
export function generateEmailTemplate(summary: EmailSummary): string {
  const { period, startDate, endDate, stats } = summary

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: #6B7FA8; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .stat-box { background: #f4f4f4; padding: 15px; margin: 10px 0; border-radius: 5px; }
        .stat-number { font-size: 32px; font-weight: bold; color: #6B7FA8; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th { background: #6B7FA8; color: white; padding: 10px; text-align: left; }
        td { padding: 8px; border-bottom: 1px solid #ddd; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${period === "daily" ? "Daily" : "Weekly"} StatCounter Report</h1>
        <p>${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}</p>
      </div>
      
      <div class="content">
        <h2>Overview</h2>
        <div class="stat-box">
          <div class="stat-number">${stats.totalVisitors.toLocaleString()}</div>
          <div>Total Unique Visitors</div>
        </div>
        <div class="stat-box">
          <div class="stat-number">${stats.totalPageViews.toLocaleString()}</div>
          <div>Total Page Views</div>
        </div>
        
        <h2>Top Pages</h2>
        <table>
          <thead>
            <tr>
              <th>Page</th>
              <th>Views</th>
            </tr>
          </thead>
          <tbody>
            ${stats.topPages
              .slice(0, 10)
              .map(
                (page) => `
              <tr>
                <td>${page.page_title || page.page_url}</td>
                <td>${page.views.toLocaleString()}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
        
        <h2>Top Countries</h2>
        <table>
          <thead>
            <tr>
              <th>Country</th>
              <th>Visitors</th>
            </tr>
          </thead>
          <tbody>
            ${stats.topCountries
              .slice(0, 10)
              .map(
                (country) => `
              <tr>
                <td>${country.country}</td>
                <td>${country.count.toLocaleString()}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
        
        <h2>Top Cities</h2>
        <table>
          <thead>
            <tr>
              <th>City</th>
              <th>Country</th>
              <th>Visitors</th>
            </tr>
          </thead>
          <tbody>
            ${stats.topCities
              .slice(0, 10)
              .map(
                (city) => `
              <tr>
                <td>${city.city}</td>
                <td>${city.country}</td>
                <td>${city.count.toLocaleString()}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      
      <div class="footer">
        <p>StatCounter Report - Classified Website Analytics</p>
      </div>
    </body>
    </html>
  `
}

// Send email summary (placeholder - integrate with actual email service)
export async function sendEmailSummary(summary: EmailSummary): Promise<boolean> {
  if (!STAT_CONFIG.EMAIL_ENABLED) {
    console.log("[v0] Email notifications disabled")
    return false
  }

  try {
    const htmlContent = generateEmailTemplate(summary)

    // TODO: Integrate with email service (SendGrid, Resend, etc.)
    console.log("[v0] Email summary generated:", {
      to: STAT_CONFIG.EMAIL_TO,
      from: STAT_CONFIG.EMAIL_FROM,
      subject: `${summary.period === "daily" ? "Daily" : "Weekly"} StatCounter Report`,
    })

    // For now, just log that email would be sent
    console.log("[v0] Email content length:", htmlContent.length)

    return true
  } catch (error) {
    console.error("[v0] Email send error:", error)
    return false
  }
}

// Generate and send summary report
export async function generateSummaryReport(period: "daily" | "weekly"): Promise<void> {
  try {
    const endDate = new Date()
    const startDate = new Date()

    if (period === "daily") {
      startDate.setDate(startDate.getDate() - 1)
    } else {
      startDate.setDate(startDate.getDate() - 7)
    }

    const stats = await getVisitorStats(startDate, endDate)

    const summary: EmailSummary = {
      period,
      startDate,
      endDate,
      stats: {
        totalVisitors: stats.totalVisitors,
        totalPageViews: stats.totalPageViews,
        topPages: stats.topPages,
        topCountries: stats.visitorsByCountry,
        topCities: stats.visitorsByCity,
      },
    }

    await sendEmailSummary(summary)
  } catch (error) {
    console.error("[v0] Summary report error:", error)
  }
}
