import * as React from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type GlassCardProps = React.ComponentProps<typeof Card> & {
  interactive?: boolean
}

export function GlassCard({ className, interactive = true, surface = "secondary", ...props }: GlassCardProps) {
  return (
    <Card
      surface={surface}
      className={cn(interactive && "sb-surface--interactive", className)}
      {...props}
    />
  )
}
