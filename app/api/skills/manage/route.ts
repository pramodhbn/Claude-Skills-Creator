import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { skillId, action, startDate, endDate, reason } = body

    if (!skillId || !action) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Fetch skill and verify ownership
    const { data: skill, error: fetchError } = await supabase
      .from('skills')
      .select('*')
      .eq('id', skillId)
      .single()

    if (fetchError || !skill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
    }

    if (skill.author_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Handle different actions
    switch (action) {
      case 'publish': {
        // Immediate publishing
        const { error } = await supabase
          .from('skills')
          .update({
            status: 'published',
            published_at: new Date().toISOString(),
            publish_start_date: null,
            publish_end_date: null,
            unpublished_at: null,
            unpublished_reason: null,
            last_status_change: new Date().toISOString(),
          })
          .eq('id', skillId)

        if (error) throw error

        return NextResponse.json({
          success: true,
          message: 'Skill published successfully',
        })
      }

      case 'schedule': {
        // Scheduled publishing
        if (!startDate) {
          return NextResponse.json({ error: 'Start date is required for scheduling' }, { status: 400 })
        }

        const publishStart = new Date(startDate)
        const now = new Date()

        if (publishStart <= now) {
          // If start date is now or in the past, publish immediately
          const { error } = await supabase
            .from('skills')
            .update({
              status: 'published',
              published_at: new Date().toISOString(),
              publish_start_date: startDate,
              publish_end_date: endDate || null,
              last_status_change: new Date().toISOString(),
            })
            .eq('id', skillId)

          if (error) throw error

          return NextResponse.json({
            success: true,
            message: 'Skill published successfully (start date was in the past)',
          })
        } else {
          // Schedule for future
          const { error } = await supabase
            .from('skills')
            .update({
              status: 'scheduled',
              publish_start_date: startDate,
              publish_end_date: endDate || null,
              last_status_change: new Date().toISOString(),
            })
            .eq('id', skillId)

          if (error) throw error

          return NextResponse.json({
            success: true,
            message: 'Skill scheduled for publishing',
          })
        }
      }

      case 'unpublish': {
        // Unpublish skill
        if (!reason) {
          return NextResponse.json({ error: 'Reason is required for unpublishing' }, { status: 400 })
        }

        const { error } = await supabase
          .from('skills')
          .update({
            status: 'unpublished',
            unpublished_at: new Date().toISOString(),
            unpublished_reason: reason,
            last_status_change: new Date().toISOString(),
          })
          .eq('id', skillId)

        if (error) throw error

        return NextResponse.json({
          success: true,
          message: 'Skill unpublished successfully',
        })
      }

      case 'archive': {
        // Archive skill
        if (!reason) {
          return NextResponse.json({ error: 'Reason is required for archiving' }, { status: 400 })
        }

        const { error } = await supabase
          .from('skills')
          .update({
            status: 'archived',
            archived_at: new Date().toISOString(),
            archived_reason: reason,
            last_status_change: new Date().toISOString(),
          })
          .eq('id', skillId)

        if (error) throw error

        return NextResponse.json({
          success: true,
          message: 'Skill archived successfully',
        })
      }

      case 'unarchive': {
        // Unarchive skill (back to draft)
        const { error } = await supabase
          .from('skills')
          .update({
            status: 'draft',
            archived_at: null,
            archived_reason: null,
            last_status_change: new Date().toISOString(),
          })
          .eq('id', skillId)

        if (error) throw error

        return NextResponse.json({
          success: true,
          message: 'Skill unarchived successfully',
        })
      }

      case 'delete': {
        // Soft delete (set deleted_at timestamp)
        const { error } = await supabase
          .from('skills')
          .update({
            deleted_at: new Date().toISOString(),
            last_status_change: new Date().toISOString(),
          })
          .eq('id', skillId)

        if (error) throw error

        return NextResponse.json({
          success: true,
          message: 'Skill deleted successfully',
        })
      }

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error: any) {
    console.error('Skill management error:', error)
    return NextResponse.json({ error: error.message || 'Failed to manage skill' }, { status: 500 })
  }
}
