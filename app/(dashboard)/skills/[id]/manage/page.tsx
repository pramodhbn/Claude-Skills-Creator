import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  EyeOff,
  Archive,
  Trash2,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Copy,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import SkillManagementActions from '@/components/skill-management/SkillManagementActions'

interface ManageSkillPageProps {
  params: {
    id: string
  }
}

export default async function ManageSkillPage({ params }: ManageSkillPageProps) {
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

  // Fetch status history
  const { data: statusHistory } = await supabase
    .from('skill_status_history')
    .select('*')
    .eq('skill_id', params.id)
    .order('created_at', { ascending: false })
    .limit(10)

  const history = statusHistory || []

  // Get status badge details
  function getStatusBadge(status: string) {
    const badges = {
      draft: { variant: 'secondary' as const, icon: EyeOff, label: 'Draft', color: 'text-gray-600' },
      published: { variant: 'default' as const, icon: Eye, label: 'Published', color: 'text-green-600' },
      scheduled: { variant: 'outline' as const, icon: Clock, label: 'Scheduled', color: 'text-blue-600' },
      unpublished: { variant: 'destructive' as const, icon: EyeOff, label: 'Unpublished', color: 'text-orange-600' },
      archived: { variant: 'secondary' as const, icon: Archive, label: 'Archived', color: 'text-gray-500' },
    }
    return badges[status as keyof typeof badges] || badges.draft
  }

  const statusBadge = getStatusBadge(skill.status || 'draft')
  const StatusIcon = statusBadge.icon

  function formatDate(dateString: string | null) {
    if (!dateString) return 'Not set'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Check if skill is currently visible to public
  const isPubliclyVisible = skill.status === 'published' && skill.visibility === 'public' && !skill.deleted_at

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/skills/${params.id}`}>
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            Back to Edit
          </button>
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manage Skill</h1>
        <p className="text-gray-600 mt-2">
          Control publishing, scheduling, and lifecycle of{' '}
          <span className="font-semibold">{skill.name}</span>
        </p>
      </div>

      {/* Current Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Current Status</CardTitle>
          <CardDescription>Current state and visibility of your skill</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Status */}
            <div>
              <p className="text-sm text-gray-600 mb-2">Status</p>
              <div className="flex items-center gap-2">
                <StatusIcon className={`w-5 h-5 ${statusBadge.color}`} />
                <Badge variant={statusBadge.variant} className="text-sm">
                  {statusBadge.label}
                </Badge>
              </div>
            </div>

            {/* Visibility */}
            <div>
              <p className="text-sm text-gray-600 mb-2">Visibility</p>
              <div className="flex items-center gap-2">
                {isPubliclyVisible ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-600">Publicly Visible</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-orange-600">Not Public</span>
                  </>
                )}
              </div>
            </div>

            {/* Last Changed */}
            <div>
              <p className="text-sm text-gray-600 mb-2">Last Status Change</p>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-medium">{formatDate(skill.last_status_change)}</span>
              </div>
            </div>
          </div>

          {/* Schedule Info */}
          {(skill.publish_start_date || skill.publish_end_date) && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Publishing Schedule
              </h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700">Start Date:</span>{' '}
                  <span className="font-medium">{formatDate(skill.publish_start_date)}</span>
                </div>
                <div>
                  <span className="text-blue-700">End Date:</span>{' '}
                  <span className="font-medium">
                    {skill.publish_end_date ? formatDate(skill.publish_end_date) : 'Forever'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Unpublished Info */}
          {skill.unpublished_at && (
            <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">Unpublished</h4>
              <p className="text-sm text-orange-700">
                <strong>When:</strong> {formatDate(skill.unpublished_at)}
              </p>
              {skill.unpublished_reason && (
                <p className="text-sm text-orange-700 mt-1">
                  <strong>Reason:</strong> {skill.unpublished_reason}
                </p>
              )}
            </div>
          )}

          {/* Archived Info */}
          {skill.archived_at && (
            <div className="mt-6 p-4 bg-gray-100 border border-gray-300 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Archived</h4>
              <p className="text-sm text-gray-700">
                <strong>When:</strong> {formatDate(skill.archived_at)}
              </p>
              {skill.archived_reason && (
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Reason:</strong> {skill.archived_reason}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Public URLs */}
      <Card className={isPubliclyVisible ? 'border-green-200 bg-green-50/50' : ''}>
        <CardHeader>
          <CardTitle>Public Access</CardTitle>
          <CardDescription>
            {isPubliclyVisible
              ? 'Your skill is live and accessible to everyone'
              : 'Your skill is not currently visible to the public'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isPubliclyVisible ? (
            <>
              <div className="p-4 bg-white rounded-lg border">
                <p className="text-sm text-gray-600 mb-2">Skill URL</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-gray-100 px-3 py-2 rounded">
                    {typeof window !== 'undefined' ? window.location.origin : ''}/s/{skill.slug}
                  </code>
                  <Link href={`/s/${skill.slug}`} target="_blank">
                    <Button size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live
                    </Button>
                  </Link>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                ✅ Anyone can view your skill at this URL. Share it on social media, in documentation, or with colleagues.
              </p>
            </>
          ) : (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-700">
                <strong>Not publicly visible because:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-orange-600 mt-2 space-y-1">
                {skill.status !== 'published' && <li>Status is "{skill.status}" (must be "published")</li>}
                {skill.visibility !== 'public' && (
                  <li>Visibility is "{skill.visibility}" (must be "public")</li>
                )}
                {skill.deleted_at && <li>Skill is deleted</li>}
              </ul>
              <p className="text-sm text-orange-700 mt-3">
                To make your skill public, ensure it is published with "public" visibility.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Management Actions */}
      <SkillManagementActions skill={skill} />

      {/* Status History */}
      <Card>
        <CardHeader>
          <CardTitle>Status History</CardTitle>
          <CardDescription>Timeline of all status changes for this skill</CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No status changes yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex gap-4 p-4 rounded-lg border ${
                    index === 0 ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex-shrink-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index === 0 ? 'bg-blue-600' : 'bg-gray-400'
                      }`}
                    >
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {item.from_status && (
                        <>
                          <Badge variant="outline" className="text-xs">
                            {item.from_status}
                          </Badge>
                          <span className="text-gray-400">→</span>
                        </>
                      )}
                      <Badge
                        variant={item.to_status === 'published' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {item.to_status}
                      </Badge>
                      {index === 0 && <Badge variant="outline" className="text-xs">Current</Badge>}
                    </div>
                    <p className="text-sm text-gray-600">{formatDate(item.created_at)}</p>
                    {(item.scheduled_start || item.scheduled_end) && (
                      <p className="text-xs text-gray-500 mt-1">
                        Schedule: {formatDate(item.scheduled_start)} -{' '}
                        {item.scheduled_end ? formatDate(item.scheduled_end) : 'Forever'}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card>
        <CardHeader>
          <CardTitle>Status Guide</CardTitle>
          <CardDescription>Understanding skill statuses</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <strong className="text-gray-900">Draft:</strong> Skill is being worked on and not visible to
            anyone else
          </div>
          <div>
            <strong className="text-gray-900">Published:</strong> Skill is live and visible according to
            visibility settings
          </div>
          <div>
            <strong className="text-gray-900">Scheduled:</strong> Skill will automatically publish at the
            scheduled start date
          </div>
          <div>
            <strong className="text-gray-900">Unpublished:</strong> Skill was published but has been taken
            offline
          </div>
          <div>
            <strong className="text-gray-900">Archived:</strong> Skill is no longer active but preserved for
            reference
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
