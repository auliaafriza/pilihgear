import type { PlayerLevel } from "@/lib/types"
import type { Filters, SortKey } from "./types"

export const PRICE_LIMIT = 10_000_000
export const PRICE_STEP = 50_000
export const LEVELS: PlayerLevel[] = ["beginner", "intermediate", "advanced"]
export const SORT_KEYS: SortKey[] = ["popular", "priceAsc", "priceDesc"]
export const INITIAL_FILTERS: Filters = {
  type: "all",
  maxPrice: PRICE_LIMIT,
  brands: [],
  levels: [],
  sort: "popular",
}
