"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignupPage() {
  const { signup } = useAuth()
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (password.length < 8) {
      setError("Password must be at least 8 characters long")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    setIsLoading(true)
    try {
      await signup(email, password, name)
      router.push("/dashboard")
    } catch (err) {
      setError("Signup failed. Email may already be in use.")
    } finally {
      setIsLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #D1D5DB",
    borderRadius: "4px",
    fontSize: "14px",
    background: "white",
    outline: "none",
    boxSizing: "border-box",
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 16px" }}>
      <div style={{ width: "100%", maxWidth: "440px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "36px", fontWeight: 700, color: "#6B7FA8", fontStyle: "italic" }}>Postithere</h1>
        </div>

        {/* Signup Form */}
        <div style={{ background: "#E6E9F0", borderRadius: "8px", padding: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 700, textAlign: "center", marginBottom: "8px" }}>Sign Up</h2>
          <p style={{ textAlign: "center", color: "#666", fontSize: "14px", marginBottom: "24px" }}>Create an account to start posting ads</p>

          {error && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", padding: "12px 16px", borderRadius: "4px", marginBottom: "16px", fontSize: "14px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="name" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Full Name</label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="email" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Email</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="password" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Password</label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                style={inputStyle}
              />
              <p style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}>Must be at least 8 characters</p>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label htmlFor="confirmPassword" style={{ display: "block", fontWeight: 700, marginBottom: "6px", fontSize: "14px" }}>Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                style={inputStyle}
              />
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
                marginBottom: "16px",
              }}
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </button>

            <p style={{ textAlign: "center", fontSize: "14px", color: "#666" }}>
              {"Already have an account? "}
              <Link href="/login" style={{ color: "#0000EE", textDecoration: "underline" }}>Sign in</Link>
            </p>
          </form>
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
