'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import SkillMetadataForm from '@/components/skill-builder/SkillMetadataForm'
import SkillInputsForm from '@/components/skill-builder/SkillInputsForm'
import SkillPromptEditor from '@/components/skill-builder/SkillPromptEditor'
import SkillPreview from '@/components/skill-builder/SkillPreview'
import { generateSlug } from '@/lib/validators/skill-schema'
import { generateSkillZip, downloadBlob } from '@/lib/skill-generator/zip-builder'
import type { SkillFormData } from '@/lib/validators/skill-schema'
import { Download, Save, ArrowLeft, History } from 'lucide-react'

type TabType = 'metadata' | 'inputs' | 'prompt' | 'preview'

export default function EditSkillPage() {
  const router = useRouter()
  const params = useParams()
  const skillId = params.id as string

  const [activeTab, setActiveTab] = useState<TabType>('metadata')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [originalSkill, setOriginalSkill] = useState<any>(null)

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

  // Load skill data on mount
  useEffect(() => {
    async function loadSkill() {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
          router.push('/login')
          return
        }

        // Fetch the skill
        const { data: skill, error: fetchError } = await supabase
          .from('skills')
          .select('*')
          .eq('id', skillId)
          .single()

        if (fetchError) throw fetchError

        // Check if user owns this skill
        if (skill.author_id !== user.id) {
          setError('You do not have permission to edit this skill')
          return
        }

        setOriginalSkill(skill)

        // Map database fields to form data
        setFormData({
          name: skill.name,
          slug: skill.slug,
          summary: skill.summary || '',
          description: skill.description || '',
          bannerImage: skill.banner_image || undefined,
          category: skill.category || 'custom',
          tags: skill.tags || [],
          difficulty: skill.difficulty || 'beginner',
          targetAudience: skill.target_audience || [],
          benefits: skill.benefits || [],
          features: skill.features || [],
          inputs: skill.inputs || [],
          outputs: skill.outputs || [],
          skillPrompt: skill.skill_prompt || '',
          readme: skill.readme || '',
          visibility: skill.visibility || 'private',
          pricingType: skill.pricing_type || 'free',
          price: skill.price || 0,
          version: skill.version || '1.0.0',
          compatibility: skill.compatibility || {
            claudeDesktop: true,
            claudeCode: true,
            claudeWeb: false,
          },
          dependencies: skill.dependencies || {
            skills: [],
            mcpServers: [],
          },
        })
      } catch (err: any) {
        setError(err.message || 'Failed to load skill')
        console.error('Load error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadSkill()
  }, [skillId, router])

  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Auto-generate slug when name changes (but warn if it differs from original)
    if (field === 'name' && typeof value === 'string') {
      const newSlug = generateSlug(value)
      setFormData((prev) => ({ ...prev, slug: newSlug }))
    }
  }

  const handleExport = async () => {
    setSaving(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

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
      setSaving(false)
    }
  }

  const handleSave = async (publish: boolean = false) => {
    setSaving(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) throw new Error('Not authenticated')

      // Save current version to skill_versions table before updating
      if (originalSkill) {
        await supabase.from('skill_versions').insert({
          skill_id: skillId,
          version: originalSkill.version,
          changes: 'Updated skill',
          skill_data: originalSkill,
        })
      }

      const skillData = {
        name: formData.name!,
        slug: formData.slug!,
        summary: formData.summary || null,
        description: formData.description || null,
        banner_image: formData.bannerImage || null,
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
        updated_at: new Date().toISOString(),
        published_at: publish && !originalSkill?.published_at
          ? new Date().toISOString()
          : originalSkill?.published_at,
      }

      const { error: updateError } = await supabase
        .from('skills')
        .update(skillData)
        .eq('id', skillId)

      if (updateError) throw updateError

      // Refresh the page to show updated data
      router.push('/skills')
      router.refresh()
    } catch (err: any) {
      setError(err.message || 'Failed to save skill')
      console.error('Save error:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading skill...</p>
        </div>
      </div>
    )
  }

  if (error && !originalSkill) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Card>
          <CardContent className="py-16 text-center">
            <div className="text-red-600 text-lg font-semibold">{error}</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Edit Skill</h1>
              <p className="text-gray-600 mt-1">
                Update your Claude Skill settings and content
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/skills/${skillId}/coupons`}>
            <Button variant="outline" size="sm">
              Manage Coupons
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/skills/${skillId}/versions`)}
            disabled
            title="Version history coming soon"
          >
            <History className="w-4 h-4 mr-2" />
            Version History
          </Button>
        </div>
      </div>

      {/* Editing Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">✏️</div>
          <div className="flex-1">
            <h3 className="font-semibold text-blue-900">
              Editing: {originalSkill?.name}
            </h3>
            <p className="text-sm text-blue-700 mt-1">
              Version {originalSkill?.version} • Last updated: {new Date(originalSkill?.updated_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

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
          onClick={() => router.push('/skills')}
          disabled={saving}
        >
          Cancel
        </Button>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={saving || !formData.name || !formData.slug}
          >
            <Download className="w-4 h-4 mr-2" />
            {saving ? 'Exporting...' : 'Export ZIP'}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSave(false)}
            disabled={saving || !formData.name || !formData.slug}
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button
            onClick={() => handleSave(true)}
            disabled={saving || !formData.name || !formData.slug}
          >
            {saving ? 'Publishing...' : originalSkill?.published_at ? 'Update & Publish' : 'Save & Publish'}
          </Button>
        </div>
      </div>
    </div>
  )
}
