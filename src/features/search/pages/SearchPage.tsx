"use client"

import { useTranslation } from "react-i18next"
import { useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/custom/ProductCard"
import { SearchBar } from "@/components/custom/SearchBar"
import { useGetProducts } from "@/services/products/list/get"

export function SearchPage() {
  const { t } = useTranslation()
  const { data = [] } = useGetProducts()
  const query = useSearchParams().get("q")?.trim() ?? ""
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = data.filter((p) => {
    const text = `${p.brand} ${p.model} ${p.category} ${p.type}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-4 py-8">
      <h1 className="text-3xl font-extrabold">{t("search.title")}</h1>
      <SearchBar defaultValue={query} />
      {query && <p className="text-sm text-muted">{t("search.results", { query })}</p>}
      {results.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">{t("search.empty")}</p>
      )}
    </div>
  )
}
