import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Toaster } from "sonner"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { APP_NAME, APP_TAGLINE } from "@/lib/constants"
import { AppProvider } from "@/providers/AppProvider"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: `${APP_NAME} · ${APP_TAGLINE}`, template: `%s · ${APP_NAME}` },
  description: "Compare sports gear before you buy. Padel, badminton, tennis, running, pilates and more.",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          <main id="content" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
        </AppProvider>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}
