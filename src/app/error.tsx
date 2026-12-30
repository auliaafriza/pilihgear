"use client"

import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

export default function ErrorPage({ reset }: Readonly<{ error: Error; reset: () => void }>) {
  const { t } = useTranslation()
  return (
    <div className="space-y-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold">{t("error.title")}</h1>
      <Button onClick={reset}>{t("error.retry")}</Button>
    </div>
  )
}
