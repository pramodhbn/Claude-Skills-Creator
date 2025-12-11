import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { deleteResource } from '@/lib/skills/resources'

// DELETE: Remove resource
export async function DELETE(
  request: Request,
  { params }: { params: { id: string; resourceId: string } }
) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify skill ownership
    const { data: skill } = await supabase
      .from('skills')
      .select('author_id')
      .eq('id', params.id)
      .single()

    if (!skill || skill.author_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Verify resource belongs to skill
    const { data: resource } = await supabase
      .from('skill_resources')
      .select('skill_id')
      .eq('id', params.resourceId)
      .single()

    if (!resource || resource.skill_id !== params.id) {
      return NextResponse.json({ error: 'Resource not found' }, { status: 404 })
    }

    // Delete resource (both storage and DB)
    await deleteResource(params.resourceId)

    return NextResponse.json({ success: true, message: 'Resource deleted successfully' })
  } catch (error: any) {
    console.error('Delete resource error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to delete resource' },
      { status: 500 }
    )
  }
}
