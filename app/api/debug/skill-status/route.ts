import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')

  if (!slug) {
    return NextResponse.json({ error: 'Slug parameter required' }, { status: 400 })
  }

  const supabase = await createClient()

  // Get skill without any filters to see actual state
  const { data: skill, error } = await supabase
    .from('skills')
    .select('id, name, slug, status, visibility, deleted_at, published_at, publish_start_date, publish_end_date')
    .eq('slug', slug)
    .single()

  if (error || !skill) {
    return NextResponse.json({ error: 'Skill not found', details: error }, { status: 404 })
  }

  return NextResponse.json({
    skill,
    visibility_check: {
      has_published_status: skill.status === 'published',
      has_public_visibility: skill.visibility === 'public',
      not_deleted: !skill.deleted_at,
      is_publicly_visible: skill.status === 'published' && skill.visibility === 'public' && !skill.deleted_at,
    },
  })
}
