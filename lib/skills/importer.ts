/**
 * Imports Claude Skills from ZIP files
 */

import JSZip from 'jszip'
import yaml from 'yaml'
import { ClaudeSkillMetadata, ImportedSkill, FILE_TYPE_MAP } from './types'

/**
 * Parse YAML frontmatter from SKILL.md content
 */
function parseFrontmatter(content: string): {
  metadata: ClaudeSkillMetadata
  instructions: string
} {
  // Match YAML frontmatter between --- markers
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/

  const match = content.match(frontmatterRegex)

  if (!match) {
    throw new Error('Invalid SKILL.md format: YAML frontmatter not found')
  }

  const [, frontmatterYaml, instructions] = match

  let metadata: any

  try {
    metadata = yaml.parse(frontmatterYaml)
  } catch (error) {
    throw new Error('Invalid YAML frontmatter in SKILL.md')
  }

  // Validate required fields
  if (!metadata.name || typeof metadata.name !== 'string') {
    throw new Error('SKILL.md must have a "name" field in frontmatter')
  }

  if (!metadata.description || typeof metadata.description !== 'string') {
    throw new Error('SKILL.md must have a "description" field in frontmatter')
  }

  return {
    metadata: {
      name: metadata.name,
      description: metadata.description,
      dependencies: metadata.dependencies || undefined,
      license: metadata.license || 'MIT',
    },
    instructions: instructions.trim(),
  }
}

/**
 * Extract skill from ZIP buffer
 */
export async function extractSkillFromZip(zipBuffer: Buffer): Promise<ImportedSkill> {
  const zip = await JSZip.loadAsync(zipBuffer)

  // Find the skill folder (should be root or single top-level folder)
  const files = Object.keys(zip.files)

  // Find SKILL.md (case-insensitive)
  let skillMdPath: string | null = null
  let skillFolderPrefix = ''

  for (const path of files) {
    if (path.toUpperCase().endsWith('SKILL.MD')) {
      skillMdPath = path
      // Get folder prefix if SKILL.md is in a subfolder
      const parts = path.split('/')
      if (parts.length > 1) {
        skillFolderPrefix = parts[0] + '/'
      }
      break
    }
  }

  if (!skillMdPath) {
    throw new Error('SKILL.md not found in ZIP file')
  }

  // Read SKILL.md
  const skillMdFile = zip.files[skillMdPath]
  const skillMdContent = await skillMdFile.async('text')

  // Parse frontmatter and instructions
  const { metadata, instructions } = parseFrontmatter(skillMdContent)

  // Extract resource files (everything except SKILL.md and LICENSE.txt)
  const resources: Array<{
    filename: string
    filepath: string
    content: Buffer
  }> = []

  for (const [path, file] of Object.entries(zip.files)) {
    // Skip SKILL.md, LICENSE.txt, and directories
    if (
      file.dir ||
      path.toUpperCase().endsWith('SKILL.MD') ||
      path.toUpperCase().endsWith('LICENSE.TXT')
    ) {
      continue
    }

    // Remove folder prefix to get relative path
    const relativePath = skillFolderPrefix ? path.replace(skillFolderPrefix, '') : path

    // Skip if empty path
    if (!relativePath) continue

    const content = await file.async('nodebuffer')
    const filename = relativePath.split('/').pop() || relativePath

    resources.push({
      filename,
      filepath: relativePath,
      content,
    })
  }

  return {
    metadata,
    instructions,
    resources,
  }
}

/**
 * Validate imported skill
 */
export function validateImportedSkill(importedSkill: ImportedSkill): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  // Validate metadata
  if (!importedSkill.metadata.name || importedSkill.metadata.name.length > 64) {
    errors.push('Skill name must be between 1-64 characters')
  }

  if (
    !importedSkill.metadata.description ||
    importedSkill.metadata.description.length > 200
  ) {
    errors.push('Skill description must be between 1-200 characters')
  }

  if (!importedSkill.instructions || importedSkill.instructions.trim().length === 0) {
    errors.push('Skill instructions cannot be empty')
  }

  // Validate resources
  if (importedSkill.resources.length > 10) {
    errors.push('Maximum 10 resource files allowed per skill')
  }

  importedSkill.resources.forEach((resource, index) => {
    if (resource.content.length > 10 * 1024 * 1024) {
      errors.push(`Resource ${resource.filename} exceeds 10MB limit`)
    }
  })

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Get file type from filename extension
 */
export function getFileTypeFromPath(filepath: string): 'image' | 'script' | 'data' | 'document' {
  const extension = filepath.split('.').pop()?.toLowerCase()
  return FILE_TYPE_MAP[extension || ''] || 'document'
}
