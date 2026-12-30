"use client"

import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { z } from "zod"

const searchSchema = z.object({ query: z.string().trim().min(1).max(80) })
type SearchFormData = z.infer<typeof searchSchema>

export function SearchBar({ defaultValue = "" }: Readonly<{ defaultValue?: string }>) {
  const { t } = useTranslation()
  const router = useRouter()
  const { register, handleSubmit } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    mode: "onChange",
    values: { query: defaultValue },
  })

  return (
    <form
      role="search"
      onSubmit={handleSubmit(({ query }) => router.push(`/search?q=${encodeURIComponent(query)}`))}
      className="flex w-full max-w-md items-center gap-2 rounded-full border border-line bg-surface py-1 pl-4 pr-1 shadow-card"
    >
      <Search aria-hidden className="size-4 shrink-0 text-muted" />
      <input
        {...register("query")}
        aria-label={t("nav.search")}
        placeholder={t("home.searchPlaceholder")}
        className="min-h-11 min-w-0 flex-1 bg-transparent text-sm outline-none"
      />
      <button
        type="submit"
        aria-label={t("nav.search")}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white"
      >
        <ArrowRight aria-hidden className="size-5" />
      </button>
    </form>
  )
}
