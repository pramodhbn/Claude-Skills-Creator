'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Eye,
  EyeOff,
  Calendar,
  Archive,
  Trash2,
  RotateCcw,
  Loader2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'

interface SkillManagementActionsProps {
  skill: any
}

export default function SkillManagementActions({ skill }: SkillManagementActionsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Publish form state
  const [publishStartDate, setPublishStartDate] = useState('')
  const [publishEndDate, setPublishEndDate] = useState('')
  const [publishForever, setPublishForever] = useState(true)

  // Unpublish form state
  const [unpublishReason, setUnpublishReason] = useState('')

  // Archive form state
  const [archiveReason, setArchiveReason] = useState('')

  // Delete confirmation
  const [deleteConfirm, setDeleteConfirm] = useState('')

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  async function handlePublish(scheduled: boolean = false) {
    setLoading(true)
    try {
      const payload: any = {
        skillId: skill.id,
        action: scheduled ? 'schedule' : 'publish',
      }

      if (scheduled) {
        if (!publishStartDate) {
          showMessage('error', 'Please set a start date for scheduled publishing')
          return
        }
        payload.startDate = publishStartDate
        if (!publishForever && publishEndDate) {
          payload.endDate = publishEndDate
        }
      }

      const response = await fetch('/api/skills/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update skill status')
      }

      showMessage('success', scheduled ? 'Skill scheduled successfully!' : 'Skill published successfully!')
      router.refresh()

      // Reset form
      setPublishStartDate('')
      setPublishEndDate('')
      setPublishForever(true)
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleUnpublish() {
    if (!unpublishReason.trim()) {
      showMessage('error', 'Please provide a reason for unpublishing')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/skills/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: skill.id,
          action: 'unpublish',
          reason: unpublishReason,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to unpublish skill')
      }

      showMessage('success', 'Skill unpublished successfully!')
      router.refresh()
      setUnpublishReason('')
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleArchive() {
    if (!archiveReason.trim()) {
      showMessage('error', 'Please provide a reason for archiving')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/skills/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: skill.id,
          action: 'archive',
          reason: archiveReason,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to archive skill')
      }

      showMessage('success', 'Skill archived successfully!')
      router.refresh()
      setArchiveReason('')
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleUnarchive() {
    setLoading(true)
    try {
      const response = await fetch('/api/skills/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: skill.id,
          action: 'unarchive',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to unarchive skill')
      }

      showMessage('success', 'Skill unarchived successfully!')
      router.refresh()
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (deleteConfirm !== skill.name) {
      showMessage('error', 'Please type the skill name exactly to confirm deletion')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/skills/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: skill.id,
          action: 'delete',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete skill')
      }

      showMessage('success', 'Skill deleted successfully! Redirecting...')
      setTimeout(() => router.push('/skills'), 2000)
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleClearSchedule() {
    setLoading(true)
    try {
      const response = await fetch('/api/skills/clear-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: skill.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to clear schedule')
      }

      showMessage('success', 'Schedule cleared! Skill is now immediately available.')
      router.refresh()
    } catch (error: any) {
      showMessage('error', error.message)
    } finally {
      setLoading(false)
    }
  }

  const isPublished = skill.status === 'published'
  const isScheduled = skill.status === 'scheduled'
  const isArchived = skill.status === 'archived'
  const isDraft = skill.status === 'draft' || !skill.status

  return (
    <div className="space-y-6">
      {/* Message Display */}
      {message && (
        <div
          className={`flex items-center gap-2 p-4 rounded-lg border ${
            message.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-700'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <span className="text-sm font-medium">{message.text}</span>
        </div>
      )}

      {/* Clear Schedule (for published skills with scheduled dates) */}
      {isPublished && (skill.publish_start_date || skill.publish_end_date) && (
        <Card className="border-orange-200 bg-orange-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <Calendar className="w-5 h-5" />
              Scheduled Publishing Active
            </CardTitle>
            <CardDescription>
              This skill has scheduled dates that may limit its visibility
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-white border border-orange-200 rounded-lg">
              <div className="space-y-2 text-sm">
                {skill.publish_start_date && (
                  <div>
                    <span className="font-medium text-orange-900">Start: </span>
                    <span className="text-orange-700">
                      {new Date(skill.publish_start_date).toLocaleString()}
                    </span>
                  </div>
                )}
                {skill.publish_end_date && (
                  <div>
                    <span className="font-medium text-orange-900">End: </span>
                    <span className="text-orange-700">
                      {new Date(skill.publish_end_date).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-3 bg-orange-100 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                <strong>Note:</strong> Your skill will only be visible between these dates.
                To make it immediately and permanently available, clear the schedule below.
              </p>
            </div>

            <Button
              onClick={handleClearSchedule}
              disabled={loading}
              variant="default"
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Clearing...
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Clear Schedule & Make Available Now
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Publish Actions */}
      {(isDraft || skill.status === 'unpublished') && !isArchived && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Publish Skill
            </CardTitle>
            <CardDescription>Make your skill visible to users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Immediate Publish */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Publish Now</h4>
              <p className="text-sm text-gray-600">
                Make your skill immediately available based on visibility settings
              </p>
              <Button onClick={() => handlePublish(false)} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Publish Immediately
                  </>
                )}
              </Button>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold text-gray-900 mb-3">Schedule Publishing</h4>
              <p className="text-sm text-gray-600 mb-4">
                Set when your skill should become available and optionally when it should be taken offline
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date & Time *</Label>
                  <Input
                    id="start-date"
                    type="datetime-local"
                    value={publishStartDate}
                    onChange={(e) => setPublishStartDate(e.target.value)}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="publish-forever"
                    checked={publishForever}
                    onChange={(e) => setPublishForever(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="publish-forever" className="cursor-pointer">
                    Publish forever (no end date)
                  </Label>
                </div>

                {!publishForever && (
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date & Time (Optional)</Label>
                    <Input
                      id="end-date"
                      type="datetime-local"
                      value={publishEndDate}
                      onChange={(e) => setPublishEndDate(e.target.value)}
                      min={publishStartDate || new Date().toISOString().slice(0, 16)}
                    />
                  </div>
                )}

                <Button
                  onClick={() => handlePublish(true)}
                  disabled={loading}
                  variant="outline"
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Publishing
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Unpublish */}
      {(isPublished || isScheduled) && !isArchived && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <EyeOff className="w-5 h-5" />
              Unpublish Skill
            </CardTitle>
            <CardDescription>Take your skill offline temporarily</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Unpublishing will make your skill invisible to users. You can re-publish it later.
            </p>

            <div className="space-y-2">
              <Label htmlFor="unpublish-reason">Reason for Unpublishing *</Label>
              <Textarea
                id="unpublish-reason"
                placeholder="e.g., Needs updates, Found a bug, Temporary maintenance..."
                value={unpublishReason}
                onChange={(e) => setUnpublishReason(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleUnpublish} disabled={loading} variant="destructive" className="w-full">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Unpublishing...
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Unpublish Skill
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Archive/Unarchive */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isArchived ? <RotateCcw className="w-5 h-5" /> : <Archive className="w-5 h-5" />}
            {isArchived ? 'Unarchive Skill' : 'Archive Skill'}
          </CardTitle>
          <CardDescription>
            {isArchived
              ? 'Restore skill from archive'
              : 'Move skill to archive (preserves data but removes from active skills)'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isArchived ? (
            <>
              <p className="text-sm text-gray-600">
                Unarchiving will restore your skill to draft status. You can then publish it again.
              </p>
              <Button onClick={handleUnarchive} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Unarchiving...
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Unarchive Skill
                  </>
                )}
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600">
                Archiving removes the skill from your active skills but preserves all data. Archived skills
                can be unarchived later.
              </p>

              <div className="space-y-2">
                <Label htmlFor="archive-reason">Reason for Archiving *</Label>
                <Textarea
                  id="archive-reason"
                  placeholder="e.g., Outdated, Replaced by newer version, No longer needed..."
                  value={archiveReason}
                  onChange={(e) => setArchiveReason(e.target.value)}
                  rows={3}
                />
              </div>

              <Button onClick={handleArchive} disabled={loading} variant="outline" className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Archiving...
                  </>
                ) : (
                  <>
                    <Archive className="w-4 h-4 mr-2" />
                    Archive Skill
                  </>
                )}
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Delete */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <Trash2 className="w-5 h-5" />
            Delete Skill
          </CardTitle>
          <CardDescription>Permanently delete this skill (cannot be undone)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700 font-medium">⚠️ Warning: This action is permanent!</p>
            <p className="text-sm text-red-600 mt-2">
              Deleting will permanently remove all skill data, including versions, analytics, and download
              history.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="delete-confirm">
              Type <code className="px-2 py-1 bg-gray-100 rounded text-sm">{skill.name}</code> to confirm
              deletion
            </Label>
            <Input
              id="delete-confirm"
              placeholder={`Type "${skill.name}" here`}
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
            />
          </div>

          <Button
            onClick={handleDelete}
            disabled={loading || deleteConfirm !== skill.name}
            variant="destructive"
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4 mr-2" />
                Permanently Delete Skill
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
