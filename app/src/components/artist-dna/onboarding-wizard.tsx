"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { createBrowserClient } from "@supabase/ssr"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Check, ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"

const artistDNA_Schemas = {
  step1: z.object({
    displayName: z.string().min(2, "Nome artístico é obrigatório"),
    fullName: z.string().min(2, "Nome completo é obrigatório"),
    stageName: z.string().optional(),
  }),
  step2: z.object({
    genre: z.string().min(1, "Gênero é obrigatório"),
    instruments: z.array(z.string()).min(1, "Pelo menos um instrumento é obrigatório"),
    voiceType: z.enum(["soprano", "mezzo", "contralto", "tenor", "baritone", "bass", "other"]),
  }),
  step3: z.object({
    biography: z.string().min(50, "Biografia deve ter pelo menos 50 caracteres"),
    location: z.string().min(2, "Localização é obrigatória"),
    website: z.string().url("Website inválido").optional(),
  }),
  step4: z.object({
    experience: z.string().min(100, "Descrição de experiência é obrigatória"),
    achievements: z.string().optional(),
    socialLinks: z.object({
      instagram: z.string().url("Instagram inválido").optional(),
      facebook: z.string().url("Facebook inválido").optional(),
      tiktok: z.string().url("TikTok inválido").optional(),
      youtube: z.string().url("YouTube inválido").optional(),
    }),
  }),
  step5: z.object({
    goals: z.array(z.string()).min(1, "Pelo menos um objetivo é obrigatório"),
    marketingFocus: z.array(z.string()).min(1, "Pelo menos uma área de foco é obrigatória"),
  }),
  step6: z.object({
    preferredContact: z.enum(["whatsapp", "email", "instagram"]),
    contactInfo: z.string().min(1, "Contacto é obrigatório"),
    availability: z.string().min(1, "Disponibilidade é obrigatória"),
  }),
  step7: z.object({
    rider: z.object({
      technical: z.string().optional(),
      hospitality: z.string().optional(),
    }),
    requirements: z.array(z.string()).optional(),
  }),
  step8: z.object({
    media: z.object({
      profileImage: z.string().optional(),
      coverImage: z.string().optional(),
    }),
    links: z.array(z.object({
      type: z.string(),
      url: z.string().url("URL inválido"),
    })).optional(),
  }),
  step9: z.object({
    commercial: z.object({
      canPerform: z.boolean(),
      feeRange: z.string().optional(),
    }),
    rights: z.object({
      canRecord: z.boolean(),
      canPublish: z.boolean(),
    }),
  }),
  step10: z.object({
    review: z.boolean().refine(val => val === true, {
      message: "Precisa confirmar os dados",
    }),
  }),
}

type Step1Data = z.infer<typeof artistDNA_Schemas.step1>
type Step2Data = z.infer<typeof artistDNA_Schemas.step2>
type Step3Data = z.infer<typeof artistDNA_Schemas.step3>
type Step4Data = z.infer<typeof artistDNA_Schemas.step4>
type Step5Data = z.infer<typeof artistDNA_Schemas.step5>
type Step6Data = z.infer<typeof artistDNA_Schemas.step6>
type Step7Data = z.infer<typeof artistDNA_Schemas.step7>
type Step8Data = z.infer<typeof artistDNA_Schemas.step8>
type Step9Data = z.infer<typeof artistDNA_Schemas.step9>
type Step10Data = z.infer<typeof artistDNA_Schemas.step10>

const genres = ["Kizomba", "Semba", "Kuduro", "Afro Jazz", "Funk", "Hip Hop", "Salsa", "Reggae", "Gospel", "Pop", "Rock", "Outro"]
const instruments = ["Violão", "Cavaquinho", "Bateria", "Tamborim", "Kora", "Piano", "Guitarra", "Teclado", "Baixo", "Sambar", "Outro"]
const marketingFocus = ["Vendas", "Webinars", "Workshops", "Masterclasses", "Comunicado", "Parcerias"]

