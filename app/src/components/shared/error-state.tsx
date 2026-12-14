import * as React from "react"
import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ErrorStateProps = {
  title?: string
  message: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({ title = "Ocorreu um erro", message, onRetry, className }: ErrorStateProps) {
  return (
    <div className={cn("rounded-2xl border border-red-500/20 bg-red-500/[0.06] p-5", className)} role="alert">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-300" aria-hidden="true">
          <AlertCircle className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-red-100">{title}</p>
          <p className="mt-1 text-sm text-red-200/90">{message}</p>
          {onRetry ? (
            <Button variant="outline" size="sm" className="mt-3" onClick={onRetry}>
              Tentar novamente
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
