import { MARKETPLACES } from "@/lib/constants"
import type { Marketplace, Product } from "@/lib/types"

const SEARCH_KEYWORDS: Record<Product["type"], string> = {
  racket: "raket",
  shoes: "sepatu olahraga",
  balls: "bola",
  protector: "protektor",
  court: "perlengkapan lapangan",
  bags: "tas olahraga",
}

/** Affiliate link when configured, otherwise a plain (non-affiliate) marketplace search. */
export const getMarketplaceLink = (product: Product, marketplace: Marketplace) => {
  const affiliate = product.affiliateLinks[marketplace]
  if (affiliate) return { url: affiliate, isAffiliate: true }
  const target = MARKETPLACES.find((item) => item.key === marketplace)
  const keyword = `${SEARCH_KEYWORDS[product.type]} ${product.category}`
  return { url: `${target?.searchUrl ?? ""}${encodeURIComponent(keyword)}`, isAffiliate: false }
}
