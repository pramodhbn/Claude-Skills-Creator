/**
 * Centralized skill visibility logic
 *
 * A skill is publicly visible when ALL conditions are met:
 * 1. status = 'published'
 * 2. visibility = 'public'
 * 3. Not soft-deleted
 * 4. Within scheduled date range (if applicable)
 */

export interface SkillVisibilityCheck {
  id: string
  status: string | null
  visibility: string
  deleted_at: string | null
  publish_start_date: string | null
  publish_end_date: string | null
}

export function isSkillPubliclyVisible(skill: SkillVisibilityCheck): boolean {
  // Must be published status
  if (skill.status !== 'published') {
    return false
  }

  // Must be public visibility
  if (skill.visibility !== 'public') {
    return false
  }

  // Must not be deleted
  if (skill.deleted_at) {
    return false
  }

  // Check scheduled dates
  const now = new Date()

  // If has start date, must be reached
  if (skill.publish_start_date && new Date(skill.publish_start_date) > now) {
    return false
  }

  // If has end date, must not be passed
  if (skill.publish_end_date && new Date(skill.publish_end_date) < now) {
    return false
  }

  return true
}

export function getPublicSkillUrl(slug: string, baseUrl?: string): string {
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '')
  return `${base}/s/${slug}`
}

export function getPublicProfileUrl(username: string, baseUrl?: string): string {
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '')
  return `${base}/u/${username}`
}

export function getVisibilityStatus(skill: SkillVisibilityCheck): {
  isVisible: boolean
  reason: string
} {
  if (skill.deleted_at) {
    return { isVisible: false, reason: 'Skill is deleted' }
  }

  if (skill.status !== 'published') {
    return { isVisible: false, reason: `Skill status is "${skill.status}"` }
  }

  if (skill.visibility !== 'public') {
    return { isVisible: false, reason: `Visibility is "${skill.visibility}"` }
  }

  const now = new Date()

  if (skill.publish_start_date && new Date(skill.publish_start_date) > now) {
    return {
      isVisible: false,
      reason: `Not yet published (starts ${new Date(skill.publish_start_date).toLocaleDateString()})`,
    }
  }

  if (skill.publish_end_date && new Date(skill.publish_end_date) < now) {
    return {
      isVisible: false,
      reason: `No longer published (ended ${new Date(skill.publish_end_date).toLocaleDateString()})`,
    }
  }

  return { isVisible: true, reason: 'Publicly visible' }
}
