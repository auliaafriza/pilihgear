"use client"

import { useTranslation } from "react-i18next"
import type { RankedProduct } from "@/lib/types"

export function ScoreBadge({ product }: Readonly<{ product: RankedProduct }>) {
  const { t } = useTranslation()
  return (
    <p className="text-xs text-muted">
      <span className="mr-1 rounded bg-brand-soft px-1.5 py-0.5 font-bold text-brand">
        {t("product.score")} {product.score}
      </span>
      {product.hasEnoughSurvey ? t("product.answers", { count: product.surveyCount }) : t("product.salesOnly")}
    </p>
  )
}
