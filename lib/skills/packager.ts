/**
 * Packages Claude Skills into ZIP format with proper folder structure
 */

import JSZip from 'jszip'
import { ClaudeSkill, SkillResource, ClaudeSkillPackage } from './types'
import { generateSKILLmd, generateLicenseFile } from './generator'

/**
 * Create folder name from skill slug
 */
function createFolderName(skill: ClaudeSkill): string {
  return skill.slug || skill.name.toLowerCase().replace(/\s+/g, '-')
}

/**
 * Package skill into ZIP buffer
 */
export async function packageSkillToZip(
  skill: ClaudeSkill,
  resources: SkillResource[]
): Promise<Buffer> {
  const zip = new JSZip()
  const folderName = createFolderName(skill)
  const skillFolder = zip.folder(folderName)

  if (!skillFolder) {
    throw new Error('Failed to create skill folder in ZIP')
  }

  // Generate and add SKILL.md
  const skillMdContent = generateSKILLmd(skill)
  skillFolder.file('SKILL.md', skillMdContent)

  // Add LICENSE.txt if license is standard
  if (skill.license && skill.license !== 'Custom') {
    const licenseContent = generateLicenseFile(skill.license)
    if (licenseContent) {
      skillFolder.file('LICENSE.txt', licenseContent)
    }
  }

  // Add resource files
  if (resources.length > 0) {
    for (const resource of resources) {
      try {
        // Fetch resource content from storage
        const response = await fetch(resource.storage_url)
        if (!response.ok) {
          console.error(`Failed to fetch resource: ${resource.filename}`)
          continue
        }

        const content = await response.arrayBuffer()

        // Add to ZIP with proper path
        skillFolder.file(resource.filepath, content)
      } catch (error) {
        console.error(`Error adding resource ${resource.filename}:`, error)
      }
    }
  }

  // Generate ZIP buffer
  const zipBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  })

  return zipBuffer
}

/**
 * Create skill package metadata (without generating ZIP)
 */
export function createSkillPackage(
  skill: ClaudeSkill,
  resources: SkillResource[]
): ClaudeSkillPackage {
  const skillMdContent = generateSKILLmd(skill)
  const folderName = createFolderName(skill)

  return {
    skill,
    resources,
    skillMdContent,
    folderName,
  }
}

/**
 * Get skill package info (file count, total size estimate)
 */
export function getPackageInfo(skill: ClaudeSkill, resources: SkillResource[]) {
  const skillMdSize = new Blob([generateSKILLmd(skill)]).size

  let totalResourceSize = 0
  resources.forEach((r) => {
    totalResourceSize += r.file_size || 0
  })

  return {
    fileCount: 1 + resources.length + (skill.license !== 'Custom' ? 1 : 0), // SKILL.md + resources + LICENSE
    estimatedSize: skillMdSize + totalResourceSize,
    skillMdSize,
    resourcesSize: totalResourceSize,
    folderName: createFolderName(skill),
  }
}
