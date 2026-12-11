"use client"

import { Toaster as SonnerToaster } from "sonner"
import { useTheme } from "next-themes"

export function Toaster() {
  const { theme = "light" } = useTheme()

  return (
    <SonnerToaster
      theme={theme as "light" | "dark" | "system"}
      className="toaster data-[toast]:bg-background data-[toast]:text-foreground data-[toast]:border-border"
      position="bottom-right"
    />
  )
}