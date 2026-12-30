"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { CATEGORIES } from "@/lib/constants"
import { useGetProducts } from "@/services/products/list/get"

export function SportsPage() {
  const { t } = useTranslation()
  const { data = [] } = useGetProducts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold">{t("sports.title")}</h1>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((category) => {
          const count = data.filter((product) => product.category === category.slug).length
          return (
            <li key={category.slug}>
              <Link
                href={`/sports/${category.slug}`}
                className="block rounded-xl border border-line p-4 text-center shadow-card hover:border-brand"
              >
                <div className="mx-auto h-24 w-24">
                  <GearArt kind={category.art} color={category.color} />
                </div>
                <span className="block text-sm font-bold">{category.name}</span>
                <span className="text-xs text-muted">
                  {count ? t("category.count", { count }) : t("category.soon")}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
