"use client"

import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { ProductCard } from "@/components/custom/ProductCard"
import { Button } from "@/components/ui/button"
import { CATEGORIES, GEAR_TYPES } from "@/lib/constants"
import type { CategorySlug } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useGetProducts } from "@/services/products/list/get"
import { FilterPanel } from "../components/FilterPanel"
import { SORT_KEYS } from "../constants"
import { useProductFilters } from "../hooks/useProductFilters"
import type { SortKey } from "../types"

export function CategoryPage({ slug }: Readonly<{ slug: CategorySlug }>) {
  const { t } = useTranslation()
  const { data } = useGetProducts()
  const [showFilters, setShowFilters] = useState(false)
  const category = CATEGORIES.find((item) => item.slug === slug) ?? CATEGORIES[0]
  const products = useMemo(() => (data ?? []).filter((p) => p.category === slug), [data, slug])
  const { filters, filtered, update, clear } = useProductFilters(products)
  const brands = useMemo(
    () =>
      [...new Set(products.map((p) => p.brand))].map((name) => ({
        name,
        count: products.filter((p) => p.brand === name).length,
      })),
    [products],
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <nav aria-label="breadcrumb" className="pb-3 text-xs text-muted">
        <Link href="/">{t("nav.home")}</Link> / <Link href="/sports">{t("nav.sports")}</Link> / {category.name}
      </nav>
      <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-brand-dark p-6 text-white">
        <div>
          <h1 className="text-3xl font-extrabold">{category.name}</h1>
          <p className="mt-1 max-w-sm text-sm text-white/80">{t("category.subtitle")}</p>
        </div>
        <div className="size-28 shrink-0">
          <GearArt kind={category.art} color={category.color} />
        </div>
      </div>

      {!products.length ? (
        <div className="py-16 text-center">
          <h2 className="text-xl font-bold">{t("category.soon")}</h2>
          <p className="text-muted">{t("category.soonText")}</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 py-4">
            {(["all", ...GEAR_TYPES] as const).map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={filters.type === type}
                onClick={() => update({ type })}
                className={cn(
                  "min-h-11 rounded-full border border-line px-4 text-sm font-semibold",
                  filters.type === type && "border-brand bg-brand text-white",
                )}
              >
                {t(`category.${type}`)}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-[220px_1fr]">
            <aside>
              <Button
                variant="outline"
                className="w-full md:hidden"
                aria-expanded={showFilters}
                onClick={() => setShowFilters((value) => !value)}
              >
                <SlidersHorizontal aria-hidden className="size-4" />
                {t("category.filters")}
              </Button>
              <div className={cn("mt-3 md:mt-0 md:block", !showFilters && "hidden")}>
                <FilterPanel filters={filters} brands={brands} onChange={update} onClear={clear} />
              </div>
            </aside>
            <section>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold" role="status">
                  {t("category.count", { count: filtered.length })}
                </p>
                <label className="flex items-center gap-2 text-sm">
                  {t("category.sort")}
                  <select
                    value={filters.sort}
                    onChange={(event) => update({ sort: event.target.value as SortKey })}
                    className="min-h-11 rounded-lg border border-line bg-surface px-2"
                  >
                    {SORT_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t(`category.${key}`)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {filtered.length ? (
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {filtered.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <p className="py-10 text-center text-muted">{t("category.empty")}</p>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  )
}
