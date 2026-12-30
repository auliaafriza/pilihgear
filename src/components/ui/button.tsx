import type { ButtonHTMLAttributes } from "react"
import { Slot } from "@radix-ui/react-slot"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white hover:bg-brand-dark",
        outline: "border border-line bg-surface text-ink hover:border-brand hover:text-brand",
        ghost: "text-muted hover:bg-brand-soft hover:text-brand",
      },
    },
    defaultVariants: { variant: "primary" },
  },
)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, asChild, type = "button", ...props }: Readonly<ButtonProps>) {
  const Component = asChild ? Slot : "button"
  return <Component className={cn(buttonVariants({ variant }), className)} {...(asChild ? {} : { type })} {...props} />
}
