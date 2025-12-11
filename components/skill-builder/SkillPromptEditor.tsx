'use client'

import { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import type { SkillFormData } from '@/lib/validators/skill-schema'
import dynamic from 'next/dynamic'
import { Sparkles } from 'lucide-react'
import AIPromptAssistant from './AIPromptAssistant'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

interface SkillPromptEditorProps {
  formData: Partial<SkillFormData>
  onChange: (field: string, value: any) => void
}

export default function SkillPromptEditor({ formData, onChange }: SkillPromptEditorProps) {
  const [showAIAssistant, setShowAIAssistant] = useState(false)

  return (
    <div className="space-y-6">
      {/* AI Assistant Modal */}
      {showAIAssistant && (
        <AIPromptAssistant
          onClose={() => setShowAIAssistant(false)}
          onInsertPrompt={(prompt) => onChange('skillPrompt', prompt)}
          skillContext={formData}
        />
      )}

      {/* Skill Prompt */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="skillPrompt">
            Skill Prompt <span className="text-red-500">*</span>
          </Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowAIAssistant(true)}
            className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 hover:from-purple-100 hover:to-blue-100"
          >
            <Sparkles className="w-4 h-4 mr-2 text-purple-600" />
            Generate with AI
          </Button>
        </div>
        <p className="text-sm text-gray-600">
          Write the instructions that guide Claude's behavior, or use AI to generate a professional prompt
        </p>
        <div className="border rounded-md overflow-hidden">
          <MonacoEditor
            height="400px"
            defaultLanguage="markdown"
            theme="vs-light"
            value={formData.skillPrompt || ''}
            onChange={(value) => onChange('skillPrompt', value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              wordWrap: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>
        <p className="text-xs text-gray-500">
          Tip: Be specific about Claude's role, expected behavior, and output format
        </p>
      </div>

      {/* README */}
      <div className="space-y-2">
        <Label htmlFor="readme">
          README <span className="text-red-500">*</span>
        </Label>
        <p className="text-sm text-gray-600">
          Comprehensive documentation for users of this skill
        </p>
        <div className="border rounded-md overflow-hidden">
          <MonacoEditor
            height="400px"
            defaultLanguage="markdown"
            theme="vs-light"
            value={formData.readme || ''}
            onChange={(value) => onChange('readme', value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              wordWrap: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>
        <p className="text-xs text-gray-500">
          Include usage instructions, examples, and any prerequisites
        </p>
      </div>

      {/* Prompt Template Examples */}
      <div className="p-4 bg-blue-50 rounded-lg space-y-3">
        <h4 className="font-medium text-blue-900">💡 Prompt Writing Tips</h4>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>
            <strong>Define the role:</strong> "You are an expert code reviewer..."
          </li>
          <li>
            <strong>Specify behavior:</strong> "Analyze the code for security vulnerabilities, performance issues, and best practices..."
          </li>
          <li>
            <strong>Set output format:</strong> "Provide your review as a markdown document with sections for..."
          </li>
          <li>
            <strong>Include examples:</strong> Show Claude what good output looks like
          </li>
          <li>
            <strong>Reference inputs:</strong> Use placeholders like "{'{{code}}'}" or "{'{{language}}'}"
          </li>
        </ul>
      </div>

      {/* README Template Example */}
      <div className="p-4 bg-green-50 rounded-lg space-y-3">
        <h4 className="font-medium text-green-900">📖 README Structure Suggestions</h4>
        <ul className="text-sm text-green-800 space-y-2">
          <li>
            <strong>Overview:</strong> What does this skill do?
          </li>
          <li>
            <strong>Usage:</strong> How to use this skill step-by-step
          </li>
          <li>
            <strong>Inputs:</strong> What information does the user need to provide?
          </li>
          <li>
            <strong>Outputs:</strong> What will the skill produce?
          </li>
          <li>
            <strong>Examples:</strong> Sample inputs and expected outputs
          </li>
          <li>
            <strong>Tips:</strong> Best practices and recommendations
          </li>
        </ul>
      </div>

      {/* Quick Templates */}
      <div className="space-y-3">
        <Label>Quick Start Templates</Label>
        <div className="grid md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              const template = `# ${formData.name || 'Skill Name'}

## Overview
${formData.description || 'Description of what this skill does...'}

## Usage
1. Provide the required inputs
2. Run the skill
3. Review the generated output

## Inputs
${formData.inputs?.map((input) => `- **${input.label}** (${input.type}): ${input.description || 'No description'}`).join('\n') || 'No inputs defined yet'}

## Outputs
${formData.outputs?.map((output) => `- **${output.name}** (${output.type}): ${output.description}`).join('\n') || 'No outputs defined yet'}

## Example
\`\`\`
[Provide example usage here]
\`\`\`

## Tips
- [Add helpful tips here]

## Version History
- ${formData.version || '1.0.0'}: Initial release
`
              onChange('readme', template)
            }}
            className="p-4 text-left bg-white border rounded-lg hover:border-blue-500 hover:shadow-md transition"
          >
            <h5 className="font-medium text-gray-900">📄 Standard README</h5>
            <p className="text-sm text-gray-600 mt-1">
              Basic structure with all essential sections
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              const template = `You are an expert assistant specialized in ${formData.category?.replace('-', ' ') || 'helping users'}.

## Your Role
${formData.description || 'Describe the specific role and expertise...'}

## Task
When the user provides inputs, you will:
1. Analyze the provided information
2. Apply best practices and expert knowledge
3. Generate comprehensive output

## Input Variables
${formData.inputs?.map((input) => `- \`{{${input.name}}}\`: ${input.description || input.label}`).join('\n') || 'No inputs defined yet'}

## Output Format
Provide your response as:
${formData.outputs?.map((output) => `- ${output.type.toUpperCase()}: ${output.description}`).join('\n') || 'Structured output based on requirements'}

## Guidelines
- Be thorough and accurate
- Use clear, professional language
- Provide actionable insights
- Include examples when helpful

Now, process the user's request using the provided inputs.
`
              onChange('skillPrompt', template)
            }}
            className="p-4 text-left bg-white border rounded-lg hover:border-blue-500 hover:shadow-md transition"
          >
            <h5 className="font-medium text-gray-900">✨ Basic Prompt</h5>
            <p className="text-sm text-gray-600 mt-1">
              Simple template with input variables
            </p>
          </button>
        </div>
      </div>
    </div>
  )
}
