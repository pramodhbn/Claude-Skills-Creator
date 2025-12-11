'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X, Plus } from 'lucide-react'
import type { SkillFormData, SkillInput, SkillOutput } from '@/lib/validators/skill-schema'

interface SkillInputsFormProps {
  formData: Partial<SkillFormData>
  onChange: (field: string, value: any) => void
}

export default function SkillInputsForm({ formData, onChange }: SkillInputsFormProps) {
  const [showInputForm, setShowInputForm] = useState(false)
  const [showOutputForm, setShowOutputForm] = useState(false)

  const [inputForm, setInputForm] = useState<Partial<SkillInput>>({
    name: '',
    type: 'text',
    label: '',
    description: '',
    required: false,
    default: '',
    options: [],
    validation: {},
  })

  const [outputForm, setOutputForm] = useState<Partial<SkillOutput>>({
    name: '',
    type: 'markdown',
    description: '',
  })

  const [optionInput, setOptionInput] = useState('')

  const addInput = () => {
    if (inputForm.name && inputForm.label) {
      onChange('inputs', [...(formData.inputs || []), inputForm as SkillInput])
      setInputForm({
        name: '',
        type: 'text',
        label: '',
        description: '',
        required: false,
        default: '',
        options: [],
        validation: {},
      })
      setShowInputForm(false)
    }
  }

  const removeInput = (index: number) => {
    onChange('inputs', formData.inputs?.filter((_, i) => i !== index) || [])
  }

  const addOutput = () => {
    if (outputForm.name && outputForm.description) {
      onChange('outputs', [...(formData.outputs || []), outputForm as SkillOutput])
      setOutputForm({
        name: '',
        type: 'markdown',
        description: '',
      })
      setShowOutputForm(false)
    }
  }

  const removeOutput = (index: number) => {
    onChange('outputs', formData.outputs?.filter((_, i) => i !== index) || [])
  }

  const addOption = () => {
    if (optionInput.trim()) {
      setInputForm({
        ...inputForm,
        options: [...(inputForm.options || []), optionInput.trim()],
      })
      setOptionInput('')
    }
  }

  const removeOption = (option: string) => {
    setInputForm({
      ...inputForm,
      options: inputForm.options?.filter((o) => o !== option) || [],
    })
  }

  return (
    <div className="space-y-8">
      {/* Inputs Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Input Fields</h3>
            <p className="text-sm text-gray-600">
              Define what inputs your skill needs from users
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setShowInputForm(!showInputForm)}
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Input
          </Button>
        </div>

        {/* Add Input Form */}
        {showInputForm && (
          <Card className="border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-base">New Input Field</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Field Name *</Label>
                  <Input
                    placeholder="e.g., code_snippet"
                    value={inputForm.name}
                    onChange={(e) => setInputForm({ ...inputForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Display Label *</Label>
                  <Input
                    placeholder="e.g., Code Snippet"
                    value={inputForm.label}
                    onChange={(e) => setInputForm({ ...inputForm, label: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Input Type *</Label>
                <Select
                  value={inputForm.type}
                  onChange={(e) => setInputForm({ ...inputForm, type: e.target.value as any })}
                >
                  <option value="text">Text</option>
                  <option value="textarea">Textarea</option>
                  <option value="select">Select (Dropdown)</option>
                  <option value="multiselect">Multi-select</option>
                  <option value="slider">Slider</option>
                  <option value="toggle">Toggle (Boolean)</option>
                  <option value="file">File Upload</option>
                  <option value="code">Code Editor</option>
                  <option value="markdown">Markdown Editor</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Help text for this input..."
                  value={inputForm.description}
                  onChange={(e) => setInputForm({ ...inputForm, description: e.target.value })}
                  rows={2}
                />
              </div>

              {(inputForm.type === 'select' || inputForm.type === 'multiselect') && (
                <div className="space-y-2">
                  <Label>Options</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add an option..."
                      value={optionInput}
                      onChange={(e) => setOptionInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addOption())}
                    />
                    <Button type="button" onClick={addOption} size="sm">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {inputForm.options?.map((option) => (
                      <span
                        key={option}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                      >
                        {option}
                        <button onClick={() => removeOption(option)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label>Default Value</Label>
                <Input
                  placeholder="Optional default value..."
                  value={inputForm.default}
                  onChange={(e) => setInputForm({ ...inputForm, default: e.target.value })}
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={inputForm.required}
                  onChange={(e) => setInputForm({ ...inputForm, required: e.target.checked })}
                  className="rounded"
                />
                <span className="text-sm">Required field</span>
              </label>

              <div className="flex gap-2">
                <Button type="button" onClick={addInput} className="flex-1">
                  Add Input Field
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowInputForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Inputs List */}
        <div className="space-y-2">
          {formData.inputs?.map((input, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900">{input.label}</h4>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        {input.type}
                      </span>
                      {input.required && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Field: <code className="bg-gray-100 px-1 rounded">{input.name}</code>
                    </p>
                    {input.description && (
                      <p className="text-sm text-gray-500 mt-1">{input.description}</p>
                    )}
                    {input.options && input.options.length > 0 && (
                      <p className="text-sm text-gray-500 mt-1">
                        Options: {input.options.join(', ')}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeInput(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
          {(!formData.inputs || formData.inputs.length === 0) && !showInputForm && (
            <p className="text-center text-gray-500 py-8">
              No input fields yet. Click "Add Input" to create one.
            </p>
          )}
        </div>
      </div>

      {/* Outputs Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Output Fields</h3>
            <p className="text-sm text-gray-600">
              Define what your skill will produce or return
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setShowOutputForm(!showOutputForm)}
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Output
          </Button>
        </div>

        {/* Add Output Form */}
        {showOutputForm && (
          <Card className="border-2 border-green-200">
            <CardHeader>
              <CardTitle className="text-base">New Output Field</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Output Name *</Label>
                  <Input
                    placeholder="e.g., review_report"
                    value={outputForm.name}
                    onChange={(e) => setOutputForm({ ...outputForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Output Type *</Label>
                  <Select
                    value={outputForm.type}
                    onChange={(e) =>
                      setOutputForm({ ...outputForm, type: e.target.value as any })
                    }
                  >
                    <option value="markdown">Markdown</option>
                    <option value="code">Code</option>
                    <option value="file">File</option>
                    <option value="json">JSON</option>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description *</Label>
                <Textarea
                  placeholder="Describe what this output produces..."
                  value={outputForm.description}
                  onChange={(e) => setOutputForm({ ...outputForm, description: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="flex gap-2">
                <Button type="button" onClick={addOutput} className="flex-1">
                  Add Output Field
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowOutputForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Outputs List */}
        <div className="space-y-2">
          {formData.outputs?.map((output, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900">{output.name}</h4>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                        {output.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{output.description}</p>
                  </div>
                  <button
                    onClick={() => removeOutput(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
          {(!formData.outputs || formData.outputs.length === 0) && !showOutputForm && (
            <p className="text-center text-gray-500 py-8">
              No output fields yet. Click "Add Output" to create one.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
