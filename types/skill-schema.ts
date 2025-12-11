import {
  Category,
  Difficulty,
  InputType,
  OutputType,
  SkillCompatibility,
  SkillDependencies,
  SkillFeature,
  SkillInput,
  SkillOutput,
  Visibility,
  PricingType
} from './database'

export interface SkillJsonSchema {
  $schema: string
  version: string
  id: string
  name: string
  slug: string
  author: {
    id: string
    name: string
    profile: string
  }
  summary: string
  description: string
  category: Category
  tags: string[]
  difficulty: Difficulty
  targetAudience: string[]
  benefits: string[]
  features: SkillFeature[]
  inputs: SkillInput[]
  outputs: SkillOutput[]
  visibility: Visibility
  pricing: {
    type: PricingType
    price: number
    currency: string
  }
  compatibility: SkillCompatibility
  dependencies: SkillDependencies
  stats: {
    downloads: number
    rating: number
    reviews: number
  }
  createdAt: string
  updatedAt: string
  publishedAt: string | null
}

export interface SkillPackage {
  skillJson: SkillJsonSchema
  readme: string
  skillPrompt: string
  assets?: Record<string, File | Blob>
  tests?: Record<string, any>
  dependencies?: Record<string, any>
}
