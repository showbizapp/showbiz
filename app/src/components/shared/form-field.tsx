import * as React from "react"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type FormFieldProps = {
  id?: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

export function FormField({ id, label, hint, error, required, children, className }: FormFieldProps) {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId
  const hintId = hint ? `${fieldId}-hint` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const describedBy = error ? errorId : hintId

  const child = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        id: (children as React.ReactElement<{ id?: string }>).props.id ?? fieldId,
        "aria-invalid": error ? true : (children as React.ReactElement<{ "aria-invalid"?: unknown }>).props["aria-invalid"],
        "aria-describedby":
          (children as React.ReactElement<{ "aria-describedby"?: string }>).props["aria-describedby"] ?? describedBy,
      })
    : children

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={fieldId} className="text-sm font-medium text-foreground/90">
        {label} {required ? <span className="text-[hsl(var(--sb-gold-soft))]">*</span> : null}
      </Label>
      {child}
      {hint && !error ? <p id={hintId} className="text-xs text-muted-foreground">{hint}</p> : null}
      {error ? <p id={errorId} className="text-xs text-red-300" role="alert">{error}</p> : null}
    </div>
  )
}
