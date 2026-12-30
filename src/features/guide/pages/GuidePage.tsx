"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Search } from "lucide-react"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { CATEGORIES } from "@/lib/constants"
import { ARTICLES, type Article } from "@/lib/data/articles"
import type { CategorySlug, Locale } from "@/lib/types"
import { cn, formatDate } from "@/lib/utils"

const TABS: (CategorySlug | "all")[] = ["all", "padel", "pickleball", "tennis", "badminton", "pilates"]

function ArticleCard({ article, isFeatured }: Readonly<{ article: Article; isFeatured: boolean }>) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language as Locale

  return (
    <Link
      href={`/guide/${article.slug}`}
      className={cn(
        "flex gap-4 rounded-xl border border-line p-3 shadow-card hover:border-brand",
        isFeatured && "flex-col md:row-span-3",
      )}
    >
      <div className={cn("shrink-0 rounded-lg bg-brand-soft p-2", isFeatured ? "h-52 w-full md:h-72" : "size-24")}>
        <GearArt kind={article.art} color={article.color} />
      </div>
      <div className="min-w-0 space-y-1">
        <span className="rounded bg-brand-soft px-2 py-0.5 text-xs font-bold text-brand">
          {CATEGORIES.find((item) => item.slug === article.category)?.name}
        </span>
        <h2 className={cn("font-bold leading-snug", isFeatured ? "text-xl" : "text-sm")}>{article.title[locale]}</h2>
        {isFeatured && <p className="text-sm text-muted">{article.excerpt[locale]}</p>}
        <p className="text-xs text-muted">
          {formatDate(article.publishedAt, locale)} · {t("guide.read", { count: article.readMinutes })}
        </p>
      </div>
    </Link>
  )
}

export function GuidePage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language as Locale
  const [tab, setTab] = useState<CategorySlug | "all">("all")
  const [query, setQuery] = useState("")
  const articles = ARTICLES.filter(
    (article) =>
      (tab === "all" || article.category === tab) &&
      article.title[locale].toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{t("guide.title")}</h1>
          <p className="text-sm text-muted">{t("guide.subtitle")}</p>
        </div>
        <label className="flex w-full items-center gap-2 rounded-full border border-line px-4 sm:w-64">
          <Search aria-hidden className="size-4 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t("guide.search")}
            placeholder={t("guide.search")}
            className="min-h-11 min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2 py-4">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
            className={cn(
              "min-h-11 rounded-full border border-line px-4 text-sm font-semibold",
              tab === item && "border-brand bg-brand text-white",
            )}
          >
            {item === "all" ? t("guide.all") : CATEGORIES.find((c) => c.slug === item)?.name}
          </button>
        ))}
      </div>
      {articles.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} isFeatured={index === 0} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">{t("guide.empty")}</p>
      )}
    </div>
  )
}
