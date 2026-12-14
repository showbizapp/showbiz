# Design System — Hybrid Premium Glass (v1, implementação inicial)

## Direção
- Estilo: Hybrid Premium Glass (glassmorphism controlado + sofisticação dark premium + acento dourado ShowBiz).
- Identidade: angolana, premium, tecnológica, legível.

## Tokens principais (em `app/src/app/globals.css`)
- Base/shadcn: `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--ring`, `--radius`.
- Marca/estado: `--sb-gold`, `--sb-gold-soft`, `--sb-blue`, `--sb-success`, `--sb-warning`, `--sb-danger`.
- Glass: `--glass-bg`, `--glass-bg-strong`, `--glass-border`, `--glass-border-strong`, `--glass-highlight`, `--glass-blur`, `--glass-shadow`, `--glass-shadow-hover`.
- Fundo: `--bg-gradient-a/b` + gradientes radiais no `body`.

## Utilitários
- `.sb-glass`, `.sb-glass-strong`, `.sb-glass-hover`, `.sb-surface`, `.sb-gold-text`.
- Fallback acessível: reduz blur/transparência em `prefers-reduced-motion/reduce` e `prefers-contrast: more`.
- Aliases legacy mantidos: `.tahoe-glass`, `.tahoe-surface`.

## Tipografia
- Geist (`--font-geist-sans`) + Geist Mono.
- Hierarquia: labels uppercase tracking, títulos `font-semibold tracking-tight`, texto secundário `text-muted-foreground`.

## Princípios
- Legibilidade primeiro; blur/transparência moderados.
- Dourado apenas para destaque/ação/identidade.
- Superfícies consistentes, bordas suaves, sombras profundas.
- Preservar APIs dos componentes existentes.
