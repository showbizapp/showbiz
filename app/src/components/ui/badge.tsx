import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50 focus:ring-offset-0",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(227,181,92,0.28)] bg-[rgba(227,181,92,0.14)] text-[hsl(var(--sb-gold-soft))]",
        accent:
          "border-[rgb(var(--sb-accent-rgb)/0.28)] bg-[rgb(var(--sb-accent-rgb)/0.14)] text-[hsl(var(--sb-accent-soft))]",
        secondary:
          "border-white/10 bg-white/[0.06] text-foreground",
        destructive:
          "border-red-500/20 bg-red-500/12 text-red-300",
        outline: "border-white/12 text-foreground bg-transparent",
        success:
          "border-emerald-500/20 bg-emerald-500/12 text-emerald-300",
        warning:
          "border-amber-400/20 bg-amber-400/12 text-amber-200",
        info:
          "border-sky-400/20 bg-sky-400/12 text-sky-200",
        muted:
          "border-white/10 bg-white/[0.04] text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
