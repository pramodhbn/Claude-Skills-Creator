import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import ReadmeRenderer from '@/components/skill-detail/ReadmeRenderer'
import {
  Download,
  Star,
  Eye,
  Package,
  User,
  Calendar,
  CheckCircle,
  XCircle,
  Tag,
  Target,
  Lightbulb,
  Settings,
  FileText
} from 'lucide-react'

// Enable ISR - revalidate every 60 seconds for public skill pages
export const revalidate = 60

interface SkillDetailPageProps {
  params: {
    slug: string
  }
}

export default async function SkillDetailPage({ params }: SkillDetailPageProps) {
  const supabase = await createClient()

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch skill with author information (without visibility filter first)
  const { data: skill, error } = await supabase
    .from('skills')
    .select(`
      *,
      profiles:author_id (
        username,
        full_name,
        avatar_url,
        portfolio_slug
      )
    `)
    .eq('slug', params.slug)
    .eq('status', 'published')
    .is('deleted_at', null)
    .single()

  // If skill doesn't exist, show 404
  if (error || !skill) {
    notFound()
  }

  // Check if user is the author
  const isAuthor = user && skill.author_id === user.id

  // Check if skill is public
  const isPublic = skill.visibility === 'public'

  // If skill is private and user is not the author, show private message
  if (!isPublic && !isAuthor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Private Skill</h2>
            <p className="text-gray-600 mb-6">
              This is a private Claude Skill repository. Only the author can view this skill.
            </p>
            <Link href="/explore">
              <Button className="bg-gray-900 hover:bg-gray-800">
                Browse Public Skills
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Check if skill is within scheduled date range
  const now = new Date()
  if (skill.publish_start_date && new Date(skill.publish_start_date) > now) {
    notFound()
  }
  if (skill.publish_end_date && new Date(skill.publish_end_date) < now) {
    notFound()
  }

  // Increment view count
  await supabase
    .from('skills')
    .update({ view_count: (skill.view_count || 0) + 1 })
    .eq('id', skill.id)

  const author = Array.isArray(skill.profiles) ? skill.profiles[0] : skill.profiles
  const authorName = author?.full_name || author?.username || 'Unknown Author'
  const authorUsername = author?.username || 'unknown'

  // Get difficulty badge color
  const difficultyColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-blue-100 text-blue-700',
    advanced: 'bg-orange-100 text-orange-700',
    expert: 'bg-red-100 text-red-700',
  }
  const difficultyColor = difficultyColors[skill.difficulty || 'beginner']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Private Skill Notice (for authors viewing their own private skills) */}
      {isAuthor && !isPublic && (
        <div className="bg-purple-50 border-b border-purple-200">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-purple-800">
              <Package className="w-4 h-4" />
              <span className="font-medium">Private Skill</span>
              <span>·</span>
              <span>Only you can view this skill. Change visibility to "Public" in settings to share it.</span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
            <Link href="/explore" className="hover:text-blue-600">
              Explore
            </Link>
            <span>/</span>
            <span className="text-gray-900">{skill.name}</span>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2">
              {/* Banner Image */}
              {skill.banner_image && (
                <div className="mb-6 rounded-lg overflow-hidden">
                  <img
                    src={skill.banner_image}
                    alt={skill.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    {skill.name}
                  </h1>
                  <p className="text-xl text-gray-600 mb-4">
                    {skill.summary}
                  </p>

                  {/* Author & Stats */}
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <Link
                      href={`/u/${authorUsername}`}
                      className="flex items-center gap-2 hover:text-blue-600"
                    >
                      <User className="w-4 h-4" />
                      {authorName}
                    </Link>
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      {skill.download_count} downloads
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      {skill.view_count || 0} views
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {skill.rating || 0} ({skill.reviews || 0} reviews)
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColor}`}>
                      {skill.difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                      {skill.category}
                    </span>
                    {skill.tags?.slice(0, 5).map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Download Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle>Get This Skill</CardTitle>
                  <CardDescription>
                    {skill.pricing_type === 'free' ? 'Free to download' : `$${skill.price}`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href={`/s/${skill.slug}/download`} className="block">
                    <Button className="w-full" size="lg">
                      <Download className="w-4 h-4 mr-2" />
                      Download Skill
                    </Button>
                  </Link>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Version</span>
                      <span className="font-medium">{skill.version}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Updated</span>
                      <span className="font-medium">
                        {new Date(skill.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Published</span>
                      <span className="font-medium">
                        {skill.published_at
                          ? new Date(skill.published_at).toLocaleDateString()
                          : 'Draft'}
                      </span>
                    </div>
                  </div>

                  {/* Compatibility */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-sm mb-3">Compatibility</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        {skill.compatibility?.claudeDesktop ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Claude Desktop</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {skill.compatibility?.claudeCode ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Claude Code</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {skill.compatibility?.claudeWeb ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Claude Web</span>
                      </div>
                    </div>
                  </div>

                  {/* Download Claude Skill */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-sm mb-3">Download Claude Skill</h4>
                    <div className="space-y-2">
                      <a
                        href={`/api/skills/${skill.id}/download`}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm font-medium"
                        download
                      >
                        <Download className="w-4 h-4" />
                        Download ZIP
                      </a>
                      <a
                        href={`/api/skills/${skill.id}/skill-md`}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition text-sm font-medium"
                        download
                      >
                        <FileText className="w-4 h-4" />
                        View SKILL.md
                      </a>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Download as official Claude Skills format
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Skill</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {skill.description}
                </p>
              </CardContent>
            </Card>

            {/* Benefits */}
            {skill.benefits && skill.benefits.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {skill.benefits.map((benefit: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            {skill.features && skill.features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-blue-600" />
                    Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {skill.features.map((feature: any, index: number) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* README */}
            {skill.readme && (
              <Card>
                <CardHeader>
                  <CardTitle>Documentation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ReadmeRenderer content={skill.readme} />
                </CardContent>
              </Card>
            )}

            {/* Inputs & Outputs */}
            {(skill.inputs?.length > 0 || skill.outputs?.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {skill.inputs && skill.inputs.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Inputs</h4>
                      <div className="space-y-3">
                        {skill.inputs.map((input: any, index: number) => (
                          <div key={index} className="border-l-2 border-blue-200 pl-4">
                            <div className="flex items-center gap-2">
                              <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                                {input.name}
                              </code>
                              <span className="text-xs text-gray-500">({input.type})</span>
                              {input.required && (
                                <span className="text-xs text-red-600">required</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{input.description || input.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {skill.outputs && skill.outputs.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Outputs</h4>
                      <div className="space-y-3">
                        {skill.outputs.map((output: any, index: number) => (
                          <div key={index} className="border-l-2 border-green-200 pl-4">
                            <div className="flex items-center gap-2">
                              <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                                {output.name}
                              </code>
                              <span className="text-xs text-gray-500">({output.type})</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{output.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Metadata */}
          <div className="lg:col-span-1 space-y-6">
            {/* Target Audience */}
            {skill.target_audience && skill.target_audience.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Target className="w-4 h-4" />
                    Target Audience
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skill.target_audience.map((audience: string) => (
                      <span
                        key={audience}
                        className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full"
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* All Tags */}
            {skill.tags && skill.tags.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Tag className="w-4 h-4" />
                    Tags
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Dependencies */}
            {(skill.dependencies?.skills?.length > 0 || skill.dependencies?.mcpServers?.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Package className="w-4 h-4" />
                    Dependencies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skill.dependencies?.skills?.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold mb-2">Required Skills</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {skill.dependencies.skills.map((dep: string) => (
                          <li key={dep}>• {dep}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {skill.dependencies?.mcpServers?.length > 0 && (
                    <div>
                      <h5 className="text-sm font-semibold mb-2">MCP Servers</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {skill.dependencies.mcpServers.map((dep: string) => (
                          <li key={dep}>• {dep}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Author Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">About the Author</CardTitle>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/u/${authorUsername}`}
                  className="flex items-center gap-3 hover:bg-gray-50 p-3 rounded-lg transition"
                >
                  {author?.avatar_url ? (
                    <img
                      src={author.avatar_url}
                      alt={authorName}
                      className="w-12 h-12 rounded-full"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900">{authorName}</p>
                    <p className="text-sm text-gray-600">@{authorUsername}</p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: SkillDetailPageProps) {
  const supabase = await createClient()

  const { data: skill } = await supabase
    .from('skills')
    .select('name, summary')
    .eq('slug', params.slug)
    .single()

  if (!skill) {
    return {
      title: 'Skill Not Found',
    }
  }

  return {
    title: `${skill.name} - SkillEnt`,
    description: skill.summary,
  }
}
