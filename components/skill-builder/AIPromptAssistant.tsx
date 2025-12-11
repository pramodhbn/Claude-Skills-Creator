'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Sparkles, X, Loader2, Copy, Check } from 'lucide-react'
import type { SkillFormData } from '@/lib/validators/skill-schema'

interface AIPromptAssistantProps {
  onClose: () => void
  onInsertPrompt: (prompt: string) => void
  skillContext: Partial<SkillFormData>
}

export default function AIPromptAssistant({
  onClose,
  onInsertPrompt,
  skillContext,
}: AIPromptAssistantProps) {
  const [userInput, setUserInput] = useState('')
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (userInput.trim().length < 5) {
      setError('Please provide a brief description (at least 5 characters)')
      return
    }

    setLoading(true)
    setError(null)
    setGeneratedPrompt('')

    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userInput,
          skillContext: {
            name: skillContext.name,
            category: skillContext.category,
            targetAudience: skillContext.targetAudience,
            inputs: skillContext.inputs,
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate prompt')
      }

      setGeneratedPrompt(data.prompt)
    } catch (err: any) {
      setError(err.message || 'Failed to generate prompt')
      console.error('AI generation error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleInsert = () => {
    onInsertPrompt(generatedPrompt)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                AI Prompt Assistant
              </CardTitle>
              <CardDescription className="mt-2">
                Describe your skill in 1-2 lines, and AI will generate a comprehensive prompt for you
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto pt-6 space-y-6">
          {/* User Input Section */}
          <div className="space-y-2">
            <Label htmlFor="user-input" className="text-base font-semibold">
              What should this skill do?
            </Label>
            <Textarea
              id="user-input"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Example: Review code for security vulnerabilities and best practices"
              rows={3}
              className="resize-none"
              disabled={loading}
            />
            <p className="text-sm text-gray-500">
              💡 Tip: Be specific but brief. Include the main task and key requirements.
            </p>
          </div>

          {/* Skill Context Preview */}
          {(skillContext.name || skillContext.inputs?.length) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">
                Skill Context (will be used by AI):
              </h4>
              <div className="text-sm text-blue-700 space-y-1">
                {skillContext.name && (
                  <p>
                    <strong>Name:</strong> {skillContext.name}
                  </p>
                )}
                {skillContext.category && (
                  <p>
                    <strong>Category:</strong> {skillContext.category}
                  </p>
                )}
                {skillContext.inputs && skillContext.inputs.length > 0 && (
                  <p>
                    <strong>Inputs:</strong> {skillContext.inputs.map((i) => i.name).join(', ')}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={loading || userInput.trim().length < 5}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating your prompt...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Prompt with AI
              </>
            )}
          </Button>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <p className="font-semibold">Error:</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Generated Prompt */}
          {generatedPrompt && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Generated Prompt:</Label>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-1" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-sm whitespace-pre-wrap font-mono">{generatedPrompt}</pre>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setGeneratedPrompt('')} className="flex-1">
                  Generate New Prompt
                </Button>
                <Button onClick={handleInsert} className="flex-1">
                  Insert into Editor
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
