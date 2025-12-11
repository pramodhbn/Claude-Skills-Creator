/**
 * TypeScript types for Claude Skills format
 */

export interface ClaudeSkillMetadata {
  name: string // Skill slug (lowercase-with-hyphens), max 64 characters, e.g., "brand-guidelines"
  description: string // max 200 characters
  license?: string // e.g., "MIT", "Apache-2.0", "Complete terms in LICENSE.txt"
  // Note: dependencies are not allowed in SKILL.md frontmatter
  // Allowed frontmatter fields are: name, description, license, allowed-tools, compatibility, metadata
  // See: https://github.com/anthropics/skills/blob/main/template/SKILL.md
}

export interface SkillResource {
  id: string
  skill_id: string
  filename: string
  filepath: string // path within skill folder
  file_type: 'image' | 'script' | 'data' | 'document'
  mime_type?: string
  file_size: number
  storage_url: string
  created_at: string
  updated_at: string
}

export interface ClaudeSkill {
  id: string
  name: string
  slug: string
  description: string
  instructions: string // markdown content
  dependencies?: string
  license: string
  version: string
  author_id: string
  visibility: string
  status: string
  created_at: string
  updated_at: string
}

export interface ClaudeSkillPackage {
  skill: ClaudeSkill
  resources: SkillResource[]
  skillMdContent: string
  folderName: string
}

export interface ImportedSkill {
  metadata: ClaudeSkillMetadata
  instructions: string
  resources: Array<{
    filename: string
    filepath: string
    content: Buffer
  }>
}

export const VALID_LICENSES = [
  'MIT',
  'Apache-2.0',
  'GPL-3.0',
  'BSD-3-Clause',
  'ISC',
  'LGPL-3.0',
  'MPL-2.0',
  'Custom',
] as const

export type LicenseType = (typeof VALID_LICENSES)[number]

export const FILE_TYPE_MAP: Record<string, 'image' | 'script' | 'data' | 'document'> = {
  // Images
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  gif: 'image',
  svg: 'image',
  webp: 'image',

  // Scripts
  py: 'script',
  js: 'script',
  ts: 'script',
  sh: 'script',
  bash: 'script',

  // Data
  json: 'data',
  csv: 'data',
  xml: 'data',
  yaml: 'data',
  yml: 'data',
  txt: 'data',

  // Documents
  md: 'document',
  pdf: 'document',
  doc: 'document',
  docx: 'document',
}

export const MAX_RESOURCE_SIZE = 10 * 1024 * 1024 // 10MB
export const MAX_RESOURCES_PER_SKILL = 10
