"use client"

import { useTranslation } from "react-i18next"
import { formatRupiah } from "@/lib/utils"
import { LEVELS, PRICE_LIMIT, PRICE_STEP } from "../constants"
import type { Filters } from "../types"

interface FilterPanelProps {
  filters: Filters
  brands: { name: string; count: number }[]
  onChange: (patch: Partial<Filters>) => void
  onClear: () => void
}

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])

export function FilterPanel({ filters, brands, onChange, onClear }: Readonly<FilterPanelProps>) {
  const { t } = useTranslation()

  return (
    <div className="space-y-5 text-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-bold">{t("category.filters")}</h2>
        <button type="button" onClick={onClear} className="min-h-11 text-xs font-semibold text-brand">
          {t("category.clear")}
        </button>
      </div>
      <label className="block">
        <span className="font-semibold">{t("category.price")}</span>
        <input
          type="range"
          min={0}
          max={PRICE_LIMIT}
          step={PRICE_STEP}
          value={filters.maxPrice}
          onChange={(event) => onChange({ maxPrice: Number(event.target.value) })}
          className="h-11 w-full accent-brand"
        />
        <span className="text-xs text-muted">{formatRupiah(filters.maxPrice)}</span>
      </label>
      <fieldset>
        <legend className="font-semibold">{t("category.brand")}</legend>
        {brands.map(({ name, count }) => (
          <label key={name} className="flex min-h-11 items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              checked={filters.brands.includes(name)}
              onChange={() => onChange({ brands: toggle(filters.brands, name) })}
            />
            <span className="flex-1">{name}</span>
            <span className="text-muted">({count})</span>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="font-semibold">{t("category.level")}</legend>
        {LEVELS.map((level) => (
          <label key={level} className="flex min-h-11 items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              checked={filters.levels.includes(level)}
              onChange={() => onChange({ levels: toggle(filters.levels, level) })}
            />
            {t(`level.${level}`)}
          </label>
        ))}
      </fieldset>
    </div>
  )
}
