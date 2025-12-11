import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Download, Star, Eye, Package, TrendingUp, Globe, Mail, MapPin } from 'lucide-react'
import type { Metadata } from 'next'

interface ProfilePageProps {
  params: {
    username: string
  }
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, username, bio')
    .eq('username', params.username)
    .single()

  if (!profile) {
    return {
      title: 'User Not Found',
    }
  }

  return {
    title: `${profile.full_name || profile.username} - SkillEnt Portfolio`,
    description: profile.bio || `View Claude Skills created by ${profile.full_name || profile.username}`,
    openGraph: {
      title: `${profile.full_name || profile.username} - SkillEnt Portfolio`,
      description: profile.bio || `View Claude Skills created by ${profile.full_name || profile.username}`,
      type: 'profile',
    },
  }
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const supabase = await createClient()

  // Fetch user profile
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', params.username)
    .single()

  if (profileError || !profile) {
    notFound()
  }

  // Fetch user's public skills
  const { data: skills, error: skillsError } = await supabase
    .from('skills')
    .select('*')
    .eq('author_id', profile.id)
    .eq('status', 'published')
    .eq('visibility', 'public')
    .is('deleted_at', null)
    .order('created_at', { ascending: false })

  const publicSkills = skills || []

  // Calculate statistics
  const totalSkills = publicSkills.length
  const totalDownloads = publicSkills.reduce((sum, s) => sum + (s.download_count || 0), 0)
  const totalViews = publicSkills.reduce((sum, s) => sum + (s.view_count || 0), 0)
  const avgRating = totalSkills > 0
    ? (publicSkills.reduce((sum, s) => sum + (s.rating || 0), 0) / totalSkills).toFixed(1)
    : '0.0'

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold backdrop-blur-sm border-4 border-white/30">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.full_name || profile.username}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span>{(profile.full_name || profile.username).charAt(0).toUpperCase()}</span>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{profile.full_name || profile.username}</h1>
            <p className="text-xl text-white/90 mb-4">@{profile.username}</p>

            {profile.bio && (
              <p className="text-lg text-white/90 mb-4 max-w-3xl">{profile.bio}</p>
            )}

            <div className="flex flex-wrap gap-4 text-sm">
              {profile.role && (
                <div className="flex items-center gap-2">
                  <Badge className="bg-white/20 text-white border-white/30">
                    {profile.role}
                  </Badge>
                </div>
              )}
              {profile.program && (
                <div className="flex items-center gap-2">
                  <Badge className="bg-white/20 text-white border-white/30">
                    {profile.program}
                  </Badge>
                </div>
              )}
              {profile.cohort_batch && (
                <div className="flex items-center gap-2">
                  <Badge className="bg-white/20 text-white border-white/30">
                    Cohort {profile.cohort_batch}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-3xl font-bold">{totalSkills}</div>
                <p className="text-sm text-gray-600">Public Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Download className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-3xl font-bold">{totalDownloads}</div>
                <p className="text-sm text-gray-600">Total Downloads</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Eye className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-3xl font-bold">{totalViews}</div>
                <p className="text-sm text-gray-600">Total Views</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-3xl font-bold">{avgRating}</div>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Section */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Published Skills</h2>
          <p className="text-gray-600 mt-1">
            {totalSkills > 0
              ? `${profile.full_name || profile.username} has published ${totalSkills} skill${totalSkills !== 1 ? 's' : ''}`
              : 'No published skills yet'}
          </p>
        </div>

        {publicSkills.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                {profile.full_name || profile.username} hasn&apos;t published any skills yet.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicSkills.map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition">
                {skill.banner_image && (
                  <div className="w-full h-48 overflow-hidden rounded-t-lg">
                    <img
                      src={skill.banner_image}
                      alt={skill.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {skill.category || 'Custom'}
                      </CardDescription>
                    </div>
                    {skill.difficulty && (
                      <Badge
                        variant={
                          skill.difficulty === 'beginner'
                            ? 'default'
                            : skill.difficulty === 'intermediate'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {skill.difficulty}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {skill.summary || skill.description}
                  </p>

                  {/* Tags */}
                  {skill.tags && skill.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {skill.tags.slice(0, 3).map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-xs">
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
                      {skill.download_count || 0}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {skill.rating || 0}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {skill.view_count || 0}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href={`/s/${skill.slug}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <Link href={`/s/${skill.slug}/download`} className="flex-1">
                      <Button className="w-full">
                        <Download className="w-4 h-4 mr-2" />
                        Get
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
