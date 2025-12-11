/**
 * Resource file management for Claude Skills
 */

import { createClient } from '@/lib/supabase/client'
import { SkillResource, MAX_RESOURCE_SIZE, MAX_RESOURCES_PER_SKILL } from './types'
import { getFileTypeFromPath } from './importer'

/**
 * Upload resource file to Supabase storage
 */
export async function uploadResourceFile(
  file: File,
  skillId: string,
  filepath: string
): Promise<string> {
  const supabase = createClient()

  // Validate file size
  if (file.size > MAX_RESOURCE_SIZE) {
    throw new Error(`File size exceeds ${MAX_RESOURCE_SIZE / 1024 / 1024}MB limit`)
  }

  // Create storage path: skills/{skillId}/resources/{filepath}
  const storagePath = `skills/${skillId}/resources/${filepath}`

  // Upload to Supabase storage
  const { data, error } = await supabase.storage
    .from('skill-resources')
    .upload(storagePath, file, {
      upsert: true,
      contentType: file.type,
    })

  if (error) {
    console.error('Upload error:', error)
    throw new Error(`Failed to upload file: ${error.message}`)
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from('skill-resources').getPublicUrl(storagePath)

  return publicUrl
}

/**
 * Delete resource file from storage
 */
export async function deleteResourceFile(storagePath: string): Promise<void> {
  const supabase = createClient()

  // Extract path from full URL if needed
  const path = storagePath.includes('/')
    ? storagePath.split('/skill-resources/')[1] || storagePath
    : storagePath

  const { error } = await supabase.storage.from('skill-resources').remove([path])

  if (error) {
    console.error('Delete error:', error)
    throw new Error(`Failed to delete file: ${error.message}`)
  }
}

/**
 * Create resource database record
 */
export async function createResourceRecord(
  skillId: string,
  filename: string,
  filepath: string,
  fileSize: number,
  mimeType: string,
  storageUrl: string
): Promise<SkillResource> {
  const supabase = createClient()

  const fileType = getFileTypeFromPath(filepath)

  const { data, error } = await supabase
    .from('skill_resources')
    .insert({
      skill_id: skillId,
      filename,
      filepath,
      file_type: fileType,
      mime_type: mimeType,
      file_size: fileSize,
      storage_url: storageUrl,
    })
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to create resource record: ${error.message}`)
  }

  return data as SkillResource
}

/**
 * List all resources for a skill
 */
export async function listSkillResources(skillId: string): Promise<SkillResource[]> {
  const supabase = createClient()

  const { data, error } = await supabase
    .from('skill_resources')
    .select('*')
    .eq('skill_id', skillId)
    .order('created_at', { ascending: true })

  if (error) {
    throw new Error(`Failed to fetch resources: ${error.message}`)
  }

  return (data || []) as SkillResource[]
}

/**
 * Delete resource (both DB record and storage file)
 */
export async function deleteResource(resourceId: string): Promise<void> {
  const supabase = createClient()

  // Get resource info first
  const { data: resource, error: fetchError } = await supabase
    .from('skill_resources')
    .select('*')
    .eq('id', resourceId)
    .single()

  if (fetchError || !resource) {
    throw new Error('Resource not found')
  }

  // Delete from storage
  await deleteResourceFile(resource.storage_url)

  // Delete from database
  const { error: deleteError } = await supabase
    .from('skill_resources')
    .delete()
    .eq('id', resourceId)

  if (deleteError) {
    throw new Error(`Failed to delete resource record: ${deleteError.message}`)
  }
}

/**
 * Check if skill can add more resources
 */
export async function canAddResource(skillId: string): Promise<{
  canAdd: boolean
  currentCount: number
  maxCount: number
}> {
  const resources = await listSkillResources(skillId)

  return {
    canAdd: resources.length < MAX_RESOURCES_PER_SKILL,
    currentCount: resources.length,
    maxCount: MAX_RESOURCES_PER_SKILL,
  }
}

/**
 * Validate resource filepath
 */
export function validateResourcePath(filepath: string): {
  valid: boolean
  error?: string
} {
  // Check for invalid characters
  if (!/^[a-zA-Z0-9_\-\/\.]+$/.test(filepath)) {
    return {
      valid: false,
      error: 'Filepath contains invalid characters. Use only letters, numbers, hyphens, underscores, slashes, and dots.',
    }
  }

  // Check for directory traversal
  if (filepath.includes('..')) {
    return {
      valid: false,
      error: 'Filepath cannot contain ".."',
    }
  }

  // Check for leading slash
  if (filepath.startsWith('/')) {
    return {
      valid: false,
      error: 'Filepath cannot start with "/"',
    }
  }

  return { valid: true }
}
