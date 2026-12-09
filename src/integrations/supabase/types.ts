export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      demo_usage: {
        Row: {
          created_at: string
          demo_expires_at: string | null
          demo_started_at: string | null
          expense_id: string | null
          expense_used: boolean
          income_id: string | null
          income_used: boolean
          updated_at: string
          user_id: string
          welcomed_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_expires_at?: string | null
          demo_started_at?: string | null
          expense_id?: string | null
          expense_used?: boolean
          income_id?: string | null
          income_used?: boolean
          updated_at?: string
          user_id: string
          welcomed_at?: string | null
        }
        Update: {
          created_at?: string
          demo_expires_at?: string | null
          demo_started_at?: string | null
          expense_id?: string | null
          expense_used?: boolean
          income_id?: string | null
          income_used?: boolean
          updated_at?: string
          user_id?: string
          welcomed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demo_usage_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          amount: number | null
          created_at: string
          description: string | null
          expiration_date: string | null
          id: string
          motorcycle_id: string | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          description?: string | null
          expiration_date?: string | null
          id?: string
          motorcycle_id?: string | null
          name: string
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          description?: string | null
          expiration_date?: string | null
          id?: string
          motorcycle_id?: string | null
          name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          date: string
          description: string | null
          fuel_record_id: string | null
          group_name: string
          id: string
          maintenance_record_id: string | null
          motorcycle_id: string | null
          user_id: string
          work_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          date?: string
          description?: string | null
          fuel_record_id?: string | null
          group_name?: string
          id?: string
          maintenance_record_id?: string | null
          motorcycle_id?: string | null
          user_id: string
          work_session_id?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          description?: string | null
          fuel_record_id?: string | null
          group_name?: string
          id?: string
          maintenance_record_id?: string | null
          motorcycle_id?: string | null
          user_id?: string
          work_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_fuel_record_owner_fkey"
            columns: ["fuel_record_id", "user_id"]
            isOneToOne: false
            referencedRelation: "fuel_records"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "expenses_maintenance_record_owner_fkey"
            columns: ["maintenance_record_id", "user_id"]
            isOneToOne: false
            referencedRelation: "maintenance_records"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "expenses_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_session_fk"
            columns: ["work_session_id"]
            isOneToOne: false
            referencedRelation: "work_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_records: {
        Row: {
          created_at: string
          date: string
          description: string | null
          id: string
          km: number | null
          liters: number | null
          motorcycle_id: string | null
          price_per_liter: number | null
          station: string | null
          total: number
          user_id: string
          work_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          km?: number | null
          liters?: number | null
          motorcycle_id?: string | null
          price_per_liter?: number | null
          station?: string | null
          total: number
          user_id: string
          work_session_id?: string | null
        }
        Update: {
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          km?: number | null
          liters?: number | null
          motorcycle_id?: string | null
          price_per_liter?: number | null
          station?: string | null
          total?: number
          user_id?: string
          work_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_records_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_records_work_session_owner_fkey"
            columns: ["work_session_id", "user_id"]
            isOneToOne: false
            referencedRelation: "work_sessions"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      goals: {
        Row: {
          created_at: string
          end_date: string
          id: string
          name: string
          start_date: string
          target_amount: number
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          name: string
          start_date?: string
          target_amount: number
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          name?: string
          start_date?: string
          target_amount?: number
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      incomes: {
        Row: {
          amount: number
          category: string
          created_at: string
          date: string
          description: string | null
          id: string
          motorcycle_id: string | null
          time: string | null
          user_id: string
          work_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          motorcycle_id?: string | null
          time?: string | null
          user_id: string
          work_session_id?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          motorcycle_id?: string | null
          time?: string | null
          user_id?: string
          work_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incomes_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incomes_session_fk"
            columns: ["work_session_id"]
            isOneToOne: false
            referencedRelation: "work_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_records: {
        Row: {
          category: string
          cost: number
          created_at: string
          date: string
          description: string | null
          id: string
          km: number | null
          motorcycle_id: string | null
          next_date: string | null
          next_km: number | null
          user_id: string
          work_session_id: string | null
          workshop: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          cost?: number
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          km?: number | null
          motorcycle_id?: string | null
          next_date?: string | null
          next_km?: number | null
          user_id: string
          work_session_id?: string | null
          workshop?: string | null
        }
        Update: {
          category?: string
          cost?: number
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          km?: number | null
          motorcycle_id?: string | null
          next_date?: string | null
          next_km?: number | null
          user_id?: string
          work_session_id?: string | null
          workshop?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_records_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_records_work_session_owner_fkey"
            columns: ["work_session_id", "user_id"]
            isOneToOne: false
            referencedRelation: "work_sessions"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      marketing_consent_choices: {
        Row: {
          accepted: boolean
          data_categories: string
          decided_at: string
          id: string
          notice_version: string
          previous_choice_id: string | null
          purposes: string
          recipients: string
          region: string
          user_id: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          accepted: boolean
          data_categories?: string
          decided_at?: string
          id?: string
          notice_version: string
          previous_choice_id?: string | null
          purposes?: string
          recipients?: string
          region: string
          user_id: string
          visitor_id: string
        }
        Update: {
          accepted?: boolean
          data_categories?: string
          decided_at?: string
          id?: string
          notice_version?: string
          previous_choice_id?: string | null
          purposes?: string
          recipients?: string
          region?: string
          user_id?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_consent_choices_previous_choice_id_fkey"
            columns: ["previous_choice_id"]
            isOneToOne: false
            referencedRelation: "marketing_consent_choices"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_purchase_deliveries: {
        Row: {
          created_at: string
          event_id: string
          plan: string
          sent_at: string | null
          status: string
          transaction_id: string
          user_id: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          plan: string
          sent_at?: string | null
          status?: string
          transaction_id: string
          user_id: string
          value?: number | null
        }
        Update: {
          created_at?: string
          event_id?: string
          plan?: string
          sent_at?: string | null
          status?: string
          transaction_id?: string
          user_id?: string
          value?: number | null
        }
        Relationships: []
      }
      motorcycles: {
        Row: {
          brand: string
          created_at: string
          current_km: number
          id: string
          is_active: boolean
          model: string
          photo_url: string | null
          plate: string | null
          purchase_date: string | null
          purchase_value: number | null
          user_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          brand: string
          created_at?: string
          current_km?: number
          id?: string
          is_active?: boolean
          model: string
          photo_url?: string | null
          plate?: string | null
          purchase_date?: string | null
          purchase_value?: number | null
          user_id: string
          year?: number | null
        }
        Update: {
          brand?: string
          created_at?: string
          current_km?: number
          id?: string
          is_active?: boolean
          model?: string
          photo_url?: string | null
          plate?: string | null
          purchase_date?: string | null
          purchase_value?: number | null
          user_id?: string
          year?: number | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      points_events: {
        Row: {
          event_type: string
          granted_at: string
          id: string
          points: number
          reference_date: string
          user_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          event_type: string
          granted_at?: string
          id?: string
          points: number
          reference_date: string
          user_id: string
          week_start: string
        }
        Update: {
          event_type?: string
          granted_at?: string
          id?: string
          points?: number
          reference_date?: string
          user_id?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "points_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "points_participants"
            referencedColumns: ["user_id"]
          },
        ]
      }
      points_participants: {
        Row: {
          created_at: string
          public_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          public_name?: string
          user_id: string
        }
        Update: {
          created_at?: string
          public_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "points_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          auth_provider: string
          avatar_url: string | null
          created_at: string
          email: string | null
          id: string
          is_professional: boolean
          name: string | null
          onboarding_completed: boolean
          phone: string | null
          updated_at: string
          usage_types: string[]
        }
        ComputedFields: never
        Insert: {
          auth_provider?: string
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          id: string
          is_professional?: boolean
          name?: string | null
          onboarding_completed?: boolean
          phone?: string | null
          updated_at?: string
          usage_types?: string[]
        }
        Update: {
          auth_provider?: string
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_professional?: boolean
          name?: string | null
          onboarding_completed?: boolean
          phone?: string | null
          updated_at?: string
          usage_types?: string[]
        }
        Relationships: []
      }
      reward_audit: {
        Row: {
          action: string
          actor_id: string
          changes: NonNullable<Json>
          created_at: string
          entity_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          changes?: NonNullable<Json>
          created_at?: string
          entity_id: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string
          changes?: NonNullable<Json>
          created_at?: string
          entity_id?: string
          id?: string
        }
        Relationships: []
      }
      reward_codes: {
        Row: {
          code: string
          expires_at: string | null
          id: string
          redemption_id: string | null
          reward_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          expires_at?: string | null
          id?: string
          redemption_id?: string | null
          reward_id: string
        }
        Update: {
          code?: string
          expires_at?: string | null
          id?: string
          redemption_id?: string | null
          reward_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_codes_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: true
            referencedRelation: "reward_redemptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_codes_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_delivery: {
        Row: {
          address: Json | null
          instructions: string | null
          redemption_id: string
          tracking: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: Json | null
          instructions?: string | null
          redemption_id: string
          tracking?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: Json | null
          instructions?: string | null
          redemption_id?: string
          tracking?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_delivery_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: true
            referencedRelation: "reward_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_delivery_operations: {
        Row: {
          created_at: string
          id: string
          instructions_input: string | null
          redemption_id: string
          status: string
          tracking_input: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instructions_input?: string | null
          redemption_id: string
          status: string
          tracking_input?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          instructions_input?: string | null
          redemption_id?: string
          status?: string
          tracking_input?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_delivery_operations_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: false
            referencedRelation: "reward_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_partners: {
        Row: {
          active: boolean
          created_at: string
          id: string
          instructions: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          instructions?: string
          name: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          instructions?: string
          name?: string
        }
        Relationships: []
      }
      reward_redemptions: {
        Row: {
          created_at: string
          id: string
          idempotency_key: string
          points_cost: number
          reward_id: string
          snapshot: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idempotency_key: string
          points_cost: number
          reward_id: string
          snapshot: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          idempotency_key?: string
          points_cost?: number
          reward_id?: string
          snapshot?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_redemptions_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_status_history: {
        Row: {
          actor_id: string
          created_at: string
          id: string
          note: string
          redemption_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          created_at?: string
          id?: string
          note?: string
          redemption_id: string
          status: string
          user_id: string
        }
        Update: {
          actor_id?: string
          created_at?: string
          id?: string
          note?: string
          redemption_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_status_history_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: false
            referencedRelation: "reward_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_wallet_entries: {
        Row: {
          created_at: string
          id: string
          kind: string
          points: number
          redemption_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          points: number
          redemption_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          points?: number
          redemption_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_wallet_entries_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: false
            referencedRelation: "reward_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      rewards: {
        Row: {
          active: boolean
          category: string
          committed: number
          conditions: string
          created_at: string
          delivery_days: number
          delivery_method: string
          description: string
          expires_at: string | null
          id: string
          image_url: string | null
          name: string
          partner_id: string | null
          points_cost: number
          stock: number | null
          uses_codes: boolean
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          committed?: number
          conditions: string
          created_at?: string
          delivery_days: number
          delivery_method: string
          description?: string
          expires_at?: string | null
          id?: string
          image_url?: string | null
          name: string
          partner_id?: string | null
          points_cost: number
          stock?: number | null
          uses_codes?: boolean
        }
        Update: {
          active?: boolean
          category?: string
          committed?: number
          conditions?: string
          created_at?: string
          delivery_days?: number
          delivery_method?: string
          description?: string
          expires_at?: string | null
          id?: string
          image_url?: string | null
          name?: string
          partner_id?: string | null
          points_cost?: number
          stock?: number | null
          uses_codes?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "rewards_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "reward_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      rewards_settings: {
        Row: {
          id: boolean
          redemptions_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          redemptions_enabled?: boolean
        }
        Update: {
          id?: boolean
          redemptions_enabled?: boolean
        }
        Relationships: []
      }
      signup_attribution: {
        Row: {
          campaign: NonNullable<Json>
          created_at: string
          referral_code: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign?: NonNullable<Json>
          created_at?: string
          referral_code?: string | null
          user_id: string
        }
        Update: {
          campaign?: NonNullable<Json>
          created_at?: string
          referral_code?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "signup_attribution_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cakto_offer_id: string | null
          cakto_product_id: string | null
          cakto_subscription_id: string | null
          cakto_transaction_id: string | null
          canceled_at: string | null
          created_at: string
          email: string
          expires_at: string | null
          id: string
          kiwify_product_id: string | null
          kiwify_subscription_id: string | null
          kiwify_transaction_id: string | null
          last_event_at: string | null
          plan: Database["public"]["Enums"]["subscription_plan"]
          provider: string
          provider_status: string
          recurring_amount: number | null
          started_at: string | null
          status: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cakto_offer_id?: string | null
          cakto_product_id?: string | null
          cakto_subscription_id?: string | null
          cakto_transaction_id?: string | null
          canceled_at?: string | null
          created_at?: string
          email: string
          expires_at?: string | null
          id?: string
          kiwify_product_id?: string | null
          kiwify_subscription_id?: string | null
          kiwify_transaction_id?: string | null
          last_event_at?: string | null
          plan: Database["public"]["Enums"]["subscription_plan"]
          provider?: string
          provider_status?: string
          recurring_amount?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cakto_offer_id?: string | null
          cakto_product_id?: string | null
          cakto_subscription_id?: string | null
          cakto_transaction_id?: string | null
          canceled_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string | null
          id?: string
          kiwify_product_id?: string | null
          kiwify_subscription_id?: string | null
          kiwify_transaction_id?: string | null
          last_event_at?: string | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          provider?: string
          provider_status?: string
          recurring_amount?: number | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          apply_args: Json | null
          buyer_email_hash: string | null
          created_at: string
          error_message: string | null
          event_at: string | null
          event_id: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          plan: Database["public"]["Enums"]["subscription_plan"] | null
          processed: boolean
          processed_at: string | null
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          apply_args?: Json | null
          buyer_email_hash?: string | null
          created_at?: string
          error_message?: string | null
          event_at?: string | null
          event_id: string
          event_type: string
          id?: string
          payload: NonNullable<Json>
          plan?: Database["public"]["Enums"]["subscription_plan"] | null
          processed?: boolean
          processed_at?: string | null
          transaction_id?: string | null
        }
        Update: {
          apply_args?: Json | null
          buyer_email_hash?: string | null
          created_at?: string
          error_message?: string | null
          event_at?: string | null
          event_id?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          plan?: Database["public"]["Enums"]["subscription_plan"] | null
          processed?: boolean
          processed_at?: string | null
          transaction_id?: string | null
        }
        Relationships: []
      }
      work_session_pauses: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          started_at: string
          user_id: string
          work_session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          user_id: string
          work_session_id: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          user_id?: string
          work_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_session_pauses_owner_fkey"
            columns: ["work_session_id", "user_id"]
            isOneToOne: false
            referencedRelation: "work_sessions"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      work_sessions: {
        Row: {
          created_at: string
          end_km: number | null
          end_time: string | null
          id: string
          motorcycle_id: string | null
          net_profit: number
          start_km: number | null
          start_time: string
          total_expense: number
          total_income: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_km?: number | null
          end_time?: string | null
          id?: string
          motorcycle_id?: string | null
          net_profit?: number
          start_km?: number | null
          start_time?: string
          total_expense?: number
          total_income?: number
          user_id: string
        }
        Update: {
          created_at?: string
          end_km?: number | null
          end_time?: string | null
          id?: string
          motorcycle_id?: string | null
          net_profit?: number
          start_km?: number | null
          start_time?: string
          total_expense?: number
          total_income?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_sessions_motorcycle_id_fkey"
            columns: ["motorcycle_id"]
            isOneToOne: false
            referencedRelation: "motorcycles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_reward_codes: {
        Args: { _codes: string[]; _expires_at?: string; _reward_id: string }
        Returns: number
      }
      admin_reprocess_cakto_event: {
        Args: { _event_row_id: string }
        Returns: Json
      }
      apply_cakto_event: {
        Args: { _claimed_event: string; _email: string; _user_id: string }
        Returns: Json
      }
      cakto_email_hash: { Args: { _email: string }; Returns: string }
      credit_app_access_points_internal: {
        Args: { _at: string; _user_id: string }
        Returns: {
          bonus_awarded: boolean
          daily_awarded: boolean
          monthly_bonus_awarded: boolean
          reference_date: string
          week_start: string
        }[]
      }
      get_my_points_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          monthly_days: number
          monthly_points: number
          monthly_progress: number
          position: number
          public_name: string
          total_points: number
          weekly_days: number
          weekly_points: number
          weekly_progress: number
        }[]
      }
      get_points_ranking: {
        Args: { _limit?: number; _offset?: number; _period?: string }
        Returns: {
          is_current_user: boolean
          period_points: number
          position: number
          public_name: string
          total_points: number
          weekly_days: number
          weekly_points: number
          weekly_progress: number
        }[]
      }
      get_reward_wallet: {
        Args: Record<PropertyKey, never>
        Returns: {
          available: number
          earned: number
          enabled: boolean
          reserved: number
          spent: number
        }[]
      }
      has_active_subscription: { Args: { _user_id: string }; Returns: boolean }
      has_app_access: { Args: { _user_id: string }; Returns: boolean }
      has_demo_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_valid_trial: { Args: { _user_id: string }; Returns: boolean }
      link_pending_cakto_purchases: {
        Args: { _user_id: string }
        Returns: Json
      }
      process_cakto_subscription_event: {
        Args: {
          _buyer_email: string
          _canceled_at: string
          _event_id: string
          _event_type: string
          _expires_at: string
          _offer_id: string
          _payload: Json
          _plan: Database["public"]["Enums"]["subscription_plan"]
          _product_id: string
          _started_at: string
          _subscription_id: string
          _transaction_id: string
        }
        Returns: Json
      }
      process_cakto_subscription_event_v2: {
        Args: {
          _amount?: number
          _buyer_email: string
          _canceled_at: string
          _event_id: string
          _event_type: string
          _expires_at: string
          _offer_id: string
          _payload: Json
          _plan: Database["public"]["Enums"]["subscription_plan"]
          _product_id: string
          _started_at: string
          _subscription_id: string
          _subscription_status?: string
          _transaction_id: string
          _trial_ends_at?: string
        }
        Returns: Json
      }
      process_cakto_subscription_event_v3: {
        Args: {
          _amount: number
          _buyer_email: string
          _canceled_at: string
          _event_at: string
          _event_id: string
          _event_type: string
          _expires_at: string
          _offer_id: string
          _payload: Json
          _plan: Database["public"]["Enums"]["subscription_plan"]
          _product_id: string
          _started_at: string
          _subscription_id: string
          _subscription_status: string
          _transaction_id: string
          _trial_ends_at: string
        }
        Returns: Json
      }
      process_kiwify_subscription_event: {
        Args: {
          _buyer_email: string
          _event_id: string
          _event_type: string
          _expires_at: string
          _payload: Json
          _plan: Database["public"]["Enums"]["subscription_plan"]
          _product_id: string
          _started_at: string
          _subscription_id: string
          _transaction_id: string
        }
        Returns: Json
      }
      process_reward: {
        Args: {
          _id: string
          _instructions?: string
          _note?: string
          _status: string
          _tracking?: string
        }
        Returns: string
      }
      record_app_access_points: {
        Args: Record<PropertyKey, never>
        Returns: {
          bonus_awarded: boolean
          daily_awarded: boolean
          monthly_bonus_awarded: boolean
          reference_date: string
          week_start: string
        }[]
      }
      request_reward: {
        Args: {
          _address?: Json
          _expected_cost: number
          _key: string
          _reward_id: string
        }
        Returns: string
      }
      save_reward: { Args: { _data: Json }; Returns: string }
      save_reward_partner: { Args: { _data: Json }; Returns: string }
      set_work_session_pause: {
        Args: { _pause: boolean; _session_id: string }
        Returns: undefined
      }
      work_session_entry_totals: {
        Args: { _session_id: string; _user_id: string }
        Returns: Record<string, unknown>
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "ambassador"
      subscription_plan: "monthly" | "quarterly" | "annual"
      subscription_status:
        | "pending"
        | "active"
        | "canceled"
        | "expired"
        | "refunded"
        | "chargeback"
        | "trial"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "ambassador"],
      subscription_plan: ["monthly", "quarterly", "annual"],
      subscription_status: [
        "pending",
        "active",
        "canceled",
        "expired",
        "refunded",
        "chargeback",
        "trial",
      ],
    },
  },
} as const
