import type { GearType, PlayerLevel } from "@/lib/types"

export type SortKey = "popular" | "priceAsc" | "priceDesc"

export interface Filters {
  type: GearType | "all"
  maxPrice: number
  brands: string[]
  levels: PlayerLevel[]
  sort: SortKey
}
