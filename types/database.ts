export type UserRole =
  | 'admin'
  | 'founder'
  | 'marketing_aide'
  | 'mentor'
  | 'instructor'
  | 'learner'
  | 'buyer'

export type Program =
  | 'ai_cohort'
  | 'coopt'
  | 'both'
  | 'none'

export type Visibility =
  | 'private'
  | 'cohort'
  | 'public'

export type PricingType =
  | 'free'
  | 'paid'

export type Difficulty =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert'

export type Category =
  | 'pair-programming'
  | 'agile'
  | 'documentation'
  | 'learning'
  | 'ai-engineering'
  | 'custom'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  username: string | null
  avatar_url: string | null
  role: UserRole
  bio: string | null
  portfolio_slug: string | null
  social_links: Record<string, string>
  program: Program
  cohort_batch: string | null
  mentor_id: string | null
  instructor_id: string | null
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  author_id: string
  name: string
  slug: string
  summary: string | null
  description: string | null
  banner_image: string | null
  category: Category | null
  tags: string[]
  difficulty: Difficulty | null
  target_audience: string[]
  benefits: string[]
  features: SkillFeature[]
  inputs: SkillInput[]
  outputs: SkillOutput[]
  skill_prompt: string | null
  readme: string | null
  assets: Record<string, any>
  visibility: Visibility
  pricing_type: PricingType
  price: number
  is_featured: boolean
  is_approved: boolean
  version: string
  compatibility: SkillCompatibility
  dependencies: SkillDependencies
  download_count: number
  view_count: number
  rating: number
  created_at: string
  updated_at: string
  published_at: string | null
}

export interface SkillFeature {
  title: string
  description: string
}

export type InputType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'slider'
  | 'toggle'
  | 'file'
  | 'code'
  | 'markdown'

export interface SkillInput {
  name: string
  type: InputType
  label: string
  description?: string
  required: boolean
  default?: any
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
  }
}

export type OutputType =
  | 'markdown'
  | 'code'
  | 'file'
  | 'json'

export interface SkillOutput {
  name: string
  type: OutputType
  description: string
}

export interface SkillCompatibility {
  claudeDesktop: boolean
  claudeCode: boolean
  claudeWeb: boolean
}

export interface SkillDependencies {
  skills: string[]
  mcpServers: string[]
}

export interface SkillVersion {
  id: string
  skill_id: string
  version: string
  changes: string | null
  skill_data: Record<string, any>
  created_at: string
}

export interface Coupon {
  id: string
  skill_id: string
  creator_id: string
  code: string
  discount_percent: number
  max_uses: number
  used_count: number
  expires_at: string | null
  is_active: boolean
  created_at: string
}

export interface Download {
  id: string
  skill_id: string
  user_id: string | null
  coupon_id: string | null
  downloaded_at: string
  ip_address: string | null
  user_agent: string | null
}

export interface Review {
  id: string
  skill_id: string
  user_id: string
  rating: number
  review_text: string | null
  is_verified_download: boolean
  created_at: string
}

export interface CategoryEntity {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  parent_id: string | null
  sort_order: number
}

export interface Favorite {
  user_id: string
  skill_id: string
  created_at: string
}
