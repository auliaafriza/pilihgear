"use client"

import type { ReactNode } from "react"
import { GearProvider } from "./GearProvider"
import { I18nProvider } from "./I18nProvider"
import { QueryProvider } from "./QueryProvider"

export function AppProvider({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <QueryProvider>
      <I18nProvider>
        <GearProvider>{children}</GearProvider>
      </I18nProvider>
    </QueryProvider>
  )
}
