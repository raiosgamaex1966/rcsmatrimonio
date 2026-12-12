export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          tenant_id: string
          updated_at: string
          honeymoon_packages: {
          Row: {
            id: string
            tenant_id: string
            title: string
            description: string | null
            price: number
            image_url: string | null
            url: string | null
            created_at: string
          }
          Insert: {
            id?: string
            tenant_id: string
            title: string
            description?: string | null
            price?: number
            image_url?: string | null
            url?: string | null
            created_at?: string
          }
          Update: {
            id?: string
            tenant_id?: string
            title?: string
            description?: string | null
            price?: number
            image_url?: string | null
            url?: string | null
            created_at?: string
          }
          Relationships: [
            {
              foreignKeyName: "honeymoon_packages_tenant_id_fkey"
              columns: ["tenant_id"]
              isOneToOne: false
              referencedRelation: "tenants"
              referencedColumns: ["id"]
            },
          ]
        }
      }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      wedding_details: {
        Row: {
          id: string
          tenant_id: string
          bride: string
          groom: string
          wedding_date: string
          engagement_date: string
          venue: string
          budget: number
          wedding_theme: string
          love_story: string
          color_palette?: Json
          venue_info: Json
          honeymoon: Json
          preferences: Json
          photos: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          bride?: string
          groom?: string
          wedding_date?: string
          engagement_date?: string
          venue?: string
          budget?: number
          wedding_theme?: string
          love_story?: string
          color_palette?: Json
          venue_info?: Json
          honeymoon?: Json
          preferences?: Json
          photos?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          bride?: string
          groom?: string
          wedding_date?: string
          engagement_date?: string
          venue?: string
          budget?: number
          wedding_theme?: string
          love_story?: string
          color_palette?: Json
          venue_info?: Json
          honeymoon?: Json
          preferences?: Json
          photos?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wedding_details_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          }
        ]
      }
      tasks: {
        Row: { id: string; tenant_id: string; category: string; label: string; done: boolean; priority: string | null; due: string | null; created_at: string }
        Insert: { id?: string; tenant_id: string; category: string; label: string; done?: boolean; priority?: string | null; due?: string | null; created_at?: string }
        Update: { id?: string; tenant_id?: string; category?: string; label?: string; done?: boolean; priority?: string | null; due?: string | null; created_at?: string }
        Relationships: []
      }
      timeline_items: {
        Row: { id: string; tenant_id: string; category: string; time: string; icon: string; title: string; desc: string; created_at: string }
        Insert: { id?: string; tenant_id: string; category: string; time: string; icon: string; title: string; desc: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; category?: string; time?: string; icon?: string; title?: string; desc?: string; created_at?: string }
        Relationships: []
      }
      vendors: {
        Row: { id: string; tenant_id: string; icon: string; name: string; type: string; price: string; status: string; rating: string; contact: string; created_at: string }
        Insert: { id?: string; tenant_id: string; icon: string; name: string; type: string; price: string; status: string; rating: string; contact: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; icon?: string; name?: string; type?: string; price?: string; status?: string; rating?: string; contact?: string; created_at?: string }
        Relationships: []
      }
      budget_categories: {
        Row: { id: string; tenant_id: string; icon: string; cat: string; sub: string; spent: number; total: number; created_at: string }
        Insert: { id?: string; tenant_id: string; icon: string; cat: string; sub: string; spent?: number; total?: number; created_at?: string }
        Update: { id?: string; tenant_id?: string; icon?: string; cat?: string; sub?: string; spent?: number; total?: number; created_at?: string }
        Relationships: []
      }
      payments: {
        Row: { id: string; tenant_id: string; icon: string; name: string; due: string; amount: string; paid: boolean; created_at: string }
        Insert: { id?: string; tenant_id: string; icon: string; name: string; due: string; amount: string; paid?: boolean; created_at?: string }
        Update: { id?: string; tenant_id?: string; icon?: string; name?: string; due?: string; amount?: string; paid?: boolean; created_at?: string }
        Relationships: []
      }
      guests: {
        Row: { id: string; tenant_id: string; init: string; name: string; detail: string; rsvp: string; created_at: string }
        Insert: { id?: string; tenant_id: string; init: string; name: string; detail: string; rsvp: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; init?: string; name?: string; detail?: string; rsvp?: string; created_at?: string }
        Relationships: []
      }
      seat_tables: {
        Row: { id: string; tenant_id: string; name: string; cap: number; filled: number; theme: string; created_at: string }
        Insert: { id?: string; tenant_id: string; name: string; cap: number; filled?: number; theme: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; name?: string; cap?: number; filled?: number; theme?: string; created_at?: string }
        Relationships: []
      }
      outfits: {
        Row: { id: string; tenant_id: string; icon: string; name: string; detail: string; status: string; created_at: string }
        Insert: { id?: string; tenant_id: string; icon: string; name: string; detail: string; status: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; icon?: string; name?: string; detail?: string; status?: string; created_at?: string }
        Relationships: []
      }
      menu_items: {
        Row: { id: string; tenant_id: string; course: string; dish: string; diet: string; created_at: string }
        Insert: { id?: string; tenant_id: string; course: string; dish: string; diet: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; course?: string; dish?: string; diet?: string; created_at?: string }
        Relationships: []
      }
      notes: {
        Row: { id: string; tenant_id: string; text: string; author: string; created_at: string }
        Insert: { id?: string; tenant_id: string; text: string; author: string; created_at?: string }
        Update: { id?: string; tenant_id?: string; text?: string; author?: string; created_at?: string }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_tenant: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "member"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}