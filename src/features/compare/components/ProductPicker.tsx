"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import { Select } from "@/components/ui/select"
import { CATEGORIES, GEAR_TYPES, MAX_COMPARE } from "@/lib/constants"
import type { CategorySlug, GearType, RankedProduct } from "@/lib/types"
import { useGearContext } from "@/providers/GearProvider"

interface ProductPickerProps {
  products: RankedProduct[]
  selected: RankedProduct[]
}

/** Three steps: sport, then gear type, then product name. */
export function ProductPicker({ products, selected }: Readonly<ProductPickerProps>) {
  const { t } = useTranslation()
  const { addCompare, clearCompare } = useGearContext()
  // null = not touched yet, so follow what is already being compared
  const [pickedSport, setPickedSport] = useState<CategorySlug | null>(null)
  const [pickedType, setPickedType] = useState<GearType | "" | null>(null)

  const first = selected[0]
  const sport = pickedSport ?? first?.category ?? ""
  const type = pickedType ?? first?.type ?? ""
  const isFull = selected.length >= MAX_COMPARE

  const options = products.filter(
    (p) => p.category === sport && p.type === type && !selected.some((item) => item.id === p.id),
  )

  const reset = () => {
    if (!selected.length) return
    clearCompare()
    toast.info(t("compare.switched"))
  }

  const onSport = (value: CategorySlug) => {
    if (value !== first?.category) reset()
    setPickedSport(value)
    setPickedType("")
  }

  const onType = (value: GearType) => {
    if (first && value !== first.type) reset()
    setPickedSport(sport || null)
    setPickedType(value)
  }

  const has = (category: string, gear?: GearType) =>
    products.some((p) => p.category === category && (!gear || p.type === gear))
  const optionLabel = (label: string, isAvailable: boolean) =>
    isAvailable ? label : `${label} (${t("category.soon")})`

  return (
    <div className="mb-6 grid gap-3 rounded-xl border border-line p-3 sm:grid-cols-3">
      <label className="space-y-1 text-sm font-semibold">
        <span>1. {t("compare.sport")}</span>
        <Select value={sport} onChange={(event) => onSport(event.target.value as CategorySlug)}>
          <option value="" disabled>
            {t("compare.chooseSport")}
          </option>
          {CATEGORIES.map((item) => (
            <option key={item.slug} value={item.slug} disabled={!has(item.slug)}>
              {optionLabel(item.name, has(item.slug))}
            </option>
          ))}
        </Select>
      </label>
      <label className="space-y-1 text-sm font-semibold">
        <span>2. {t("compare.gear")}</span>
        <Select value={type} disabled={!sport} onChange={(event) => onType(event.target.value as GearType)}>
          <option value="" disabled>
            {t("compare.chooseGear")}
          </option>
          {GEAR_TYPES.map((gear) => (
            <option key={gear} value={gear} disabled={!has(sport, gear)}>
              {optionLabel(t(`category.${gear}`), !sport || has(sport, gear))}
            </option>
          ))}
        </Select>
      </label>
      <label className="space-y-1 text-sm font-semibold">
        <span>3. {t("compare.product")}</span>
        <Select
          value=""
          disabled={!type || isFull || !options.length}
          onChange={(event) => addCompare(event.target.value)}
          className="border-brand text-brand"
        >
          <option value="" disabled>
            {type && !options.length ? t("compare.noProduct") : `+ ${t("compare.add")}`}
          </option>
          {options.map((p) => (
            <option key={p.id} value={p.id}>
              {p.brand} {p.model}
            </option>
          ))}
        </Select>
      </label>
      {isFull && <p className="text-xs text-muted sm:col-span-3">{t("compare.maxReached")}</p>}
    </div>
  )
}
