import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { skillId } = await request.json()

    if (!skillId) {
      return NextResponse.json({ error: 'Skill ID required' }, { status: 400 })
    }

    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify ownership
    const { data: skill } = await supabase
      .from('skills')
      .select('author_id')
      .eq('id', skillId)
      .single()

    if (!skill || skill.author_id !== user.id) {
      return NextResponse.json({ error: 'Skill not found or unauthorized' }, { status: 403 })
    }

    // Clear scheduled dates to make immediately available
    const { error: updateError } = await supabase
      .from('skills')
      .update({
        publish_start_date: null,
        publish_end_date: null,
        last_status_change: new Date().toISOString(),
      })
      .eq('id', skillId)

    if (updateError) {
      console.error('Update error:', updateError)
      return NextResponse.json({ error: 'Failed to clear schedule' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Schedule cleared - skill is now immediately available',
    })
  } catch (error: any) {
    console.error('Error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
