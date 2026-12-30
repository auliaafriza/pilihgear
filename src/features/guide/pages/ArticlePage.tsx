"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import { GearArt } from "@/components/custom/GearArt"
import { ARTICLES } from "@/lib/data/articles"
import type { Locale } from "@/lib/types"
import { formatDate } from "@/lib/utils"

export function ArticlePage({ slug }: Readonly<{ slug: string }>) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language as Locale
  const article = ARTICLES.find((item) => item.slug === slug)

  return (
    <article className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <Link href="/guide" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand">
        ← {t("guide.back")}
      </Link>
      {article && (
        <>
          <h1 className="text-3xl font-extrabold">{article.title[locale]}</h1>
          <p className="text-xs text-muted">
            {formatDate(article.publishedAt, locale)} · {t("guide.read", { count: article.readMinutes })}
          </p>
          <div className="h-56 rounded-2xl bg-brand-soft p-4">
            <GearArt kind={article.art} color={article.color} />
          </div>
          {article.body[locale].map((line) =>
            line.startsWith("## ") ? (
              <h2 key={line} className="pt-2 text-xl font-bold">
                {line.slice(3)}
              </h2>
            ) : (
              <p key={line} className="leading-relaxed">
                {line}
              </p>
            ),
          )}
          {article.sources && (
            <section className="border-t border-line pt-4 text-sm">
              <h2 className="font-bold">{t("guide.sources")}</h2>
              <p className="text-muted">{t("guide.sourcesNote")}</p>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center font-semibold text-brand underline"
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </article>
  )
}
