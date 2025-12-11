import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Download, Star, Eye } from 'lucide-react'
import { ExploreFilters } from '@/components/explore/ExploreFilters'

// Enable ISR - revalidate every 30 seconds for faster updates
export const revalidate = 30

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string; difficulty?: string }
}) {
  const supabase = await createClient()

  // Build query with filters - only select fields needed for the card view
  let query = supabase
    .from('skills')
    .select(`
      id,
      name,
      slug,
      summary,
      category,
      difficulty,
      download_count,
      view_count,
      rating,
      reviews,
      pricing_type,
      price,
      profiles:author_id (
        username,
        full_name
      )
    `)
    .eq('status', 'published')
    .eq('visibility', 'public')
    .is('deleted_at', null)

  // Apply search filter
  if (searchParams.search) {
    query = query.or(
      `name.ilike.%${searchParams.search}%,description.ilike.%${searchParams.search}%,summary.ilike.%${searchParams.search}%`
    )
  }

  // Apply category filter
  if (searchParams.category) {
    query = query.eq('category', searchParams.category)
  }

  // Apply difficulty filter
  if (searchParams.difficulty) {
    query = query.eq('difficulty', searchParams.difficulty)
  }

  const { data: skills, error } = await query
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) {
    console.error('Error fetching skills:', error)
  }

  const publicSkills = skills || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Explore Skills</h1>
        <p className="text-gray-600 mt-2">
          Discover and download Claude Skills created by the community
        </p>
      </div>

      {/* Filter/Search Bar */}
      <ExploreFilters />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900 mb-1">
            {publicSkills.length}
          </p>
          <p className="text-sm text-gray-600">Public Skills</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900 mb-1">
            {publicSkills.filter((s) => s.difficulty === 'beginner').length}
          </p>
          <p className="text-sm text-gray-600">Beginner Friendly</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900 mb-1">
            {new Set(publicSkills.map((s) => s.author_id)).size}
          </p>
          <p className="text-sm text-gray-600">Contributors</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900 mb-1">
            {publicSkills.reduce((sum, s) => sum + (s.download_count || 0), 0)}
          </p>
          <p className="text-sm text-gray-600">Total Downloads</p>
        </div>
      </div>

      {/* Skills Grid */}
      {publicSkills.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-600 mb-4">No public skills available yet.</p>
          <Link href="/skills/new">
            <Button className="bg-gray-900 hover:bg-gray-800">
              Create the First Skill
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicSkills.map((skill) => (
            <Card
              key={skill.id}
              className="group bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-1">
                      {skill.name}
                    </CardTitle>
                    <CardDescription className="text-sm mt-1">
                      by {skill.profiles?.full_name || skill.profiles?.username || 'Unknown'}
                    </CardDescription>
                  </div>
                  {skill.difficulty && (
                    <Badge
                      variant="outline"
                      className="text-xs font-medium"
                    >
                      {skill.difficulty}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                  {skill.summary || skill.description}
                </p>

                {/* Tags */}
                {skill.tags && skill.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.slice(0, 3).map((tag: string) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                    {skill.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{skill.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    <span>{skill.download_count || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>{skill.rating || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{skill.view_count || 0}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Link href={`/s/${skill.slug}`} className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full"
                    >
                      View
                    </Button>
                  </Link>
                  <Link href={`/s/${skill.slug}/download`} className="flex-1">
                    <Button className="w-full bg-gray-900 hover:bg-gray-800">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
