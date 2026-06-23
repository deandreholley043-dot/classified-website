"use client"

import Link from "next/link"
import { CATEGORY_SECTIONS, type CategorySection } from "@/lib/categories"
import { useState } from "react"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchType, setSearchType] = useState("buy/ sell/ trade")
  const sections = Object.keys(CATEGORY_SECTIONS) as CategorySection[]

  return (
    <div className="min-h-screen bg-[#E8EAED]">
      <div className="container mx-auto px-4 py-4">
        <div className="mb-1 text-sm text-muted-foreground">search</div>

        {/* Header with Post Ad and Search */}
        <div className="bg-[#6B7FA8] rounded-sm px-4 py-2 mb-4 flex flex-col md:flex-row items-center gap-2 shadow-sm">
          <Link
            href="/post-ad"
            className="bg-[#E8EAED] hover:bg-[#D8DADD] text-black border border-gray-400 h-8 px-3 text-xs font-normal shadow-none rounded-sm inline-flex items-center justify-center"
          >
            Post Ad
          </Link>

          <div className="flex-1 flex gap-2 w-full items-center">
            <input
              type="text"
              placeholder="keyword"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-white border border-gray-300 h-8 text-sm rounded-sm px-2"
            />
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="w-48 bg-white border border-gray-300 h-8 text-sm rounded-sm px-2"
            >
              {sections.map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>
            <button className="bg-[#E8EAED] hover:bg-[#D8DADD] text-black border border-gray-400 h-8 px-4 text-xs font-normal shadow-none rounded-sm">
              search
            </button>
          </div>
        </div>

        {/* Location Header */}
        <div className="mb-4 text-right flex justify-end items-center text-sm">
          <span className="font-bold text-black">los angeles, ca</span>
          <span className="mx-2 text-muted-foreground">|</span>
          <Link href="#" className="text-[#0000EE] hover:underline">
            Postithere
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {sections.map((sectionKey) => {
            const items = CATEGORY_SECTIONS[sectionKey]
            return (
              <div key={sectionKey} className="bg-transparent">
                <h2 className="bg-[#6B7FA8] text-white px-2 py-1 rounded-t-sm font-bold text-sm mb-0">{sectionKey}</h2>
                <div className="bg-white border border-t-0 border-gray-200 rounded-b-sm p-2">
                  <ul className="space-y-0.5">
                    {items.map((item) => (
                      <li key={item.name} className="leading-tight">
                        <Link
                          href={item.href}
                          className="text-[13px] text-[#0000EE] hover:underline hover:text-[#551A8B]"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer */}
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
    </div>
  )
}
