import { FileText } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
              <CardDescription>Este módulo será ligado ao Artist DNA e aos conteúdos existentes.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Por agora, o perfil público/EPK base já está disponível em <span className="text-foreground">Artist DNA → Perfil público</span>.
        </CardContent>
      </Card>
    </div>
  )
}
