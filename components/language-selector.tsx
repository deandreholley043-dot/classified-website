"use client"

import { useLanguage } from "@/lib/language-context"
import { languages, type Language } from "@/lib/translations"
import { useState } from "react"

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1 text-sm hover:bg-muted rounded-lg transition-colors"
      >
        <span>🌐</span>
        <span className="hidden sm:inline">{languages[language]}</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-1 bg-white border border-border rounded-lg shadow-lg py-1 z-20 min-w-[150px]">
            {Object.entries(languages).map(([code, name]) => (
              <button
                key={code}
                onClick={() => {
                  setLanguage(code as Language)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                  language === code ? "bg-sky-50" : ""
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
