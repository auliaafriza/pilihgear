import { MIN_SURVEY_RESPONDENTS, SURVEY_WEIGHT } from "@/lib/constants"
import type { Product, RankedProduct } from "@/lib/types"

/**
 * score = 50% survey (1-5 scaled to 0-100) + 50% sales (relative to the best seller of the same category and type).
 * Products with fewer than MIN_SURVEY_RESPONDENTS answers are scored on sales only.
 * Affiliate commission is deliberately not an input.
 */
export const rankProducts = (products: Product[]): RankedProduct[] => {
  const groupKey = (p: Product) => `${p.category}:${p.type}`
  const best = new Map<string, number>()
  products.forEach((p) => best.set(groupKey(p), Math.max(best.get(groupKey(p)) ?? 0, p.unitsSold)))

  return products
    .map((p) => {
      const top = best.get(groupKey(p)) ?? 0
      const sales = top > 0 ? (p.unitsSold / top) * 100 : 0
      const hasEnoughSurvey = p.surveyAverage !== null && p.surveyCount >= MIN_SURVEY_RESPONDENTS
      const survey = hasEnoughSurvey ? (((p.surveyAverage as number) - 1) / 4) * 100 : 0
      const score = hasEnoughSurvey ? survey * SURVEY_WEIGHT + sales * (1 - SURVEY_WEIGHT) : sales
      return { ...p, score: Math.round(score), hasEnoughSurvey }
    })
    .sort((a, b) => b.score - a.score || a.priceIdr - b.priceIdr)
}
