import { type ClassValue, clsx } from "clsx"
import dayjs from "dayjs"
import { twMerge } from "tailwind-merge"
import type { Locale } from "@/lib/types"

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const formatRupiah = (value: number) => `Rp${value.toLocaleString("id-ID")}`

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(dayjs(iso).toDate())
