"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-extrabold">{t("error.notFound")}</h1>
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-brand">
        {t("error.home")}
      </Link>
    </div>
  )
}
