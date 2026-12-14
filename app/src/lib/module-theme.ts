export type ModuleKey =
  | "dashboard"
  | "artist-dna"
  | "content"
  | "leads"
  | "bookings"
  | "epk"
  | "analytics"
  | "settings"

const MODULE_BY_ROUTE: Array<{ prefix: string; key: ModuleKey }> = [
  { prefix: "/dashboard", key: "dashboard" },
  { prefix: "/artist-dna", key: "artist-dna" },
  { prefix: "/content", key: "content" },
  { prefix: "/leads", key: "leads" },
  { prefix: "/bookings", key: "bookings" },
  { prefix: "/epk", key: "epk" },
  { prefix: "/analytics", key: "analytics" },
  { prefix: "/settings", key: "settings" },
]

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(prefix + "/")
}

/**
 * Resolves the active product module from a pathname.
 * Returns null for auth/public/unknown routes so the shell can stay neutral.
 */
export function resolveModule(pathname: string): ModuleKey | null {
  for (const entry of MODULE_BY_ROUTE) {
    if (matchesPrefix(pathname, entry.prefix)) return entry.key
  }
  return null
}

export function isAuthRoute(pathname: string): boolean {
  return pathname === "/login" || pathname === "/registo"
}

export function isPublicProfileRoute(pathname: string): boolean {
  return pathname === "/p" || pathname.startsWith("/p/")
}

export function isVisualLabRoute(pathname: string): boolean {
  return pathname === "/visual-lab" || pathname.startsWith("/visual-lab/")
}
