"use client"

import { useTranslation } from "react-i18next"
import { ProductCard } from "@/components/custom/ProductCard"
import { useGearContext } from "@/providers/GearProvider"
import { useGetProducts } from "@/services/products/list/get"

export function WishlistPage() {
  const { t } = useTranslation()
  const { data = [] } = useGetProducts()
  const { wishlistIds } = useGearContext()
  const saved = data.filter((p) => wishlistIds.includes(p.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold">{t("wishlist.title")}</h1>
      {saved.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">{t("wishlist.empty")}</p>
      )}
    </div>
  )
}
