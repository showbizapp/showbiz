import * as React from "react"

import { cn } from "@/lib/utils"

type CardSurface = "primary" | "secondary" | "floating" | "inner" | "plain"

const surfaceClass: Record<CardSurface, string> = {
  primary: "sb-surface sb-surface--primary",
  secondary: "sb-surface sb-surface--secondary",
  floating: "sb-surface sb-surface--floating",
  inner: "sb-surface sb-surface--inner",
  plain:
    "rounded-2xl border border-[var(--sb-surface-border,rgba(255,255,255,0.10))] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015)),linear-gradient(180deg,var(--sb-surface-tint-1,rgba(16,22,38,0.58)),var(--sb-surface-tint-2,rgba(10,14,24,0.44)))] text-card-foreground shadow-[0_10px_36px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl",
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: CardSurface
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, surface = "plain", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(surfaceClass[surface], "text-card-foreground", className)}
      {...props}
    />
  )
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight text-foreground", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
