import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { generateSKILLmd } from '@/lib/skills/generator'
import { ClaudeSkill } from '@/lib/skills/types'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient()

    // Get authenticated user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // Fetch skill
    const { data: skill, error: skillError } = await supabase
      .from('skills')
      .select('*')
      .eq('id', params.id)
      .single()

    if (skillError || !skill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
    }

    // Check access: must be author OR skill must be published & public
    const isAuthor = user && skill.author_id === user.id
    const isPublic =
      skill.status === 'published' && skill.visibility === 'public' && !skill.deleted_at

    if (!isAuthor && !isPublic) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Generate SKILL.md content
    const skillMdContent = generateSKILLmd(skill as ClaudeSkill)

    // Return as plain text file
    return new NextResponse(skillMdContent, {
      headers: {
        'Content-Type': 'text/markdown',
        'Content-Disposition': 'attachment; filename="SKILL.md"',
      },
    })
  } catch (error: any) {
    console.error('SKILL.md generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate SKILL.md' },
      { status: 500 }
    )
  }
}
