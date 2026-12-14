import * as React from "react"
import { cn } from "@/lib/utils"

export function PageContainer({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-6", className)} {...props} />
}
