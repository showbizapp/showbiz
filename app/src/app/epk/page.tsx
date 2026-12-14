import Link from "next/link"
import { ArrowRight, FileText, Globe, Image as ImageIcon, UserRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const nextBlocks = [
  "Press kit gerado a partir do Artist DNA",
  "Galeria e destaques seleccionados a partir de Conteúdos",
  "Secção de contactos e booking para promotores",
]

export default function EpkPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--sb-accent-soft))]">Módulo</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">EPK Studio</h1>
        <p className="mt-2 text-muted-foreground">Press kit profissional e materiais de divulgação.</p>
      </div>

      <Card surface="secondary">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.22)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Em desenvolvimento</CardTitle>
              <CardDescription>Este módulo vai reunir o perfil, os conteúdos e os contactos num press kit pronto para partilhar.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-foreground">Próximos blocos</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              {nextBlocks.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--sb-accent))]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button variant="outline" size="sm" asChild>
              <Link href="/artist-dna"><UserRound className="mr-2 h-4 w-4" />Artist DNA</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/content"><ImageIcon className="mr-2 h-4 w-4" />Conteúdos</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/artist-dna">Perfil público <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" /> O perfil público/EPK base já está disponível no Artist DNA.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
