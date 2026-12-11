import { ArtistDNAOnboarding } from "@/components/artist-dna/onboarding-wizard"

export const metadata = {
  title: "Onboarding — ShowBiz",
  description: "Complete seu perfil de artista",
}

export default function OnboardingPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <ArtistDNAOnboarding />
    </div>
  )
}