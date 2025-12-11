export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          username: string | null
          avatar_url: string | null
          role: string
          bio: string | null
          portfolio_slug: string | null
          social_links: Json
          program: string
          cohort_batch: string | null
          mentor_id: string | null
          instructor_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          username?: string | null
          avatar_url?: string | null
          role?: string
          bio?: string | null
          portfolio_slug?: string | null
          social_links?: Json
          program?: string
          cohort_batch?: string | null
          mentor_id?: string | null
          instructor_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          username?: string | null
          avatar_url?: string | null
          role?: string
          bio?: string | null
          portfolio_slug?: string | null
          social_links?: Json
          program?: string
          cohort_batch?: string | null
          mentor_id?: string | null
          instructor_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          author_id: string
          name: string
          slug: string
          summary: string | null
          description: string | null
          category: string | null
          tags: string[]
          difficulty: string | null
          target_audience: string[]
          benefits: string[]
          features: Json
          inputs: Json
          outputs: Json
          skill_prompt: string | null
          readme: string | null
          assets: Json
          visibility: string
          pricing_type: string
          price: number
          is_featured: boolean
          is_approved: boolean
          version: string
          compatibility: Json
          dependencies: Json
          download_count: number
          created_at: string
          updated_at: string
          published_at: string | null
        }
        Insert: {
          id?: string
          author_id: string
          name: string
          slug: string
          summary?: string | null
          description?: string | null
          category?: string | null
          tags?: string[]
          difficulty?: string | null
          target_audience?: string[]
          benefits?: string[]
          features?: Json
          inputs?: Json
          outputs?: Json
          skill_prompt?: string | null
          readme?: string | null
          assets?: Json
          visibility?: string
          pricing_type?: string
          price?: number
          is_featured?: boolean
          is_approved?: boolean
          version?: string
          compatibility?: Json
          dependencies?: Json
          download_count?: number
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
        Update: {
          id?: string
          author_id?: string
          name?: string
          slug?: string
          summary?: string | null
          description?: string | null
          category?: string | null
          tags?: string[]
          difficulty?: string | null
          target_audience?: string[]
          benefits?: string[]
          features?: Json
          inputs?: Json
          outputs?: Json
          skill_prompt?: string | null
          readme?: string | null
          assets?: Json
          visibility?: string
          pricing_type?: string
          price?: number
          is_featured?: boolean
          is_approved?: boolean
          version?: string
          compatibility?: Json
          dependencies?: Json
          download_count?: number
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
