import { z } from 'zod'

// Input validation schemas
export const inputValidationSchema = z.object({
  min: z.number().optional(),
  max: z.number().optional(),
  pattern: z.string().optional(),
})

export const skillInputSchema = z.object({
  name: z.string().min(1, 'Input name is required'),
  type: z.enum(['text', 'textarea', 'select', 'multiselect', 'slider', 'toggle', 'file', 'code', 'markdown']),
  label: z.string().min(1, 'Label is required'),
  description: z.string().optional(),
  required: z.boolean().default(false),
  default: z.any().optional(),
  options: z.array(z.string()).optional(),
  validation: inputValidationSchema.optional(),
})

export const skillOutputSchema = z.object({
  name: z.string().min(1, 'Output name is required'),
  type: z.enum(['markdown', 'code', 'file', 'json']),
  description: z.string().min(1, 'Output description is required'),
})

export const skillFeatureSchema = z.object({
  title: z.string().min(1, 'Feature title is required'),
  description: z.string().min(1, 'Feature description is required'),
})

export const skillCompatibilitySchema = z.object({
  claudeDesktop: z.boolean().default(true),
  claudeCode: z.boolean().default(true),
  claudeWeb: z.boolean().default(false),
})

export const skillDependenciesSchema = z.object({
  skills: z.array(z.string()).default([]),
  mcpServers: z.array(z.string()).default([]),
})

// Main skill schema for form validation
export const skillFormSchema = z.object({
  name: z.string().min(3, 'Skill name must be at least 3 characters').max(64, 'Skill name must be less than 64 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters').max(100, 'Slug must be less than 100 characters').regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  summary: z.string().min(10, 'Summary must be at least 10 characters').max(140, 'Summary must be less than 140 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters').max(200, 'Description must be less than 200 characters'),
  bannerImage: z.string().url().optional().nullable(),
  category: z.enum(['pair-programming', 'agile', 'documentation', 'learning', 'ai-engineering', 'custom']),
  tags: z.array(z.string()).min(1, 'At least one tag is required').max(10, 'Maximum 10 tags allowed'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
  targetAudience: z.array(z.string()).min(1, 'At least one target audience is required'),
  benefits: z.array(z.string()).min(1, 'At least one benefit is required').max(10, 'Maximum 10 benefits allowed'),
  features: z.array(skillFeatureSchema).min(1, 'At least one feature is required'),
  inputs: z.array(skillInputSchema).optional(),
  outputs: z.array(skillOutputSchema).optional(),
  skillPrompt: z.string().min(50, 'Skill prompt must be at least 50 characters'),
  readme: z.string().min(100, 'README must be at least 100 characters'),
  visibility: z.enum(['private', 'cohort', 'public']).default('private'),
  pricingType: z.enum(['free', 'paid']).default('free'),
  price: z.number().min(0).default(0),
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Version must be in format X.Y.Z').default('1.0.0'),
  compatibility: skillCompatibilitySchema,
  dependencies: skillDependenciesSchema,
  claudeDependencies: z.string().optional(),
  claudeLicense: z.string().default('MIT'),
})

// Type inference from schema
export type SkillFormData = z.infer<typeof skillFormSchema>
export type SkillInput = z.infer<typeof skillInputSchema>
export type SkillOutput = z.infer<typeof skillOutputSchema>
export type SkillFeature = z.infer<typeof skillFeatureSchema>

// Slug generation helper
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
