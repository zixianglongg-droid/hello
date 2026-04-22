"use client"

import { useLanguage } from "@/lib/language-context"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  
  return (
    <div className="flex items-center gap-1 rounded-full bg-card p-1 shadow-sm border border-border">
      <button
        onClick={() => setLanguage("cn")}
        className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
          language === "cn"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        中文
      </button>
      <button
        onClick={() => setLanguage("kr")}
        className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
          language === "kr"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        한국어
      </button>
    </div>
  )
}
