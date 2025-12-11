import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { packageSkillToZip } from '@/lib/skills/packager'
import { listSkillResources } from '@/lib/skills/resources'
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

    // Fetch resources
    const resources = await listSkillResources(params.id)

    // Map database fields to ClaudeSkill type
    // The database uses 'skill_prompt' but the generator expects 'instructions'
    const claudeSkill: ClaudeSkill = {
      ...skill,
      instructions: skill.skill_prompt || skill.instructions || '',
    } as ClaudeSkill

    // Generate ZIP
    const zipBuffer = await packageSkillToZip(claudeSkill, resources)

    // Create filename
    const filename = `${skill.slug || skill.name.replace(/\s+/g, '-')}.zip`

    // Return ZIP file
    return new NextResponse(new Uint8Array(zipBuffer), {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': zipBuffer.length.toString(),
      },
    })
  } catch (error: any) {
    console.error('Download error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate download' },
      { status: 500 }
    )
  }
}
