import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"
import { LanguageProvider } from "@/lib/language-context"
import { Navigation } from "@/components/navigation"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Postithere - Buy, Sell, Find Jobs & More",
  description: "Nationwide classified ads platform covering all 50 states",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <LanguageProvider>
          <AuthProvider>
            <Navigation />
            <main className="min-h-screen bg-background">{children}</main>
          </AuthProvider>
        </LanguageProvider>
        <Script src="/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
