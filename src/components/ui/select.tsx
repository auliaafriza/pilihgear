import type { SelectHTMLAttributes } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function Select({ className, children, ...props }: Readonly<SelectHTMLAttributes<HTMLSelectElement>>) {
  return (
    <span className="relative block">
      <select
        className={cn(
          "min-h-11 w-full appearance-none rounded-lg border border-line bg-surface pl-3 pr-10 text-sm disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" />
    </span>
  )
}
