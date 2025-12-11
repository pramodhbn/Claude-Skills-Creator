'use client'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { InfoTooltip } from '@/components/ui/info-tooltip'
import { ImageUpload } from '@/components/ui/image-upload'
import { X } from 'lucide-react'
import type { SkillFormData } from '@/lib/validators/skill-schema'
import { useState } from 'react'
import { VALID_LICENSES } from '@/lib/skills/types'

interface SkillMetadataFormProps {
  formData: Partial<SkillFormData>
  onChange: (field: string, value: any) => void
}

export default function SkillMetadataForm({ formData, onChange }: SkillMetadataFormProps) {
  const [tagInput, setTagInput] = useState('')
  const [audienceInput, setAudienceInput] = useState('')
  const [benefitInput, setBenefitInput] = useState('')
  const [featureTitle, setFeatureTitle] = useState('')
  const [featureDesc, setFeatureDesc] = useState('')

  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      onChange('tags', [...(formData.tags || []), tagInput.trim()])
      setTagInput('')
    }
  }

  const removeTag = (tag: string) => {
    onChange('tags', formData.tags?.filter((t) => t !== tag) || [])
  }

  const addAudience = () => {
    if (audienceInput.trim() && !formData.targetAudience?.includes(audienceInput.trim())) {
      onChange('targetAudience', [...(formData.targetAudience || []), audienceInput.trim()])
      setAudienceInput('')
    }
  }

  const removeAudience = (audience: string) => {
    onChange('targetAudience', formData.targetAudience?.filter((a) => a !== audience) || [])
  }

  const addBenefit = () => {
    if (benefitInput.trim()) {
      onChange('benefits', [...(formData.benefits || []), benefitInput.trim()])
      setBenefitInput('')
    }
  }

  const removeBenefit = (index: number) => {
    onChange('benefits', formData.benefits?.filter((_, i) => i !== index) || [])
  }

  const addFeature = () => {
    if (featureTitle.trim() && featureDesc.trim()) {
      onChange('features', [
        ...(formData.features || []),
        { title: featureTitle.trim(), description: featureDesc.trim() },
      ])
      setFeatureTitle('')
      setFeatureDesc('')
    }
  }

  const removeFeature = (index: number) => {
    onChange('features', formData.features?.filter((_, i) => i !== index) || [])
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Skill Name */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="name">
              Skill Name <span className="text-red-500">*</span>
            </Label>
            <InfoTooltip content="Give your skill a clear, memorable name (max 64 characters for Claude Skills format)" />
          </div>
          <Input
            id="name"
            placeholder="e.g., Code Review Assistant"
            value={formData.name || ''}
            onChange={(e) => onChange('name', e.target.value.slice(0, 64))}
            maxLength={64}
            required
          />
          <p className="text-xs text-gray-500">
            {formData.name?.length || 0}/64 characters
          </p>
        </div>

        {/* Slug */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="slug">
              URL Slug <span className="text-red-500">*</span>
            </Label>
            <InfoTooltip content="A URL-friendly version of your skill name. Use lowercase letters, numbers, and hyphens only. Auto-generated from the name." />
          </div>
          <Input
            id="slug"
            placeholder="code-review-assistant"
            value={formData.slug || ''}
            onChange={(e) => onChange('slug', e.target.value)}
            pattern="[a-z0-9-]+"
            required
          />
          <p className="text-xs text-gray-500">Auto-generated from name, lowercase with dashes</p>
        </div>
      </div>

      {/* Summary */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="summary">
            Summary <span className="text-red-500">*</span>
          </Label>
          <InfoTooltip content="A concise one-line summary that appears in search results and previews. Think of it as your skill's tagline. Maximum 140 characters." />
        </div>
        <Input
          id="summary"
          placeholder="One-line description (max 140 characters)"
          value={formData.summary || ''}
          onChange={(e) => onChange('summary', e.target.value)}
          maxLength={140}
          required
        />
        <p className="text-xs text-gray-500">
          {formData.summary?.length || 0}/140 characters
        </p>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="description">
            Description <span className="text-red-500">*</span>
          </Label>
          <InfoTooltip content="Brief description for Claude Skills format (max 200 characters). Explains purpose and usage context." />
        </div>
        <Textarea
          id="description"
          placeholder="Explains what the skill does and when to use it (max 200 characters)"
          value={formData.description || ''}
          onChange={(e) => onChange('description', e.target.value.slice(0, 200))}
          maxLength={200}
          rows={3}
          required
        />
        <p className="text-xs text-gray-500">
          {formData.description?.length || 0}/200 characters (Claude Skills format)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Dependencies */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="claudeDependencies">
              Dependencies (Optional)
            </Label>
            <InfoTooltip content="Required packages for Claude Skills format. Example: python>=3.8, pandas>=1.5.0" />
          </div>
          <Input
            id="claudeDependencies"
            placeholder="e.g., python>=3.8, pandas>=1.5.0"
            value={formData.claudeDependencies || ''}
            onChange={(e) => onChange('claudeDependencies', e.target.value)}
          />
          <p className="text-xs text-gray-500">
            Comma-separated list of required software packages
          </p>
        </div>

        {/* License */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="claudeLicense">
              License
            </Label>
            <InfoTooltip content="License type for your skill. Defaults to MIT." />
          </div>
          <select
            id="claudeLicense"
            value={formData.claudeLicense || 'MIT'}
            onChange={(e) => onChange('claudeLicense', e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {VALID_LICENSES.map((license) => (
              <option key={license} value={license}>
                {license}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Banner Image */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label>Banner Image</Label>
          <InfoTooltip content="Upload a banner image for your skill. This will be displayed in the skill library and on the skill's page. Recommended size: 1200x400px" />
        </div>
        <ImageUpload
          value={formData.bannerImage || null}
          onChange={(url) => onChange('bannerImage', url)}
          label="Upload Banner (1200x400px recommended)"
          maxSizeMB={5}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category">
            Category <span className="text-red-500">*</span>
          </Label>
          <Select
            id="category"
            value={formData.category || 'custom'}
            onChange={(e) => onChange('category', e.target.value)}
          >
            <option value="pair-programming">Pair Programming</option>
            <option value="agile">Agile</option>
            <option value="documentation">Documentation</option>
            <option value="learning">Learning</option>
            <option value="ai-engineering">AI Engineering</option>
            <option value="custom">Custom</option>
          </Select>
        </div>

        {/* Difficulty */}
        <div className="space-y-2">
          <Label htmlFor="difficulty">
            Difficulty <span className="text-red-500">*</span>
          </Label>
          <Select
            id="difficulty"
            value={formData.difficulty || 'beginner'}
            onChange={(e) => onChange('difficulty', e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="expert">Expert</option>
          </Select>
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <Label htmlFor="tags">Tags <span className="text-red-500">*</span></Label>
        <div className="flex gap-2">
          <Input
            id="tags"
            placeholder="Add a tag..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
          />
          <Button type="button" onClick={addTag}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.tags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
            >
              {tag}
              <button onClick={() => removeTag(tag)} className="hover:text-blue-900">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Target Audience */}
      <div className="space-y-2">
        <Label htmlFor="audience">Target Audience <span className="text-red-500">*</span></Label>
        <div className="flex gap-2">
          <Input
            id="audience"
            placeholder="e.g., developers, designers..."
            value={audienceInput}
            onChange={(e) => setAudienceInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAudience())}
          />
          <Button type="button" onClick={addAudience}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.targetAudience?.map((audience) => (
            <span
              key={audience}
              className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
            >
              {audience}
              <button onClick={() => removeAudience(audience)} className="hover:text-green-900">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="space-y-2">
        <Label htmlFor="benefits">Benefits <span className="text-red-500">*</span></Label>
        <div className="flex gap-2">
          <Input
            id="benefits"
            placeholder="e.g., Save 2+ hours per code review"
            value={benefitInput}
            onChange={(e) => setBenefitInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
          />
          <Button type="button" onClick={addBenefit}>Add</Button>
        </div>
        <ul className="mt-2 space-y-1">
          {formData.benefits?.map((benefit, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <span className="text-green-600">✓</span>
              <span className="flex-1">{benefit}</span>
              <button
                onClick={() => removeBenefit(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Features */}
      <div className="space-y-2">
        <Label>Features <span className="text-red-500">*</span></Label>
        <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
          <Input
            placeholder="Feature title..."
            value={featureTitle}
            onChange={(e) => setFeatureTitle(e.target.value)}
          />
          <Input
            placeholder="Feature description..."
            value={featureDesc}
            onChange={(e) => setFeatureDesc(e.target.value)}
          />
          <Button type="button" onClick={addFeature} className="w-full">
            Add Feature
          </Button>
        </div>
        <div className="mt-2 space-y-2">
          {formData.features?.map((feature, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-900">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
                <button
                  onClick={() => removeFeature(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Version & Visibility */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="version">Version</Label>
          <Input
            id="version"
            placeholder="1.0.0"
            value={formData.version || '1.0.0'}
            onChange={(e) => onChange('version', e.target.value)}
            pattern="\d+\.\d+\.\d+"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="visibility">Visibility</Label>
          <Select
            id="visibility"
            value={formData.visibility || 'private'}
            onChange={(e) => onChange('visibility', e.target.value)}
          >
            <option value="private">Private</option>
            <option value="cohort">Cohort</option>
            <option value="public">Public</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pricing">Pricing</Label>
          <Select
            id="pricing"
            value={formData.pricingType || 'free'}
            onChange={(e) => onChange('pricingType', e.target.value)}
          >
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </Select>
        </div>
      </div>

      {/* Compatibility */}
      <div className="space-y-2">
        <Label>Compatibility</Label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.compatibility?.claudeDesktop ?? true}
              onChange={(e) =>
                onChange('compatibility', {
                  ...formData.compatibility,
                  claudeDesktop: e.target.checked,
                })
              }
              className="rounded"
            />
            <span className="text-sm">Claude Desktop</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.compatibility?.claudeCode ?? true}
              onChange={(e) =>
                onChange('compatibility', {
                  ...formData.compatibility,
                  claudeCode: e.target.checked,
                })
              }
              className="rounded"
            />
            <span className="text-sm">Claude Code</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.compatibility?.claudeWeb ?? false}
              onChange={(e) =>
                onChange('compatibility', {
                  ...formData.compatibility,
                  claudeWeb: e.target.checked,
                })
              }
              className="rounded"
            />
            <span className="text-sm">Claude Web</span>
          </label>
        </div>
      </div>
    </div>
  )
}
