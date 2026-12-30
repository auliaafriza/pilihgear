import type { ReactElement } from "react"

import { render } from "@testing-library/react"

import { AppProvider } from "@/providers/AppProvider"

export const renderWithApp = (ui: ReactElement) => render(<AppProvider>{ui}</AppProvider>)
