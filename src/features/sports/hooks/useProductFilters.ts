import { useMemo, useState } from "react"
import { GEAR_TYPES } from "@/lib/constants"
import type { RankedProduct } from "@/lib/types"
import { INITIAL_FILTERS } from "../constants"
import type { Filters } from "../types"

export const applyFilters = (products: RankedProduct[], filters: Filters) => {
  const result = products.filter(
    (p) =>
      (filters.type === "all" || p.type === filters.type) &&
      p.priceIdr <= filters.maxPrice &&
      (!filters.brands.length || filters.brands.includes(p.brand)) &&
      (!filters.levels.length || filters.levels.includes(p.level)),
  )
  if (filters.sort === "priceAsc") return result.sort((a, b) => a.priceIdr - b.priceIdr)
  if (filters.sort === "priceDesc") return result.sort((a, b) => b.priceIdr - a.priceIdr)
  // scores are relative within a gear type, so keep each type together (rackets first)
  return result.sort((a, b) => GEAR_TYPES.indexOf(a.type) - GEAR_TYPES.indexOf(b.type))
}

export function useProductFilters(products: RankedProduct[]) {
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS)
  const filtered = useMemo(() => applyFilters(products, filters), [products, filters])
  const update = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }))
  const clear = () => setFilters(INITIAL_FILTERS)
  return { filters, filtered, update, clear }
}
