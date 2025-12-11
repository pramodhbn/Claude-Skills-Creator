'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import SkillMetadataForm from '@/components/skill-builder/SkillMetadataForm'
import SkillInputsForm from '@/components/skill-builder/SkillInputsForm'
import SkillPromptEditor from '@/components/skill-builder/SkillPromptEditor'
import SkillPreview from '@/components/skill-builder/SkillPreview'
import TemplateSelector from '@/components/skill-builder/TemplateSelector'
import { generateSlug } from '@/lib/validators/skill-schema'
import { generateSkillZip, downloadBlob } from '@/lib/skill-generator/zip-builder'
import type { SkillFormData } from '@/lib/validators/skill-schema'
import type { SkillTemplate } from '@/lib/skill-templates'
import { Download, Lightbulb } from 'lucide-react'

type TabType = 'metadata' | 'inputs' | 'prompt' | 'preview'

export default function NewSkillPage() {
  const router = useRouter()
  const [showTemplateSelector, setShowTemplateSelector] = useState(true)
  const [selectedTemplate, setSelectedTemplate] = useState<SkillTemplate | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>('metadata')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState<Partial<SkillFormData>>({
    name: '',
    slug: '',
    summary: '',
    description: '',
    category: 'custom',
    tags: [],
    difficulty: 'beginner',
    targetAudience: [],
    benefits: [],
    features: [],
    inputs: [],
    outputs: [],
    skillPrompt: '',
    readme: '',
    visibility: 'private',
    pricingType: 'free',
    price: 0,
    version: '1.0.0',
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeWeb: false,
    },
    dependencies: {
      skills: [],
      mcpServers: [],
    },
  })

  const tabs = [
    { id: 'metadata' as TabType, label: 'Metadata', icon: '📝' },
    { id: 'inputs' as TabType, label: 'Inputs & Outputs', icon: '⚙️' },
    { id: 'prompt' as TabType, label: 'Prompt & Docs', icon: '✍️' },
    { id: 'preview' as TabType, label: 'Preview', icon: '👁️' },
  ]

  const handleTemplateSelect = (template: SkillTemplate | null) => {
    if (template) {
      setFormData(template.data)
      setSelectedTemplate(template)
    }
    setShowTemplateSelector(false)
  }

  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Auto-generate slug when name changes
    if (field === 'name' && typeof value === 'string') {
      setFormData((prev) => ({ ...prev, slug: generateSlug(value) }))
    }
  }

  const handleExport = async () => {
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error('Not authenticated')

      const { data: profile } = await supabase
        .from('profiles')
        .select('username, full_name')
        .eq('id', user.id)
        .single()

      const authorInfo = {
        id: user.id,
        name: profile?.full_name || user.email || 'Unknown',
        username: profile?.username || 'user',
      }

      const blob = await generateSkillZip(formData, authorInfo)
      downloadBlob(blob, `${formData.slug || 'skill'}.zip`)
    } catch (err: any) {
      setError(err.message || 'Failed to export skill')
      console.error('Export error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (publish: boolean = false) => {
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error('Not authenticated')

      const skillData = {
        author_id: user.id,
        name: formData.name!,
        slug: formData.slug!,
        summary: formData.summary || null,
        description: formData.description || null,
        category: formData.category || null,
        tags: formData.tags || [],
        difficulty: formData.difficulty || null,
        target_audience: formData.targetAudience || [],
        benefits: formData.benefits || [],
        features: formData.features || [],
        inputs: formData.inputs || [],
        outputs: formData.outputs || [],
        skill_prompt: formData.skillPrompt || null,
        readme: formData.readme || null,
        visibility: formData.visibility || 'private',
        pricing_type: formData.pricingType || 'free',
        price: formData.price || 0,
        version: formData.version || '1.0.0',
        compatibility: formData.compatibility,
        dependencies: formData.dependencies,
        published_at: publish ? new Date().toISOString() : null,
      }

      const { data, error } = await supabase
        .from('skills')
        .insert(skillData)
        .select()
        .single()

      if (error) throw error

      router.push('/skills')
      router.refresh()
    } catch (err: any) {
      setError(err.message || 'Failed to save skill')
      console.error('Save error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <TemplateSelector
          onSelect={handleTemplateSelect}
          onClose={() => router.back()}
        />
      )}

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Skill</h1>
          <p className="text-gray-600 mt-2">
            Build a custom Claude Skill by filling out the information below
          </p>
        </div>

        {/* Template Selected Banner */}
        {selectedTemplate && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <div className="text-3xl">{selectedTemplate.icon}</div>
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900">
                Using Template: {selectedTemplate.name}
              </h3>
              <p className="text-sm text-blue-700 mt-1">
                {selectedTemplate.description}
              </p>
              <p className="text-xs text-blue-600 mt-2">
                <Lightbulb className="w-4 h-4 inline mr-1" />
                You can customize any part of this template
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTemplateSelector(true)}
            >
              Change Template
            </Button>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                py-4 px-1 border-b-2 font-medium text-sm
                ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <Card>
        <CardContent className="pt-6">
          {activeTab === 'metadata' && (
            <SkillMetadataForm
              formData={formData}
              onChange={handleFieldChange}
            />
          )}
          {activeTab === 'inputs' && (
            <SkillInputsForm
              formData={formData}
              onChange={handleFieldChange}
            />
          )}
          {activeTab === 'prompt' && (
            <SkillPromptEditor
              formData={formData}
              onChange={handleFieldChange}
            />
          )}
          {activeTab === 'preview' && (
            <SkillPreview formData={formData} />
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
        >
          Cancel
        </Button>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={loading || !formData.name || !formData.slug}
          >
            <Download className="w-4 h-4 mr-2" />
            {loading ? 'Exporting...' : 'Export ZIP'}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSave(false)}
            disabled={loading || !formData.name || !formData.slug}
          >
            {loading ? 'Saving...' : 'Save Draft'}
          </Button>
          <Button
            onClick={() => handleSave(true)}
            disabled={loading || !formData.name || !formData.slug}
          >
            {loading ? 'Publishing...' : 'Save & Publish'}
          </Button>
        </div>
      </div>
    </div>
    </>
  )
}
