import JSZip from 'jszip'
import type { SkillFormData } from '@/lib/validators/skill-schema'

export async function generateSkillZip(
  formData: Partial<SkillFormData>,
  authorInfo: { id: string; name: string; username: string }
): Promise<Blob> {
  const zip = new JSZip()
  const skillFolder = zip.folder(formData.slug || 'skill')

  if (!skillFolder) {
    throw new Error('Failed to create skill folder')
  }

  // Generate skill.json
  const skillJson = {
    $schema: 'https://skillent.dev/schemas/skill-v1.json',
    version: formData.version || '1.0.0',
    id: formData.slug || 'skill-id',
    name: formData.name || 'Untitled Skill',
    slug: formData.slug || 'untitled-skill',
    author: {
      id: authorInfo.id,
      name: authorInfo.name,
      profile: `https://skillent.dev/u/${authorInfo.username}`,
    },
    summary: formData.summary || '',
    description: formData.description || '',
    category: formData.category || 'custom',
    tags: formData.tags || [],
    difficulty: formData.difficulty || 'beginner',
    targetAudience: formData.targetAudience || [],
    benefits: formData.benefits || [],
    features: formData.features || [],
    inputs: formData.inputs || [],
    outputs: formData.outputs || [],
    visibility: formData.visibility || 'private',
    pricing: {
      type: formData.pricingType || 'free',
      price: formData.price || 0,
      currency: 'USD',
    },
    compatibility: formData.compatibility || {
      claudeDesktop: true,
      claudeCode: true,
      claudeWeb: false,
    },
    dependencies: formData.dependencies || {
      skills: [],
      mcpServers: [],
    },
    stats: {
      downloads: 0,
      rating: 0,
      reviews: 0,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  }

  // Add skill.json
  skillFolder.file('skill.json', JSON.stringify(skillJson, null, 2))

  // Add README.md
  const readme = formData.readme || generateDefaultReadme(formData)
  skillFolder.file('README.md', readme)

  // Add SKILL_PROMPT.md
  const skillPrompt = formData.skillPrompt || generateDefaultPrompt(formData)
  skillFolder.file('SKILL_PROMPT.md', skillPrompt)

  // Add dependencies.json if there are dependencies
  if (
    formData.dependencies?.skills?.length ||
    formData.dependencies?.mcpServers?.length
  ) {
    skillFolder.file(
      'dependencies.json',
      JSON.stringify(formData.dependencies, null, 2)
    )
  }

  // Generate the ZIP
  const blob = await zip.generateAsync({ type: 'blob' })
  return blob
}

function generateDefaultReadme(formData: Partial<SkillFormData>): string {
  return `# ${formData.name || 'Skill Name'}

## Overview
${formData.description || 'This skill helps you accomplish specific tasks with Claude.'}

## Summary
${formData.summary || 'Short description of the skill'}

## Category
${formData.category || 'custom'}

## Difficulty
${formData.difficulty || 'beginner'}

## Usage

### Inputs
${
  formData.inputs && formData.inputs.length > 0
    ? formData.inputs
        .map(
          (input) =>
            `- **${input.label}** (\`${input.name}\`, ${input.type})${input.required ? ' *required*' : ''}: ${input.description || 'No description'}`
        )
        .join('\n')
    : 'No inputs required'
}

### Outputs
${
  formData.outputs && formData.outputs.length > 0
    ? formData.outputs
        .map((output) => `- **${output.name}** (${output.type}): ${output.description}`)
        .join('\n')
    : 'No specific outputs defined'
}

## Benefits
${
  formData.benefits && formData.benefits.length > 0
    ? formData.benefits.map((benefit) => `- ${benefit}`).join('\n')
    : '- Streamlines your workflow\n- Provides expert assistance'
}

## Features
${
  formData.features && formData.features.length > 0
    ? formData.features
        .map((feature) => `### ${feature.title}\n${feature.description}`)
        .join('\n\n')
    : 'Advanced features to enhance your productivity'
}

## Target Audience
${
  formData.targetAudience && formData.targetAudience.length > 0
    ? formData.targetAudience.map((audience) => `- ${audience}`).join('\n')
    : 'Developers and technical professionals'
}

## Compatibility
${formData.compatibility?.claudeDesktop ? '✓' : '✗'} Claude Desktop
${formData.compatibility?.claudeCode ? '✓' : '✗'} Claude Code
${formData.compatibility?.claudeWeb ? '✓' : '✗'} Claude Web

## Installation

1. Download this skill package
2. Extract the ZIP file
3. Move the folder to your Claude skills directory:
   - macOS/Linux: \`~/Library/Application Support/Claude/skills/\`
   - Windows: \`%APPDATA%\\Claude\\skills\\\`
4. Restart Claude Desktop

## Version
${formData.version || '1.0.0'}

## Tags
${formData.tags && formData.tags.length > 0 ? formData.tags.join(', ') : 'None'}

---

Generated with [SkillEnt](https://skillent.dev) - The Claude Skills Platform
`
}

function generateDefaultPrompt(formData: Partial<SkillFormData>): string {
  return `# ${formData.name || 'Skill Name'} - Skill Prompt

You are an expert assistant specialized in ${formData.category?.replace('-', ' ') || 'helping users'}.

## Your Role
${formData.description || 'You help users accomplish their tasks effectively and efficiently.'}

## Task
When the user provides inputs, you will:
1. Carefully analyze the provided information
2. Apply best practices and expert knowledge
3. Generate comprehensive, high-quality output
4. Ensure clarity and accuracy in all responses

## Input Variables
${
  formData.inputs && formData.inputs.length > 0
    ? formData.inputs
        .map(
          (input) =>
            `- \`{{${input.name}}}\` (${input.type})${input.required ? ' *required*' : ''}: ${input.description || input.label}`
        )
        .join('\n')
    : 'No specific inputs defined. Work with whatever the user provides.'
}

## Output Requirements
${
  formData.outputs && formData.outputs.length > 0
    ? formData.outputs
        .map(
          (output) =>
            `- ${output.name} (${output.type.toUpperCase()}): ${output.description}`
        )
        .join('\n')
    : 'Provide clear, well-structured output that directly addresses the user\'s needs.'
}

## Guidelines
- Be thorough and accurate in your analysis
- Use clear, professional language
- Provide actionable insights and recommendations
- Include relevant examples when helpful
- Structure your output for easy readability
- Ask clarifying questions if the input is ambiguous

## Key Benefits to Deliver
${
  formData.benefits && formData.benefits.length > 0
    ? formData.benefits.map((benefit) => `- ${benefit}`).join('\n')
    : '- High-quality, expert-level assistance\n- Clear and actionable guidance'
}

Now, process the user's request using the provided inputs and deliver exceptional results.
`
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
