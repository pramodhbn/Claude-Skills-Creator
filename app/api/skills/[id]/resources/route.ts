import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import {
  listSkillResources,
  uploadResourceFile,
  createResourceRecord,
  canAddResource,
  validateResourcePath,
} from '@/lib/skills/resources'
import { createClient as createBrowserClient } from '@/lib/supabase/client'

// GET: List all resources for a skill
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient()

    // Verify skill exists and user has access
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data: skill } = await supabase.from('skills').select('*').eq('id', params.id).single()

    if (!skill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
    }

    // Check access
    const isAuthor = user && skill.author_id === user.id
    const isPublic =
      skill.status === 'published' && skill.visibility === 'public' && !skill.deleted_at

    if (!isAuthor && !isPublic) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Use browser client for resources (RLS policies apply)
    const browserClient = createBrowserClient()
    const { data: resources, error } = await browserClient
      .from('skill_resources')
      .select('*')
      .eq('skill_id', params.id)
      .order('created_at', { ascending: true })

    if (error) {
      throw error
    }

    return NextResponse.json({ resources: resources || [] })
  } catch (error: any) {
    console.error('List resources error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch resources' },
      { status: 500 }
    )
  }
}

// POST: Upload new resource
export async function POST(request: Request, { params }: { params: { id: string } }) {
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
      return NextResponse.json({ error: 'Skill not found or unauthorized' }, { status: 403 })
    }

    // Check resource limit
    const { canAdd, currentCount, maxCount } = await canAddResource(params.id)

    if (!canAdd) {
      return NextResponse.json(
        { error: `Maximum ${maxCount} resources allowed per skill` },
        { status: 400 }
      )
    }

    // Parse form data
    const formData = await request.formData()
    const file = formData.get('file') as File
    const filepath = (formData.get('filepath') as string) || file.name

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate filepath
    const pathValidation = validateResourcePath(filepath)
    if (!pathValidation.valid) {
      return NextResponse.json({ error: pathValidation.error }, { status: 400 })
    }

    // Upload to storage
    const storageUrl = await uploadResourceFile(file, params.id, filepath)

    // Create database record
    const resource = await createResourceRecord(
      params.id,
      file.name,
      filepath,
      file.size,
      file.type,
      storageUrl
    )

    return NextResponse.json({ resource }, { status: 201 })
  } catch (error: any) {
    console.error('Upload resource error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to upload resource' },
      { status: 500 }
    )
  }
}
