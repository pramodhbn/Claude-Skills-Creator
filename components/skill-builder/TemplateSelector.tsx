'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { allTemplates as skillTemplates, type SkillTemplate } from '@/lib/skill-templates'
import { X, Sparkles } from 'lucide-react'

interface TemplateSelectorProps {
  onSelect: (template: SkillTemplate | null) => void
  onClose: () => void
}

export default function TemplateSelector({ onSelect, onClose }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'pair-programming', label: 'Pair Programming' },
    { value: 'documentation', label: 'Documentation' },
    { value: 'agile', label: 'Agile' },
    { value: 'learning', label: 'Learning' },
  ]

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
  ]

  const filteredTemplates = skillTemplates.filter((template) => {
    const categoryMatch =
      selectedCategory === 'all' || template.category === selectedCategory
    const difficultyMatch =
      selectedDifficulty === 'all' || template.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700'
      case 'intermediate':
        return 'bg-blue-100 text-blue-700'
      case 'advanced':
        return 'bg-purple-100 text-purple-700'
      case 'expert':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              Choose a Template
            </h2>
            <p className="text-gray-600 mt-1">
              Start with a pre-built template or create from scratch
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-6 border-b bg-gray-50">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {difficulties.map((diff) => (
                  <option key={diff.value} value={diff.value}>
                    {diff.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {/* Start from Scratch Card */}
            <Card className="border-2 border-dashed border-gray-300 hover:border-blue-500 cursor-pointer transition">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    ✨
                  </div>
                  <div>
                    <CardTitle className="text-lg">Start from Scratch</CardTitle>
                    <CardDescription className="text-xs">
                      Create a custom skill
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Build your skill from the ground up with complete control over every aspect.
                </p>
                <Button
                  onClick={() => onSelect(null)}
                  variant="outline"
                  className="w-full"
                >
                  Start Building
                </Button>
              </CardContent>
            </Card>

            {/* Template Cards */}
            {filteredTemplates.map((template) => (
              <Card
                key={template.id}
                className="hover:shadow-lg transition cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                      {template.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <div className="flex gap-2 mt-1">
                        <span
                          className={`text-xs px-2 py-0.5 rounded ${getDifficultyColor(
                            template.difficulty
                          )}`}
                        >
                          {template.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">
                    {template.description}
                  </p>

                  {/* Preview */}
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-gray-700">
                      Includes:
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        {template.data.inputs?.length || 0} pre-configured inputs
                      </div>
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        {template.data.features?.length || 0} key features
                      </div>
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        Complete prompt & documentation
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => onSelect(template)}
                    className="w-full"
                  >
                    Use This Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No templates found matching your filters.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedDifficulty('all')
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Templates help you get started quickly with best practices built-in
            </p>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
