"use client"

import { useTranslation } from "react-i18next"
import { APP_NAME, APP_TAGLINE } from "@/lib/constants"

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="mt-16 border-t border-line bg-brand-soft">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-8 text-sm text-muted">
        <p className="font-bold text-ink">
          {APP_NAME} · {APP_TAGLINE}
        </p>
        <p>{t("footer.note")}</p>
        <p>{t("product.affiliateNote")}</p>
        <p className="font-semibold">{t("demo.banner")}</p>
      </div>
    </footer>
  )
}
