"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Box, Diamond, Scale, Weight } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { GearArt } from "@/components/custom/GearArt"
import { MarketplaceButton } from "@/components/custom/MarketplaceButton"
import { ScoreBadge } from "@/components/custom/ScoreBadge"
import { WishlistButton } from "@/components/custom/WishlistButton"
import { Button } from "@/components/ui/button"
import { CATEGORIES, MARKETPLACES } from "@/lib/constants"
import type { Locale } from "@/lib/types"
import { cn, formatDate, formatRupiah } from "@/lib/utils"
import { useGearContext } from "@/providers/GearProvider"
import { useGetProducts } from "@/services/products/list/get"

const SPEC_ICONS = [Box, Diamond, Weight, Scale]
const VIEWS = ["rotate-0", "-rotate-45", "rotate-45", "-scale-x-100"]

export function ProductPage({ id }: Readonly<{ id: string }>) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language as Locale
  const { data = [] } = useGetProducts()
  const { addCompare } = useGearContext()
  const [view, setView] = useState(0)
  const product = data.find((p) => p.id === id)

  if (!product) return <p className="py-20 text-center text-muted">{t("product.notFound")}</p>

  const category = CATEGORIES.find((item) => item.slug === product.category)
  const name = `${product.brand} ${product.model}`
  const hasAffiliate = Object.values(product.affiliateLinks).some(Boolean)

  const onCompare = () => {
    if (addCompare(product.id)) toast.success(t("product.added"))
    else toast.error(t("product.full"))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <nav aria-label="breadcrumb" className="pb-4 text-xs text-muted">
        <Link href="/">{t("nav.home")}</Link> / <Link href={`/sports/${product.category}`}>{category?.name}</Link> /{" "}
        {name}
      </nav>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex min-w-0 flex-col-reverse gap-3 sm:flex-row sm:items-start">
          <div className="flex gap-2 sm:flex-col">
            {VIEWS.map((rotation, index) => (
              <button
                key={rotation}
                type="button"
                aria-pressed={view === index}
                aria-label={`${name} ${index + 1}`}
                onClick={() => setView(index)}
                className={cn("size-16 rounded-lg border border-line p-1", view === index && "border-2 border-brand")}
              >
                <GearArt kind={product.art} color={product.color} className={rotation} />
              </button>
            ))}
          </div>
          <div className="aspect-square w-full min-w-0 rounded-2xl bg-brand-soft p-6">
            <GearArt kind={product.art} color={product.color} label={name} className={VIEWS[view]} />
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <h1 className="text-3xl font-extrabold">{name}</h1>
            <WishlistButton id={product.id} />
          </div>
          <ScoreBadge product={product} />
          <p className="text-2xl font-extrabold">{formatRupiah(product.priceIdr)}</p>
          <p className="text-muted">{product.description[locale]}</p>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Object.entries(product.specs)
              .slice(0, 4)
              .map(([key, value], index) => {
                const Icon = SPEC_ICONS[index]
                return (
                  <div key={key} className="text-center">
                    <Icon aria-hidden className="mx-auto mb-1 size-6 text-brand" />
                    <dt className="text-xs text-muted">{t(`spec.${key}`)}</dt>
                    <dd className="text-sm font-semibold">{value}</dd>
                  </div>
                )
              })}
          </dl>
          <div className="grid gap-2">
            {MARKETPLACES.map((marketplace, index) => (
              <MarketplaceButton
                key={marketplace.key}
                product={product}
                marketplace={marketplace.key}
                variant={index === 0 ? "primary" : "outline"}
              />
            ))}
            <Button variant="ghost" onClick={onCompare}>
              {t("product.addCompare")}
            </Button>
          </div>
          <p className="text-xs text-muted">{t(hasAffiliate ? "product.affiliateNote" : "product.noAffiliate")}</p>
          <p className="text-xs text-muted">
            {t("product.checked", { date: formatDate(product.dataCheckedAt, locale) })}
          </p>
        </div>
      </div>
    </div>
  )
}
