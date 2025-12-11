// Export all templates from both files
import { skillTemplates, type SkillTemplate } from './templates'
import { additionalTemplates } from './additional-templates'

// Combine all templates
export const allTemplates = [...skillTemplates, ...additionalTemplates]

// Re-export types
export type { SkillTemplate }

// Helper functions that work with all templates
export function getTemplateById(id: string): SkillTemplate | undefined {
  return allTemplates.find((t) => t.id === id)
}

export function getTemplatesByCategory(category: string): SkillTemplate[] {
  return allTemplates.filter((t) => t.category === category)
}

export function getTemplatesByDifficulty(
  difficulty: string
): SkillTemplate[] {
  return allTemplates.filter((t) => t.difficulty === difficulty)
}

// Export for backward compatibility
export { skillTemplates } from './templates'
export { additionalTemplates } from './additional-templates'
