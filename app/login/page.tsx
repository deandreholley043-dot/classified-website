"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError("Invalid email or password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 16px" }}>
      <div style={{ width: "100%", maxWidth: "440px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "36px", fontWeight: 700, color: "#6B7FA8", fontStyle: "italic" }}>Postithere</h1>
        </div>

        {/* Login Form */}
        <div style={{ background: "#E6E9F0", borderRadius: "8px", padding: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 700, textAlign: "center", marginBottom: "24px" }}>Login</h2>

          {error && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", padding: "12px 16px", borderRadius: "4px", marginBottom: "16px", fontSize: "14px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="email" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Email</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "8px 12px", border: "1px solid #D1D5DB", borderRadius: "4px", fontSize: "14px", background: "white", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="password" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Password</label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "8px 12px", border: "1px solid #D1D5DB", borderRadius: "4px", fontSize: "14px", background: "white", outline: "none", boxSizing: "border-box" }}
              />
              <div style={{ textAlign: "right", marginTop: "4px" }}>
                <Link href="/forgot-password" style={{ fontSize: "13px", color: "#0000EE", textDecoration: "underline" }}>
                  Forgot your password?
                </Link>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: "16px", height: "16px", accentColor: "#6B7FA8" }}
              />
              <label htmlFor="remember" style={{ fontWeight: 700, fontSize: "14px", cursor: "pointer" }}>Remember Me</label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "10px",
                background: "#6B7FA8",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: isLoading ? "not-allowed" : "pointer",
                fontWeight: 600,
                fontSize: "14px",
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid #D1D5DB" }}>
            <p style={{ textAlign: "center", fontWeight: 700, marginBottom: "16px" }}>{"Don't have an account?"}</p>
            <Link
              href="/signup"
              style={{
                display: "block",
                width: "100%",
                padding: "10px",
                background: "#6B7FA8",
                color: "white",
                border: "none",
                borderRadius: "4px",
                textAlign: "center",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
                boxSizing: "border-box",
              }}
            >
              Sign up for an account
            </Link>
          </div>
        </div>

        {/* Footer Links */}
        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "13px", color: "#666" }}>
          <Link href="/buy-credits" style={{ color: "#333", textDecoration: "none" }}>Buy Credits</Link>
          <span style={{ margin: "0 8px" }}>|</span>
          <Link href="/contact" style={{ color: "#333", textDecoration: "none" }}>Contact</Link>
          <span style={{ margin: "0 8px" }}>|</span>
          <Link href="/help" style={{ color: "#333", textDecoration: "none" }}>Help</Link>
          <span style={{ margin: "0 8px" }}>|</span>
          <Link href="/privacy" style={{ color: "#333", textDecoration: "none" }}>Privacy</Link>
          <span style={{ margin: "0 8px" }}>|</span>
          <Link href="/terms" style={{ color: "#333", textDecoration: "none" }}>Terms</Link>
        </div>
      </div>
    </div>
  )
}
