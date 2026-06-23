"use client"

import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useLanguage } from "@/lib/language-context"
import { LanguageSelector } from "@/components/language-selector"

export function Navigation() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="border-b border-border bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-10 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              nav
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/" className="text-sm text-foreground hover:text-primary hover:underline transition-colors">
              Home
            </Link>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm text-foreground hover:text-primary hover:underline transition-colors"
                >
                  My Account
                </Link>
                <Link
                  href="/buy-credits"
                  className="text-sm text-foreground hover:text-primary hover:underline transition-colors"
                >
                  Buy Credits
                </Link>
                <button
                  onClick={logout}
                  className="text-sm text-foreground hover:text-primary hover:underline transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm text-foreground hover:text-primary hover:underline transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="text-sm text-foreground hover:text-primary hover:underline transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
            <LanguageSelector />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white py-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Account
                  </Link>
                  <Link
                    href="/wallet"
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Wallet
                  </Link>
                  <Link
                    href="/buy-credits"
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Buy Credits
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      href="/admin"
                      className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout()
                      setMobileMenuOpen(false)
                    }}
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-3 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
              <div className="mt-2 px-3">
                <LanguageSelector />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
