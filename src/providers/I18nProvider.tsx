"use client"

import { type ReactNode, useEffect } from "react"
import { I18nextProvider } from "react-i18next"
import { i18n } from "@/lib/utils/i18"

export function I18nProvider({ children }: Readonly<{ children: ReactNode }>) {
  useEffect(() => {
    try {
      if (window.localStorage.getItem("pg-lang") === "id") void i18n.changeLanguage("id")
    } catch {
      // keep the default language
    }
    const syncHtmlLang = (language: string) => (document.documentElement.lang = language)
    i18n.on("languageChanged", syncHtmlLang)
    return () => i18n.off("languageChanged", syncHtmlLang)
  }, [])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
