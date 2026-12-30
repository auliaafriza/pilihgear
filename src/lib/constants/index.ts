import type { ArtKind, CategorySlug, GearType, Marketplace } from "@/lib/types"

export const APP_NAME = "PilihGear"
export const APP_TAGLINE = "Find Your Gear. Play Your Best."
export const MAX_COMPARE = 3
export const MIN_SURVEY_RESPONDENTS = 30
export const SURVEY_WEIGHT = 0.5

export const CATEGORIES: { slug: CategorySlug; name: string; art: ArtKind; color: string }[] = [
  { slug: "padel", name: "Padel", art: "padel", color: "#a3e635" },
  { slug: "pickleball", name: "Pickleball", art: "paddle", color: "#84cc16" },
  { slug: "tennis", name: "Tennis", art: "tennis", color: "#65a30d" },
  { slug: "badminton", name: "Badminton", art: "badminton", color: "#0ea5e9" },
  { slug: "pilates", name: "Pilates", art: "mat", color: "#f472b6" },
  { slug: "running", name: "Running", art: "shoe", color: "#f97316" },
  { slug: "yoga", name: "Yoga", art: "mat", color: "#8b5cf6" },
  { slug: "gym", name: "Gym", art: "grip", color: "#64748b" },
  { slug: "football", name: "Sepak Bola", art: "ball", color: "#16a34a" },
  { slug: "futsal", name: "Futsal", art: "ball", color: "#eab308" },
]

export const GEAR_TYPES: GearType[] = ["racket", "protector", "shoes", "balls", "court", "bags"]

export const MARKETPLACES: { key: Marketplace; name: string; searchUrl: string }[] = [
  { key: "shopee", name: "Shopee", searchUrl: "https://shopee.co.id/search?keyword=" },
  { key: "tokopedia", name: "Tokopedia", searchUrl: "https://www.tokopedia.com/search?q=" },
  { key: "blibli", name: "Blibli", searchUrl: "https://www.blibli.com/cari/" },
]
