"use client"

import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { MAX_COMPARE } from "@/lib/constants"

interface GearContextData {
  compareIds: string[]
  wishlistIds: string[]
  addCompare: (id: string) => boolean
  removeCompare: (id: string) => void
  clearCompare: () => void
  toggleWishlist: (id: string) => void
}

const GearContext = createContext<GearContextData | undefined>(undefined)

function useGearContext(): GearContextData {
  const context = useContext(GearContext)
  if (!context) throw new Error("useGearContext must be used within GearProvider")
  return context
}

const read = (key: string): string[] | null => {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "null")
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : null
  } catch {
    return null
  }
}

const write = (key: string, value: string[]) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage can be unavailable (private mode): the app keeps working in memory
  }
}

function GearProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setCompareIds(read("pg-compare") ?? ["voltra-x24", "arena-vertex-12", "nusa-control-33"])
    setWishlistIds(read("pg-wishlist") ?? [])
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    write("pg-compare", compareIds)
    write("pg-wishlist", wishlistIds)
  }, [compareIds, wishlistIds, isLoaded])

  const addCompare = useCallback(
    (id: string) => {
      if (compareIds.includes(id)) return true
      if (compareIds.length >= MAX_COMPARE) return false
      setCompareIds([...compareIds, id])
      return true
    },
    [compareIds],
  )
  const removeCompare = useCallback((id: string) => setCompareIds((ids) => ids.filter((item) => item !== id)), [])
  const clearCompare = useCallback(() => setCompareIds([]), [])
  const toggleWishlist = useCallback(
    (id: string) => setWishlistIds((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])),
    [],
  )

  const value = useMemo(
    () => ({ compareIds, wishlistIds, addCompare, removeCompare, clearCompare, toggleWishlist }),
    [compareIds, wishlistIds, addCompare, removeCompare, clearCompare, toggleWishlist],
  )

  return <GearContext.Provider value={value}>{children}</GearContext.Provider>
}

export { GearProvider, useGearContext }
