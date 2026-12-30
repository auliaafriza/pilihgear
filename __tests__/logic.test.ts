import { PRODUCTS } from "@/lib/data/products"
import type { Product } from "@/lib/types"
import { getMarketplaceLink } from "@/lib/utils/affiliate"
import { rankProducts } from "@/lib/utils/ranking"

const make = (patch: Partial<Product>): Product => ({ ...PRODUCTS[0], ...patch })

describe("rankProducts", () => {
  it("combines 50% survey and 50% sales", () => {
    const [top] = rankProducts([make({ unitsSold: 100, surveyAverage: 3, surveyCount: 30 })])
    expect(top.score).toBe(75)
  })

  it("uses sales only below 30 respondents", () => {
    const [top] = rankProducts([make({ unitsSold: 10, surveyAverage: 5, surveyCount: 29 })])
    expect(top).toMatchObject({ score: 100, hasEnoughSurvey: false })
  })

  it("breaks ties by the cheaper price and survives zero sales", () => {
    const ranked = rankProducts([
      make({ id: "expensive", priceIdr: 2, unitsSold: 0, surveyAverage: null }),
      make({ id: "cheap", priceIdr: 1, unitsSold: 0, surveyAverage: null }),
    ])
    expect(ranked.map((p) => [p.id, p.score])).toEqual([
      ["cheap", 0],
      ["expensive", 0],
    ])
  })
})

describe("getMarketplaceLink", () => {
  it("prefers the affiliate link", () => {
    const product = make({ affiliateLinks: { shopee: "https://example.com/a" } })
    expect(getMarketplaceLink(product, "shopee")).toEqual({ url: "https://example.com/a", isAffiliate: true })
  })

  it("falls back to a non-affiliate search", () => {
    const link = getMarketplaceLink(make({}), "tokopedia")
    expect(link.isAffiliate).toBe(false)
    expect(link.url).toContain("tokopedia.com/search?q=raket%20padel")
  })
})
