"use client"

import { useTranslation } from "react-i18next"
import { X } from "lucide-react"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { MarketplaceButton } from "@/components/custom/MarketplaceButton"
import { ScoreBadge } from "@/components/custom/ScoreBadge"
import { MARKETPLACES, MAX_COMPARE } from "@/lib/constants"
import type { RankedProduct } from "@/lib/types"
import { formatRupiah } from "@/lib/utils"
import { useGearContext } from "@/providers/GearProvider"
import { useGetProducts } from "@/services/products/list/get"
import { CompareTable } from "../components/CompareTable"

export function ComparePage() {
  const { t } = useTranslation()
  const { data = [] } = useGetProducts()
  const { compareIds, addCompare, removeCompare } = useGearContext()
  const selected = compareIds.map((id) => data.find((p) => p.id === id)).filter((p): p is RankedProduct => Boolean(p))
  // only the same kind of gear can be compared
  const first = selected[0]
  const available = data.filter(
    (p) => !compareIds.includes(p.id) && (!first || (p.category === first.category && p.type === first.type)),
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{t("compare.title")}</h1>
          <p className="text-sm text-muted">{t("compare.subtitle")}</p>
        </div>
        {selected.length < MAX_COMPARE && (
          <label className="text-sm font-semibold">
            <span className="sr-only">{t("compare.add")}</span>
            <select
              value=""
              onChange={(event) => addCompare(event.target.value)}
              className="min-h-11 max-w-full rounded-lg border border-brand bg-surface px-3 text-brand"
            >
              <option value="" disabled>
                + {t("compare.add")}
              </option>
              {available.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.brand} {p.model}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {!selected.length ? (
        <p className="py-16 text-center text-muted">{t("compare.empty")}</p>
      ) : (
        <>
          <ul className="mb-6 grid gap-3 sm:grid-cols-3">
            {selected.map((product) => {
              const name = `${product.brand} ${product.model}`
              return (
                <li
                  key={product.id}
                  className="relative flex flex-col gap-2 rounded-xl border border-line p-3 shadow-card"
                >
                  <button
                    type="button"
                    onClick={() => removeCompare(product.id)}
                    aria-label={t("compare.remove", { name })}
                    className="absolute right-1 top-1 flex size-11 items-center justify-center text-muted"
                  >
                    <X aria-hidden className="size-4" />
                  </button>
                  <div className="mx-auto h-32 w-32">
                    <GearArt kind={product.art} color={product.color} />
                  </div>
                  <h2 className="font-bold">
                    <Link href={`/products/${product.id}`}>{name}</Link>
                  </h2>
                  <ScoreBadge product={product} />
                  <p className="text-lg font-extrabold">{formatRupiah(product.priceIdr)}</p>
                  <div className="mt-auto grid gap-2">
                    {MARKETPLACES.map((marketplace) => (
                      <MarketplaceButton
                        key={marketplace.key}
                        product={product}
                        marketplace={marketplace.key}
                        variant="outline"
                      />
                    ))}
                  </div>
                </li>
              )
            })}
          </ul>
          <CompareTable products={selected} />
        </>
      )}
    </div>
  )
}
