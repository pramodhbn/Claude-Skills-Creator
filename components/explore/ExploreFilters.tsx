'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'

export function ExploreFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Read initial values from URL
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || '')

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()

    if (search) params.set('search', search)
    if (category) params.set('category', category)
    if (difficulty) params.set('difficulty', difficulty)

    const queryString = params.toString()
    const newUrl = queryString ? `/explore?${queryString}` : '/explore'

    router.push(newUrl, { scroll: false })
  }, [search, category, difficulty, router])

  return (
    <div className="flex gap-4 items-center">
      <Input
        type="text"
        placeholder="Search skills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-4 py-2 border rounded-lg bg-white"
      >
        <option value="">All Categories</option>
        <option value="pair-programming">Pair Programming</option>
        <option value="documentation">Documentation</option>
        <option value="testing">Testing</option>
        <option value="code-review">Code Review</option>
        <option value="debugging">Debugging</option>
        <option value="custom">Custom</option>
      </select>
      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        className="px-4 py-2 border rounded-lg bg-white"
      >
        <option value="">All Difficulties</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
    </div>
  )
}
