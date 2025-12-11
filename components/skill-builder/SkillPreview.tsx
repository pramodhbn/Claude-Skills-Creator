'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { SkillFormData } from '@/lib/validators/skill-schema'

interface SkillPreviewProps {
  formData: Partial<SkillFormData>
}

export default function SkillPreview({ formData }: SkillPreviewProps) {
  const generateSkillJson = () => {
    return {
      $schema: 'https://skillent.dev/schemas/skill-v1.json',
      version: formData.version || '1.0.0',
      id: formData.slug || 'skill-id',
      name: formData.name || 'Untitled Skill',
      slug: formData.slug || 'untitled-skill',
      author: {
        id: 'user-id',
        name: 'Author Name',
        profile: 'https://skillent.dev/u/username',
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
  }

  const skillJson = generateSkillJson()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Skill Preview</h3>
        <p className="text-gray-600">
          This is how your skill will appear to users and what the exported package will contain
        </p>
      </div>

      {/* Skill Card Preview */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-2xl">{formData.name || 'Untitled Skill'}</CardTitle>
            <span
              className={`px-3 py-1 rounded text-sm ${
                formData.visibility === 'public'
                  ? 'bg-green-100 text-green-700'
                  : formData.visibility === 'cohort'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {formData.visibility || 'private'}
            </span>
          </div>
          <p className="text-gray-600">{formData.summary || 'No summary provided'}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Description */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
            <p className="text-gray-700 whitespace-pre-wrap">
              {formData.description || 'No description provided'}
            </p>
          </div>

          {/* Metadata */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Details</h4>
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Category:</dt>
                  <dd className="font-medium">{formData.category || 'Not set'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Difficulty:</dt>
                  <dd className="font-medium capitalize">{formData.difficulty || 'Not set'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Version:</dt>
                  <dd className="font-medium">{formData.version || '1.0.0'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Pricing:</dt>
                  <dd className="font-medium capitalize">
                    {formData.pricingType || 'free'}
                    {formData.pricingType === 'paid' && ` ($${formData.price || 0})`}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Compatibility</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className={formData.compatibility?.claudeDesktop ? 'text-green-600' : 'text-gray-400'}>
                    {formData.compatibility?.claudeDesktop ? '✓' : '○'}
                  </span>
                  <span>Claude Desktop</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={formData.compatibility?.claudeCode ? 'text-green-600' : 'text-gray-400'}>
                    {formData.compatibility?.claudeCode ? '✓' : '○'}
                  </span>
                  <span>Claude Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={formData.compatibility?.claudeWeb ? 'text-green-600' : 'text-gray-400'}>
                    {formData.compatibility?.claudeWeb ? '✓' : '○'}
                  </span>
                  <span>Claude Web</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          {formData.tags && formData.tags.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Target Audience */}
          {formData.targetAudience && formData.targetAudience.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Target Audience</h4>
              <div className="flex flex-wrap gap-2">
                {formData.targetAudience.map((audience) => (
                  <span
                    key={audience}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Benefits */}
          {formData.benefits && formData.benefits.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Benefits</h4>
              <ul className="space-y-1">
                {formData.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features */}
          {formData.features && formData.features.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
              <div className="space-y-3">
                {formData.features.map((feature, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded">
                    <h5 className="font-medium text-gray-900">{feature.title}</h5>
                    <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inputs */}
          {formData.inputs && formData.inputs.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Inputs</h4>
              <div className="space-y-2">
                {formData.inputs.map((input, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <code className="px-2 py-1 bg-gray-100 rounded">{input.name}</code>
                    <span className="text-gray-600">({input.type})</span>
                    {input.required && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs">
                        Required
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outputs */}
          {formData.outputs && formData.outputs.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Outputs</h4>
              <div className="space-y-2">
                {formData.outputs.map((output, index) => (
                  <div key={index} className="text-sm">
                    <code className="px-2 py-1 bg-gray-100 rounded">{output.name}</code>
                    <span className="text-gray-600 ml-2">({output.type})</span>
                    <p className="text-gray-600 ml-2 mt-1">{output.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* File Structure Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Package File Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
            <div className="space-y-1">
              <div>📁 {formData.slug || 'skill-name'}/</div>
              <div className="ml-4">📄 skill.json ({JSON.stringify(skillJson).length} bytes)</div>
              <div className="ml-4">
                📄 README.md ({formData.readme?.length || 0} bytes)
              </div>
              <div className="ml-4">
                📄 SKILL_PROMPT.md ({formData.skillPrompt?.length || 0} bytes)
              </div>
              {formData.dependencies?.skills && formData.dependencies.skills.length > 0 && (
                <div className="ml-4">📄 dependencies.json</div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* JSON Preview */}
      <Card>
        <CardHeader>
          <CardTitle>skill.json Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto text-xs">
            {JSON.stringify(skillJson, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
