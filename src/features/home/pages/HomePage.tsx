"use client"

import { useTranslation } from "react-i18next"
import { BookOpen, ExternalLink, Gauge, Scale } from "lucide-react"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { SearchBar } from "@/components/custom/SearchBar"
import { CATEGORIES } from "@/lib/constants"

const FEATURES = [
  { key: "home.f1", icon: Scale },
  { key: "home.f2", icon: ExternalLink },
  { key: "home.f3", icon: BookOpen },
  { key: "home.f4", icon: Gauge },
]

export function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="grid items-center gap-6 py-8 md:grid-cols-2 md:py-14">
        <div className="space-y-5">
          <p className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            {t("home.badge")}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {t("home.title1")}
            <span className="block text-brand">{t("home.title2")}</span>
          </h1>
          <p className="max-w-md text-muted">{t("home.subtitle")}</p>
          <SearchBar />
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-sm rounded-full bg-brand-soft p-8">
          <GearArt kind="padel" color="#1b7a12" />
          <div className="absolute bottom-6 right-6 size-24">
            <GearArt kind="ball" color="#a3e635" />
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-3 border-y border-line py-5 md:grid-cols-4">
        {FEATURES.map(({ key, icon: Icon }) => (
          <li key={key} className="flex items-center gap-2 text-sm font-semibold">
            <Icon aria-hidden className="size-6 shrink-0 text-brand" />
            {t(key)}
          </li>
        ))}
      </ul>

      <section className="pt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{t("home.explore")}</h2>
          <Link href="/sports" className="flex min-h-11 items-center text-sm font-semibold text-brand">
            {t("home.viewAll")} →
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.slice(0, 5).map((category) => (
            <li key={category.slug}>
              <Link
                href={`/sports/${category.slug}`}
                className="block rounded-xl border border-line p-4 text-center shadow-card hover:border-brand"
              >
                <div className="mx-auto h-24 w-24">
                  <GearArt kind={category.art} color={category.color} />
                </div>
                <span className="text-sm font-bold">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
