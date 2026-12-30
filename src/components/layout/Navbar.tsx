"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Heart, Menu, Search, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { APP_NAME } from "@/lib/constants"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/compare", key: "nav.compare" },
  { href: "/sports", key: "nav.sports" },
  { href: "/guide", key: "nav.guide" },
  { href: "/faq", key: "nav.faq" },
]

export function Navbar() {
  const { t, i18n } = useTranslation()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  const toggleLanguage = () => {
    const next = i18n.language === "en" ? "id" : "en"
    void i18n.changeLanguage(next)
    try {
      window.localStorage.setItem("pg-lang", next)
    } catch {
      // the choice just is not remembered
    }
  }

  const links = LINKS.map(({ href, key }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setIsOpen(false)}
      aria-current={isActive(href) ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center px-2 text-sm font-medium text-muted hover:text-brand",
        isActive(href) && "font-bold text-brand",
      )}
    >
      {t(key)}
    </Link>
  ))

  return (
    <header className="bg-surface/95 sticky top-0 z-20 border-b border-line backdrop-blur">
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:bg-brand focus:p-3 focus:text-white">
        {t("nav.skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-4">
        <Link href="/" className="mr-auto flex items-center gap-2 text-lg font-extrabold lg:mr-8">
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full bg-brand text-sm text-white"
          >
            PG
          </span>
          {APP_NAME}
        </Link>
        <nav className="mr-auto hidden gap-4 lg:flex">{links}</nav>
        <Link href="/search" aria-label={t("nav.search")} className="flex size-11 items-center justify-center">
          <Search aria-hidden className="size-5" />
        </Link>
        <Link href="/wishlist" aria-label={t("nav.wishlist")} className="flex size-11 items-center justify-center">
          <Heart aria-hidden className="size-5" />
        </Link>
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={t("nav.language")}
          className="size-11 rounded-lg border border-line text-xs font-bold uppercase"
        >
          {i18n.language === "en" ? "ID" : "EN"}
        </button>
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label={t("nav.menu")}
          className="flex size-11 items-center justify-center lg:hidden"
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {isOpen && <nav className="flex flex-col border-t border-line px-4 py-2 lg:hidden">{links}</nav>}
    </header>
  )
}
