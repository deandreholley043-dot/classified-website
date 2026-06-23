"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const sections = [
  { 
    name: "Jobs", 
    href: "/post/jobs", 
    icon: "💼",
    description: "Post job listings, find employees, or share your resume"
  },
  { 
    name: "Automotive", 
    href: "/post/automotive", 
    icon: "🚗",
    description: "Cars, trucks, motorcycles, parts, and auto services"
  },
  { 
    name: "Rentals", 
    href: "/post/rentals", 
    icon: "🏠",
    description: "Apartments, rooms, houses, and vacation rentals"
  },
  { 
    name: "Real Estate", 
    href: "/post/real-estate", 
    icon: "🏡",
    description: "Properties for sale, land, and commercial real estate"
  },
  { 
    name: "Buy / Sell / Trade", 
    href: "/post/buy-sell-trade", 
    icon: "🛒",
    description: "Electronics, furniture, clothing, and everything else"
  },
  { 
    name: "Services", 
    href: "/post/services", 
    icon: "🔧",
    description: "Professional services, contractors, and business offerings"
  },
  { 
    name: "Community", 
    href: "/post/community", 
    icon: "👥",
    description: "Events, classes, groups, lost & found, volunteers"
  },
  { 
    name: "Musician", 
    href: "/post/musician", 
    icon: "🎸",
    description: "Musicians, bands, instruments, lessons, and gigs"
  },
  { 
    name: "Dating", 
    href: "/post/dating", 
    icon: "💕",
    description: "Personal ads and dating connections"
  },
  { 
    name: "Local Places", 
    href: "/post/local-places", 
    icon: "📍",
    description: "Restaurants, bars, salons, and local businesses"
  },
]

export default function PostPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  if (!user) {
    return (
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 16px", textAlign: "center" }}>
        <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>Post an Ad</h2>
        <p style={{ color: "#666", marginBottom: "24px" }}>Please log in to post an ad.</p>
        <Link
          href="/login"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            background: "#6B7FA8",
            color: "white",
            borderRadius: "4px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Log In to Continue
        </Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>Post an Ad</h1>
        <p style={{ color: "#666", fontSize: "16px" }}>Choose a category that best fits your listing</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            style={{
              display: "block",
              padding: "20px",
              border: "1px solid #93C5FD",
              borderRadius: "8px",
              background: "white",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "#6B7FA8"
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(107, 127, 168, 0.15)"
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "#93C5FD"
              e.currentTarget.style.boxShadow = "none"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
              <span style={{ fontSize: "24px" }}>{section.icon}</span>
              <span style={{ fontSize: "18px", fontWeight: 600, color: "#1a1a2e" }}>{section.name}</span>
            </div>
            <p style={{ fontSize: "14px", color: "#666", margin: 0, lineHeight: 1.4 }}>
              {section.description}
            </p>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: "32px", textAlign: "center" }}>
        <p style={{ color: "#666", fontSize: "14px", marginBottom: "12px" }}>
          Not sure which category? Use our general posting form:
        </p>
        <Link
          href="/post-ad"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "white",
            border: "1px solid #6B7FA8",
            color: "#6B7FA8",
            borderRadius: "4px",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          General Post Form
        </Link>
      </div>
    </div>
  )
}
