import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { extractSkillFromZip, validateImportedSkill } from '@/lib/skills/importer'
import { uploadResourceFile, createResourceRecord } from '@/lib/skills/resources'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse form data
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    if (!file.name.endsWith('.zip')) {
      return NextResponse.json({ error: 'File must be a ZIP archive' }, { status: 400 })
    }

    // Read file as buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Extract skill from ZIP
    const importedSkill = await extractSkillFromZip(buffer)

    // Validate imported skill
    const validation = validateImportedSkill(importedSkill)
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Invalid skill format', details: validation.errors },
        { status: 400 }
      )
    }

    // Generate slug from name
    const slug = importedSkill.metadata.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    // Check if slug exists
    const { data: existingSkill } = await supabase
      .from('skills')
      .select('id')
      .eq('slug', slug)
      .single()

    // Modify slug if exists
    const finalSlug = existingSkill ? `${slug}-${Date.now()}` : slug

    // Create skill in database
    const { data: newSkill, error: createError } = await supabase
      .from('skills')
      .insert({
        name: importedSkill.metadata.name,
        slug: finalSlug,
        description: importedSkill.metadata.description,
        instructions: importedSkill.instructions,
        dependencies: importedSkill.metadata.dependencies,
        license: importedSkill.metadata.license || 'MIT',
        version: '1.0.0',
        author_id: user.id,
        visibility: 'private', // Start as private
        status: 'draft', // Start as draft
      })
      .select()
      .single()

    if (createError || !newSkill) {
      throw new Error('Failed to create skill: ' + createError?.message)
    }

    // Upload resources
    const uploadedResources = []
    for (const resource of importedSkill.resources) {
      try {
        // Create File object from buffer
        const resourceFile = new File([new Uint8Array(resource.content)], resource.filename, {
          type: 'application/octet-stream',
        })

        // Upload to storage
        const storageUrl = await uploadResourceFile(resourceFile, newSkill.id, resource.filepath)

        // Create database record
        const dbResource = await createResourceRecord(
          newSkill.id,
          resource.filename,
          resource.filepath,
          resource.content.length,
          'application/octet-stream',
          storageUrl
        )

        uploadedResources.push(dbResource)
      } catch (error) {
        console.error(`Failed to upload resource ${resource.filename}:`, error)
        // Continue with other resources
      }
    }

    return NextResponse.json(
      {
        success: true,
        skill: newSkill,
        resourcesCount: uploadedResources.length,
        message: 'Skill imported successfully',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Import error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to import skill' },
      { status: 500 }
    )
  }
}
