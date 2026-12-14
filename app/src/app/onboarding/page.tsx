import { ArtistDNAOnboarding } from "@/components/artist-dna/onboarding-wizard"

export const metadata = {
  title: "Onboarding - ShowBiz",
  description: "Complete o seu Artist DNA",
}

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-5xl py-2 sm:py-4">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--sb-gold-soft))]">Configuração inicial</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Complete o seu Artist DNA</h1>
        <p className="max-w-2xl text-muted-foreground">Defina a base profissional da sua carreira para desbloquear o perfil público e as oportunidades.</p>
      </div>
      <ArtistDNAOnboarding />
    </div>
  )
}
