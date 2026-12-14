import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type LoadingStateProps = {
  lines?: number
  className?: string
}

export function LoadingState({ lines = 4, className }: LoadingStateProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-56" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton key={i} className={cn("h-10 w-full", i === lines - 1 && "w-2/3")} />
        ))}
      </CardContent>
    </Card>
  )
}
