export type Locale = "en" | "id"

export type Localized = Record<Locale, string>

export type CategorySlug =
  "padel" | "pickleball" | "tennis" | "badminton" | "pilates" | "running" | "yoga" | "gym" | "football" | "futsal"

export type GearType = "racket" | "protector" | "shoes" | "balls" | "court" | "bags"

export type PlayerLevel = "beginner" | "intermediate" | "advanced"

export type Marketplace = "shopee" | "tokopedia" | "blibli"

export type ArtKind =
  | "padel"
  | "paddle"
  | "tennis"
  | "badminton"
  | "mat"
  | "shoe"
  | "ball"
  | "bag"
  | "grip"
  | "protector"
  | "bottle"
  | "towel"
  | "shirt"

export interface Product {
  id: string
  category: CategorySlug
  type: GearType
  brand: string
  model: string
  priceIdr: number
  level: PlayerLevel
  art: ArtKind
  color: string
  description: Localized
  specs: Record<string, string>
  unitsSold: number
  surveyAverage: number | null
  surveyCount: number
  dataCheckedAt: string
  affiliateLinks: Partial<Record<Marketplace, string>>
}

export interface RankedProduct extends Product {
  score: number
  hasEnoughSurvey: boolean
}
