"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import type { RankedProduct } from "@/lib/types"
import { formatRupiah } from "@/lib/utils"
import { GearArt } from "./GearArt"
import { ScoreBadge } from "./ScoreBadge"
import { WishlistButton } from "./WishlistButton"

export function ProductCard({ product }: Readonly<{ product: RankedProduct }>) {
  const { t } = useTranslation()
  const name = `${product.brand} ${product.model}`

  return (
    <article className="relative flex min-w-0 flex-col gap-2 rounded-xl border border-line bg-surface p-3 shadow-card">
      <WishlistButton id={product.id} className="absolute right-1 top-1" />
      <div className="mx-auto h-28 w-28">
        <GearArt kind={product.art} color={product.color} />
      </div>
      <h3 className="text-sm font-bold leading-snug">{name}</h3>
      <ScoreBadge product={product} />
      <p className="mt-auto text-base font-extrabold">{formatRupiah(product.priceIdr)}</p>
      <Link
        href={`/products/${product.id}`}
        aria-label={`${t("product.view")}: ${name}`}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold hover:border-brand hover:text-brand"
      >
        {t("product.view")}
      </Link>
    </article>
  )
}
