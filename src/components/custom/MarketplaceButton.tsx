"use client"

import { useTranslation } from "react-i18next"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MARKETPLACES } from "@/lib/constants"
import type { Marketplace, Product } from "@/lib/types"
import { getMarketplaceLink } from "@/lib/utils/affiliate"

interface MarketplaceButtonProps {
  product: Product
  marketplace: Marketplace
  variant?: "primary" | "outline"
  className?: string
}

export function MarketplaceButton({ product, marketplace, variant, className }: Readonly<MarketplaceButtonProps>) {
  const { t } = useTranslation()
  const { url, isAffiliate } = getMarketplaceLink(product, marketplace)
  const name = MARKETPLACES.find((item) => item.key === marketplace)?.name ?? marketplace

  return (
    <Button asChild variant={variant} className={className}>
      <a href={url} target="_blank" rel={isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}>
        {t(isAffiliate ? "product.viewOn" : "product.searchOn", { name })}
        <ExternalLink aria-hidden className="size-3.5 shrink-0" />
      </a>
    </Button>
  )
}
