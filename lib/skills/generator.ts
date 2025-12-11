/**
 * Generates SKILL.md with YAML frontmatter in official Claude Skills format
 */

import yaml from 'yaml'
import { ClaudeSkill, ClaudeSkillMetadata } from './types'

/**
 * Escape YAML string value if needed
 */
function escapeYAMLString(value: string | null | undefined): string {
  // Handle null/undefined/non-string values
  if (!value || typeof value !== 'string') {
    return ''
  }

  // Check if value needs quoting
  const needsQuoting =
    value.includes(':') ||
    value.includes('#') ||
    value.includes('[') ||
    value.includes(']') ||
    value.includes('{') ||
    value.includes('}') ||
    value.includes(',') ||
    value.includes('&') ||
    value.includes('*') ||
    value.includes('!') ||
    value.includes('|') ||
    value.includes('>') ||
    value.includes('"') ||
    value.includes("'") ||
    value.includes('%') ||
    value.includes('@') ||
    value.includes('`') ||
    value.startsWith(' ') ||
    value.endsWith(' ') ||
    value.includes('\n')

  if (needsQuoting) {
    // Use single quotes for YAML (simpler escaping)
    // In single quotes, only single quotes need escaping (by doubling them)
    const escaped = value.replace(/'/g, "''")
    return `'${escaped}'`
  }

  return value
}

/**
 * Generate YAML frontmatter from skill metadata
 * According to official Claude Skills format, allowed fields are:
 * - name (required)
 * - description (required)
 * - license (optional)
 * - allowed-tools (optional)
 * - compatibility (optional)
 * - metadata (optional)
 */
function generateYAMLFrontmatter(metadata: ClaudeSkillMetadata): string {
  const lines = ['---']

  // Required fields with proper escaping
  lines.push(`name: ${escapeYAMLString(metadata.name)}`)
  lines.push(`description: ${escapeYAMLString(metadata.description)}`)

  // Optional license field
  if (metadata.license) {
    lines.push(`license: ${escapeYAMLString(metadata.license)}`)
  }

  lines.push('---')

  return lines.join('\n')
}

/**
 * Generate complete SKILL.md content
 */
export function generateSKILLmd(skill: ClaudeSkill): string {
  const metadata: ClaudeSkillMetadata = {
    // Use slug for name field (lowercase-with-hyphens), not display name
    // See: https://github.com/anthropics/skills/blob/main/template/SKILL.md
    name: skill.slug,
    description: skill.description,
    license: skill.license,
  }

  const frontmatter = generateYAMLFrontmatter(metadata)
  const instructions = skill.instructions || ''

  return `${frontmatter}\n\n${instructions}`
}

/**
 * Validate skill metadata before generation
 */
export function validateSkillMetadata(skill: Partial<ClaudeSkill>): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  // Slug validation (used as 'name' in SKILL.md)
  if (!skill.slug || skill.slug.trim().length === 0) {
    errors.push('Slug is required')
  } else if (skill.slug.length > 64) {
    errors.push('Slug must be 64 characters or less')
  } else if (!/^[a-z0-9-]+$/.test(skill.slug)) {
    errors.push('Slug can only contain lowercase letters, numbers, and hyphens')
  }

  // Description validation
  if (!skill.description || skill.description.trim().length === 0) {
    errors.push('Description is required')
  } else if (skill.description.length > 200) {
    errors.push('Description must be 200 characters or less')
  }

  // Instructions validation
  if (!skill.instructions || skill.instructions.trim().length === 0) {
    errors.push('Instructions are required')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Generate LICENSE.txt content
 */
export function generateLicenseFile(licenseType: string): string | null {
  const licenses: Record<string, string> = {
    MIT: `MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,

    'Apache-2.0': `Apache License
Version 2.0, January 2004
http://www.apache.org/licenses/

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.`,
  }

  return licenses[licenseType] || null
}
