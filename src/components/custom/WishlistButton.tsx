"use client"

import { useTranslation } from "react-i18next"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { useGearContext } from "@/providers/GearProvider"

export function WishlistButton({ id, className }: Readonly<{ id: string; className?: string }>) {
  const { t } = useTranslation()
  const { wishlistIds, toggleWishlist } = useGearContext()
  const isSaved = wishlistIds.includes(id)

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={t(isSaved ? "product.unsave" : "product.save")}
      onClick={() => toggleWishlist(id)}
      className={cn("inline-flex size-11 items-center justify-center rounded-full text-muted", className)}
    >
      <Heart aria-hidden className={cn("size-5", isSaved && "fill-rose text-rose")} />
    </button>
  )
}
