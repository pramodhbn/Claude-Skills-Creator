import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, Clock, User, Download, FileText, ChevronRight } from 'lucide-react'

interface VersionsPageProps {
  params: {
    id: string
  }
}

export default async function VersionsPage({ params }: VersionsPageProps) {
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch skill
  const { data: skill, error: skillError } = await supabase
    .from('skills')
    .select('*')
    .eq('id', params.id)
    .single()

  if (skillError || !skill) {
    notFound()
  }

  // Verify ownership
  if (skill.author_id !== user.id) {
    redirect('/skills')
  }

  // Fetch all versions
  const { data: versions, error: versionsError } = await supabase
    .from('skill_versions')
    .select('*')
    .eq('skill_id', params.id)
    .order('created_at', { ascending: false })

  const allVersions = versions || []

  // Add current version to the list
  const currentVersion = {
    id: 'current',
    skill_id: skill.id,
    version: skill.version,
    changes: 'Current version',
    skill_data: skill,
    created_at: skill.updated_at || skill.created_at,
  }

  const versionsList = [currentVersion, ...allVersions]

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function getVersionChanges(version: any) {
    if (version.id === 'current') {
      return 'This is the current active version of the skill'
    }

    const data = version.skill_data
    const changes: string[] = []

    if (data.name) changes.push(`Name: ${data.name}`)
    if (data.category) changes.push(`Category: ${data.category}`)
    if (data.difficulty) changes.push(`Difficulty: ${data.difficulty}`)
    if (data.inputs && data.inputs.length > 0) {
      changes.push(`${data.inputs.length} input field(s)`)
    }
    if (data.outputs && data.outputs.length > 0) {
      changes.push(`${data.outputs.length} output field(s)`)
    }

    return changes.length > 0 ? changes.join(' • ') : version.changes || 'No changes recorded'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/skills/${params.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Skill
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Version History</h1>
        <p className="text-gray-600 mt-2">
          View all versions of <span className="font-semibold">{skill.name}</span>
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{versionsList.length}</div>
                <p className="text-sm text-gray-600">Total Versions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">v{skill.version}</div>
                <p className="text-sm text-gray-600">Current Version</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{formatDate(skill.created_at).split(',')[0]}</div>
                <p className="text-sm text-gray-600">First Created</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Version Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Version Timeline</CardTitle>
          <CardDescription>
            Complete history of all changes made to this skill
          </CardDescription>
        </CardHeader>
        <CardContent>
          {versionsList.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No version history available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {versionsList.map((version, index) => (
                <div
                  key={version.id}
                  className={`flex gap-4 p-4 rounded-lg border ${
                    version.id === 'current'
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  {/* Timeline indicator */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        version.id === 'current'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-400 text-white'
                      }`}
                    >
                      <FileText className="w-5 h-5" />
                    </div>
                    {index < versionsList.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gray-300 mt-2" style={{ minHeight: '40px' }}></div>
                    )}
                  </div>

                  {/* Version details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Version {version.version}
                          </h3>
                          {version.id === 'current' && (
                            <Badge variant="default">Current</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {formatDate(version.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="text-sm text-gray-700 mb-3">
                      {getVersionChanges(version)}
                    </div>

                    {/* Version metadata */}
                    <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                      {version.skill_data?.name && (
                        <div className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          <span>{version.skill_data.name}</span>
                        </div>
                      )}
                      {version.skill_data?.category && (
                        <div className="flex items-center gap-1">
                          <Badge variant="outline" className="text-xs">
                            {version.skill_data.category}
                          </Badge>
                        </div>
                      )}
                      {version.skill_data?.difficulty && (
                        <div className="flex items-center gap-1">
                          <Badge variant="outline" className="text-xs">
                            {version.skill_data.difficulty}
                          </Badge>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    {version.id !== 'current' && (
                      <div className="mt-3 flex gap-2">
                        <Button variant="outline" size="sm" disabled>
                          <Download className="w-3 h-3 mr-1" />
                          Download (Coming Soon)
                        </Button>
                        <Button variant="outline" size="sm" disabled>
                          <ChevronRight className="w-3 h-3 mr-1" />
                          Compare (Coming Soon)
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>About Version History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-600">
          <p>
            • Versions are automatically created whenever you save changes to your skill
          </p>
          <p>
            • Each version captures the complete state of your skill at that point in time
          </p>
          <p>
            • Version comparison and rollback features are coming soon
          </p>
          <p>
            • Version history helps you track changes and revert if needed
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
