"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CATEGORY_SECTIONS, SECTION_ORDER } from "@/lib/categories"
import { useLanguage } from "@/lib/language-context"

type CategoryItem = { name: string; href: string }
type Categories = Record<string, CategoryItem[]>

export default function CategoriesPage() {
  const { language } = useLanguage()
  const [categories, setCategories] = useState<Categories>(CATEGORY_SECTIONS as Categories)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("/api/categories")
        if (res.ok) {
          const data = await res.json()
          if (data.categories && Object.keys(data.categories).length > 0) {
            setCategories(data.categories)
          }
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  // Use SECTION_ORDER to maintain consistent ordering
  const orderedSections = SECTION_ORDER.filter(s => categories[s] && categories[s].length > 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 text-right">
        <span className="text-sm text-muted-foreground">los angeles, ca</span>
        <span className="mx-2 text-muted-foreground">|</span>
        <span className="text-sm text-primary font-medium">Postithere</span>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading categories...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {orderedSections.map((sectionKey) => {
            const items = categories[sectionKey] || []
            return (
              <div key={sectionKey} className="bg-background rounded-lg">
                <h2 className="bg-[#6B7FA8] text-white px-4 py-2 rounded-t-lg font-medium text-sm capitalize">{sectionKey}</h2>
                <ul className="px-4 py-3 space-y-1.5">
                  {items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-blue-700 hover:text-blue-900 hover:underline transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      )}

      <footer className="mt-12 pt-6 border-t border-border text-center space-x-4 text-sm text-muted-foreground">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>|</span>
        <Link href="/dashboard" className="hover:underline">
          My Account
        </Link>
        <span>|</span>
        <Link href="/buy-credits" className="hover:underline">
          Buy Credits
        </Link>
        <span>|</span>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
        <span>|</span>
        <Link href="/help" className="hover:underline">
          Help
        </Link>
        <span>|</span>
        <Link href="/privacy" className="hover:underline">
          Privacy
        </Link>
        <span>|</span>
        <Link href="/terms" className="hover:underline">
          Terms
        </Link>
        <span>|</span>
        <Link href="/safety" className="hover:underline">
          Safety
        </Link>
      </footer>
    </div>
  )
}
