export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          avatar_url: string | null
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tenants: {
        Row: {
          id: string
          name: string
          slug: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          created_at?: string
        }
        Relationships: []
      }
      tenant_members: {
        Row: {
          tenant_id: string
          profile_id: string
          role: "owner" | "manager"
          created_at: string
        }
        Insert: {
          tenant_id: string
          profile_id: string
          role?: "owner" | "manager"
          created_at?: string
        }
        Update: {
          tenant_id?: string
          profile_id?: string
          role?: "owner" | "manager"
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_members_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_members_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      plans: {
        Row: {
          id: string
          code: string
          name: string
          price_aoa: number
          interval: string
          limits: Json
          features: Json
          is_active: boolean
          sort_order: number
        }
        Insert: {
          id?: string
          code: string
          name: string
          price_aoa: number
          interval: string
          limits: Json
          features: Json
          is_active?: boolean
          sort_order?: number
        }
        Update: {
          id?: string
          code?: string
          name?: string
          price_aoa?: number
          interval?: string
          limits?: Json
          features?: Json
          is_active?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          id: string
          tenant_id: string
          plan_id: string | null
          status: string
          current_period_start: string
          current_period_end: string
          payment_provider: string | null
          provider_subscription_id: string | null
        }
        Insert: {
          id?: string
          tenant_id: string
          plan_id?: string | null
          status: string
          current_period_start: string
          current_period_end: string
          payment_provider?: string | null
          provider_subscription_id?: string | null
        }
        Update: {
          id?: string
          tenant_id?: string
          plan_id?: string | null
          status?: string
          current_period_start?: string
          current_period_end?: string
          payment_provider?: string | null
          provider_subscription_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          }
        ]
      }
      artist_dna: {
        Row: {
          id: string
          tenant_id: string
          uuid: string
          created_at: string
          updated_at: string
          stage_name: string
          real_name: string | null
          date_of_birth: string | null
          gender: "masculino" | "feminino" | "outro" | "prefiro_nao_partilhar" | null
          primary_genre: string
          secondary_genres: string[] | null
          subgenre: string | null
          music_style_tags: string[] | null
          instruments_played: string[] | null
          instruments_proficient: Json | null
          vocal_type: "bass" | "baritone" | "tenor" | "alto" | "soprano" | "contralto" | null
          years_active: number | null
          previous_groups: string[] | null
          music_background: string | null
          experience_level: "iniciante" | "intermedio" | "avancado" | "profissional" | null
          career_goals: string[] | null
          short_term_goals: string[] | null
          long_term_goals: string[] | null
          target_markets: string[] | null
          location: string | null
          phone_number: string | null
          email: string | null
          website: string | null
          social_links: Json | null
          bio: string | null
          artist_story: string | null
          unique_selling_point: string | null
          rider_requirements: Json | null
          preferred_bands: Json | null
          sound_engineer_preferences: Json | null
          profile_picture_url: string | null
          cover_image_url: string | null
          videos: Json | null
          audio_samples: Json | null
          gallery_images: string[] | null
          commercial_status: "desconsiderado" | "considerado" | "profissional" | null
          hourly_rate: number | null
          availability: Json | null
          contract_preferences: Json | null
          angola_id_type: "bilhete" | "passaporte" | "cidadania" | "outro" | null
          angola_id_number: string | null
          bank_account_number: string | null
          bank_name: string | null
          bank_branch: string | null
          is_public: boolean
          show_contact_info: boolean
          allow_commercial_inquiries: boolean
          allow_media_sharing: boolean
          last_active_at: string | null
          verification_status: "pending" | "verified" | "rejeitado" | "em_analise" | null
          featured: boolean
        }
        Insert: {
          id?: string
          tenant_id: string
          uuid?: string
          created_at?: string
          updated_at?: string
          stage_name: string
          real_name?: string | null
          date_of_birth?: string | null
          gender?: "masculino" | "feminino" | "outro" | "prefiro_nao_partilhar" | null
          primary_genre: string
          secondary_genres?: string[] | null
          subgenre?: string | null
          music_style_tags?: string[] | null
          instruments_played?: string[] | null
          instruments_proficient?: Json | null
          vocal_type?: "bass" | "baritone" | "tenor" | "alto" | "soprano" | "contralto" | null
          years_active?: number | null
          previous_groups?: string[] | null
          music_background?: string | null
          experience_level?: "iniciante" | "intermedio" | "avancado" | "profissional" | null
          career_goals?: string[] | null
          short_term_goals?: string[] | null
          long_term_goals?: string[] | null
          target_markets?: string[] | null
          location?: string | null
          phone_number?: string | null
          email?: string | null
          website?: string | null
          social_links?: Json | null
          bio?: string | null
          artist_story?: string | null
          unique_selling_point?: string | null
          rider_requirements?: Json | null
          preferred_bands?: Json | null
          sound_engineer_preferences?: Json | null
          profile_picture_url?: string | null
          cover_image_url?: string | null
          videos?: Json | null
          audio_samples?: Json | null
          gallery_images?: string[] | null
          commercial_status?: "desconsiderado" | "considerado" | "profissional" | null
          hourly_rate?: number | null
          availability?: Json | null
          contract_preferences?: Json | null
          angola_id_type?: "bilhete" | "passaporte" | "cidadania" | "outro" | null
          angola_id_number?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bank_branch?: string | null
          is_public?: boolean
          show_contact_info?: boolean
          allow_commercial_inquiries?: boolean
          allow_media_sharing?: boolean
          last_active_at?: string | null
          verification_status?: "pending" | "verified" | "rejeitado" | "em_analise" | null
          featured?: boolean
        }
        Update: {
          id?: string
          tenant_id?: string
          uuid?: string
          created_at?: string
          updated_at?: string
          stage_name?: string
          real_name?: string | null
          date_of_birth?: string | null
          gender?: "masculino" | "feminino" | "outro" | "prefiro_nao_partilhar" | null
          primary_genre?: string
          secondary_genres?: string[] | null
          subgenre?: string | null
          music_style_tags?: string[] | null
          instruments_played?: string[] | null
          instruments_proficient?: Json | null
          vocal_type?: "bass" | "baritone" | "tenor" | "alto" | "soprano" | "contralto" | null
          years_active?: number | null
          previous_groups?: string[] | null
          music_background?: string | null
          experience_level?: "iniciante" | "intermedio" | "avancado" | "profissional" | null
          career_goals?: string[] | null
          short_term_goals?: string[] | null
          long_term_goals?: string[] | null
          target_markets?: string[] | null
          location?: string | null
          phone_number?: string | null
          email?: string | null
          website?: string | null
          social_links?: Json | null
          bio?: string | null
          artist_story?: string | null
          unique_selling_point?: string | null
          rider_requirements?: Json | null
          preferred_bands?: Json | null
          sound_engineer_preferences?: Json | null
          profile_picture_url?: string | null
          cover_image_url?: string | null
          videos?: Json | null
          audio_samples?: Json | null
          gallery_images?: string[] | null
          commercial_status?: "desconsiderado" | "considerado" | "profissional" | null
          hourly_rate?: number | null
          availability?: Json | null
          contract_preferences?: Json | null
          angola_id_type?: "bilhete" | "passaporte" | "cidadania" | "outro" | null
          angola_id_number?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bank_branch?: string | null
          is_public?: boolean
          show_contact_info?: boolean
          allow_commercial_inquiries?: boolean
          allow_media_sharing?: boolean
          last_active_at?: string | null
          verification_status?: "pending" | "verified" | "rejeitado" | "em_analise" | null
          featured?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "artist_dna_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          }
        ]
      }
      payments: {
        Row: {
          id: string
          tenant_id: string
          booking_id: string
          provider: "manual" | "multicaixa_express" | "bank_transfer" | "stripe" | "other"
          method: string | null
          status: "pending" | "processing" | "paid" | "failed" | "cancelled" | "refunded"
          amount_aoa: number
          currency: string
          reference: string | null
          external_id: string | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          booking_id: string
          provider?: "manual" | "multicaixa_express" | "bank_transfer" | "stripe" | "other"
          method?: string | null
          status?: "pending" | "processing" | "paid" | "failed" | "cancelled" | "refunded"
          amount_aoa: number
          currency?: string
          reference?: string | null
          external_id?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          booking_id?: string
          provider?: "manual" | "multicaixa_express" | "bank_transfer" | "stripe" | "other"
          method?: string | null
          status?: "pending" | "processing" | "paid" | "failed" | "cancelled" | "refunded"
          amount_aoa?: number
          currency?: string
          reference?: string | null
          external_id?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          { foreignKeyName: "payments_tenant_id_fkey"; columns: ["tenant_id"]; isOneToOne: false; referencedRelation: "tenants"; referencedColumns: ["id"] },
          { foreignKeyName: "payments_booking_id_fkey"; columns: ["booking_id"]; isOneToOne: false; referencedRelation: "bookings"; referencedColumns: ["id"] }
        ]
      }
      bookings: {
        Row: {
          id: string
          tenant_id: string
          artist_dna_id: string | null
          lead_id: string | null
          title: string
          event_date: string
          start_time: string | null
          end_time: string | null
          location: string | null
          status: "pendente" | "confirmado" | "concluido" | "cancelado"
          payment_status: "nao_pago" | "parcial" | "pago" | "reembolsado"
          amount_aoa: number | null
          payment_reference: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          artist_dna_id?: string | null
          lead_id?: string | null
          title: string
          event_date: string
          start_time?: string | null
          end_time?: string | null
          location?: string | null
          status?: "pendente" | "confirmado" | "concluido" | "cancelado"
          payment_status?: "nao_pago" | "parcial" | "pago" | "reembolsado"
          amount_aoa?: number | null
          payment_reference?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          artist_dna_id?: string | null
          lead_id?: string | null
          title?: string
          event_date?: string
          start_time?: string | null
          end_time?: string | null
          location?: string | null
          status?: "pendente" | "confirmado" | "concluido" | "cancelado"
          payment_status?: "nao_pago" | "parcial" | "pago" | "reembolsado"
          amount_aoa?: number | null
          payment_reference?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          { foreignKeyName: "bookings_tenant_id_fkey"; columns: ["tenant_id"]; isOneToOne: false; referencedRelation: "tenants"; referencedColumns: ["id"] },
          { foreignKeyName: "bookings_artist_dna_id_fkey"; columns: ["artist_dna_id"]; isOneToOne: false; referencedRelation: "artist_dna"; referencedColumns: ["id"] },
          { foreignKeyName: "bookings_lead_id_fkey"; columns: ["lead_id"]; isOneToOne: false; referencedRelation: "leads"; referencedColumns: ["id"] }
        ]
      }
      leads: {
        Row: {
          id: string
          tenant_id: string
          artist_dna_id: string | null
          contact_name: string
          contact_email: string | null
          contact_phone: string | null
          source: string | null
          message: string | null
          status: "novo" | "contactado" | "fechado" | "perdido"
          value_aoa: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          artist_dna_id?: string | null
          contact_name: string
          contact_email?: string | null
          contact_phone?: string | null
          source?: string | null
          message?: string | null
          status?: "novo" | "contactado" | "fechado" | "perdido"
          value_aoa?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          artist_dna_id?: string | null
          contact_name?: string
          contact_email?: string | null
          contact_phone?: string | null
          source?: string | null
          message?: string | null
          status?: "novo" | "contactado" | "fechado" | "perdido"
          value_aoa?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_artist_dna_id_fkey"
            columns: ["artist_dna_id"]
            isOneToOne: false
            referencedRelation: "artist_dna"
            referencedColumns: ["id"]
          }
        ]
      }
      media_uploads: {
        Row: {
          id: string
          tenant_id: string
          bucket_name: string
          file_path: string
          file_size: number | null
          content_type: string | null
          upload_status: string | null
          uploaded_by: string | null
          created_at: string
          completed_at: string | null
          duration_seconds: number | null
          thumbnail_path: string | null
          artist_dna_id: string | null
        }
        Insert: {
          id?: string
          tenant_id: string
          bucket_name: string
          file_path: string
          file_size?: number | null
          content_type?: string | null
          upload_status?: string | null
          uploaded_by?: string | null
          created_at?: string
          completed_at?: string | null
          duration_seconds?: number | null
          thumbnail_path?: string | null
          artist_dna_id?: string | null
        }
        Update: {
          id?: string
          tenant_id?: string
          bucket_name?: string
          file_path?: string
          file_size?: number | null
          content_type?: string | null
          upload_status?: string | null
          uploaded_by?: string | null
          created_at?: string
          completed_at?: string | null
          duration_seconds?: number | null
          thumbnail_path?: string | null
          artist_dna_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_uploads_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          }
        ]
      }
      artist_search_index: {
        Row: {
          id: string
          artist_dna_id: string
          search_vector: unknown
          created_at: string
        }
        Insert: {
          id?: string
          artist_dna_id: string
          search_vector?: unknown
          created_at?: string
        }
        Update: {
          id?: string
          artist_dna_id?: string
          search_vector?: unknown
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "artist_search_index_artist_dna_id_fkey"
            columns: ["artist_dna_id"]
            isOneToOne: false
            referencedRelation: "artist_dna"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      public_artist_profiles: {
        Row: {
          uuid: string
          stage_name: string
          primary_genre: string
          bio: string | null
          profile_picture_url: string | null
          commercial_status: string | null
          verification_status: string | null
          created_at: string
        }
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      tenant_role: "owner" | "manager"
      gender_type: "masculino" | "feminino" | "outro" | "prefiro_nao_partilhar"
      experience_level: "iniciante" | "intermedio" | "avancado" | "profissional"
      commercial_status: "desconsiderado" | "considerado" | "profissional"
      verification_status_enum: "pending" | "verified" | "rejeitado" | "em_analise"
      angola_id_type_enum: "bilhete" | "passaporte" | "cidadania" | "outro"
      vocal_type_enum: "bass" | "baritone" | "tenor" | "alto" | "soprano" | "contralto"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}