export function ArtistDNAOnboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const step1Form = useForm<Step1Data>({
    resolver: zodResolver(artistDNA_Schemas.step1),
    defaultValues: {
      displayName: "",
      fullName: "",
      stageName: "",
    }
  })

  const step2Form = useForm<Step2Data>({
    resolver: zodResolver(artistDNA_Schemas.step2),
    defaultValues: {
      genre: "",
      instruments: [],
      voiceType: "other",
    }
  })

  const step3Form = useForm<Step3Data>({
    resolver: zodResolver(artistDNA_Schemas.step3),
    defaultValues: {
      biography: "",
      location: "",
      website: "",
    }
  })

  const step4Form = useForm<Step4Data>({
    resolver: zodResolver(artistDNA_Schemas.step4),
    defaultValues: {
      experience: "",
      achievements: "",
      socialLinks: {
        instagram: "",
        facebook: "",
        tiktok: "",
        youtube: "",
      }
    }
  })

  const step5Form = useForm<Step5Data>({
    resolver: zodResolver(artistDNA_Schemas.step5),
    defaultValues: {
      goals: [],
      marketingFocus: [],
    }
  })

  const step6Form = useForm<Step6Data>({
    resolver: zodResolver(artistDNA_Schemas.step6),
    defaultValues: {
      preferredContact: "whatsapp",
      contactInfo: "",
      availability: "",
    }
  })

  const step7Form = useForm<Step7Data>({
    resolver: zodResolver(artistDNA_Schemas.step7),
    defaultValues: {
      rider: {
        technical: "",
        hospitality: "",
      },
      requirements: [],
    }
  })

  const step8Form = useForm<Step8Data>({
    resolver: zodResolver(artistDNA_Schemas.step8),
    defaultValues: {
      media: {
        profileImage: "",
        coverImage: "",
      },
      links: [],
    }
  })

  const step9Form = useForm<Step9Data>({
    resolver: zodResolver(artistDNA_Schemas.step9),
    defaultValues: {
      commercial: {
        canPerform: true,
        feeRange: "",
      },
      rights: {
        canRecord: true,
        canPublish: true,
      },
    }
  })

  const step10Form = useForm<Step10Data>({
    resolver: zodResolver(artistDNA_Schemas.step10),
    defaultValues: {
      review: false,
    }
  })

  const totalSteps = 10
  const progress = (currentStep / totalSteps) * 100

  const handleNext = async () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)

    const data = {
      step1: step1Form.getValues(),
      step2: step2Form.getValues(),
      step3: step3Form.getValues(),
      step4: step4Form.getValues(),
      step5: step5Form.getValues(),
      step6: step6Form.getValues(),
      step7: step7Form.getValues(),
      step8: step8Form.getValues(),
      step9: step9Form.getValues(),
    }

    try {
      const { error } = await supabase.from('artist_dna').insert({
        ...data,
        created_at: new Date().toISOString(),
      })

      if (error) throw error

      toast.success("Artist DNA criado com sucesso!")
      router.push("/dashboard")
    } catch (error) {
      toast.error("Erro ao criar Artist DNA")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Onboarding do Artist DNA</h1>
        <p className="text-muted-foreground">
          Etapa {currentStep} de {totalSteps} — Complete suas informações profissionais
        </p>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === 1 ? "Nome Artístico" :
             currentStep === 2 ? "Gênero e Instrumentos" :
             currentStep === 3 ? "Biografia e Localização" :
             currentStep === 4 ? "Experiência Profissional" :
             currentStep === 5 ? "Objetivos de Carreira" :
             currentStep === 6 ? "Contacto e Disponibilidade" :
             currentStep === 7 ? "Rider Técnico" :
             currentStep === 8 ? "Media e Links" :
             currentStep === 9 ? "Aspectos Comerciais" :
             "Revisão Final"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <form {...step1Form} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="displayName">Nome Artístico *</Label>
                <Input {...step1Form.register("displayName")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fullName">Nome Completo</Label>
                <Input {...step1Form.register("fullName")} />
              </div>
            </form>
          )}

          {currentStep === 2 && (
            <form {...step2Form} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="genre">Gênero Musical *</Label>
                <Input {...step2Form.register("genre")} placeholder="Ex: Kizomba, Semba, Afro Jaz..." />
              </div>
            </form>
          )}

          {currentStep < totalSteps && (
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>
              <Button onClick={handleNext}>
                Próximo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {currentStep === totalSteps && (
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
              </Button>
              <Button onClick={handleSubmit} disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Salvar Artist DNA
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}