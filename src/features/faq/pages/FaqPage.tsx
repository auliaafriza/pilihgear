"use client"

import { useTranslation } from "react-i18next"
import { MessageCircleQuestion } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const QUESTIONS = [1, 2, 3, 4, 5, 6]

export function FaqPage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">{t("faq.title")}</h1>
      <p className="mb-6 text-sm text-muted">{t("faq.subtitle")}</p>
      <div className="grid gap-8 md:grid-cols-[1fr_260px]">
        <Accordion type="single" collapsible className="space-y-2">
          {QUESTIONS.map((n) => (
            <AccordionItem key={n} value={`q${n}`}>
              <AccordionTrigger>{t(`faq.q${n}`)}</AccordionTrigger>
              <AccordionContent>{t(`faq.a${n}`)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div aria-hidden className="hidden items-center justify-center rounded-full bg-brand-soft md:flex md:h-64">
          <MessageCircleQuestion className="size-28 text-brand" />
        </div>
      </div>
    </div>
  )
}
