'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, FileArchive, CheckCircle, AlertCircle, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ImportSkillPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<{ skillId: string; skillName: string } | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (selectedFile: File) => {
    setError(null)
    setSuccess(null)

    // Validate file type
    if (!selectedFile.name.endsWith('.zip')) {
      setError('Please select a ZIP file')
      return
    }

    // Validate file size (max 50MB)
    if (selectedFile.size > 50 * 1024 * 1024) {
      setError('File size must be less than 50MB')
      return
    }

    setFile(selectedFile)
  }

  const handleImport = async () => {
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/skills/import', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to import skill')
      }

      setSuccess({
        skillId: data.skill.id,
        skillName: data.skill.name,
      })

      // Redirect after 2 seconds
      setTimeout(() => {
        router.push(`/skills/${data.skill.id}`)
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'Failed to import skill')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/skills">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Skills
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Import Claude Skill</h1>
        <p className="text-gray-600 mt-2">
          Upload a ZIP file containing a Claude Skill with SKILL.md in the official format
        </p>
      </div>

      {/* Import Card */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Skill Package</CardTitle>
          <CardDescription>
            Import an existing Claude Skill by uploading its ZIP package
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Dropzone */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-12 text-center ${
              dragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400 bg-gray-50'
            } transition-colors`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".zip"
              onChange={handleChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploading}
            />

            <div className="space-y-4">
              <div className="flex justify-center">
                {file ? (
                  <FileArchive className="w-16 h-16 text-blue-600" />
                ) : (
                  <Upload className="w-16 h-16 text-gray-400" />
                )}
              </div>

              {file ? (
                <div>
                  <p className="text-lg font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    Drop your ZIP file here, or click to browse
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Supports .zip files up to 50MB</p>
                </div>
              )}
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">ZIP Package Requirements:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✓ Must contain <code>SKILL.md</code> file in root or single folder</li>
              <li>✓ SKILL.md must have YAML frontmatter with name and description</li>
              <li>✓ Optional: resource files in resources/ folder</li>
              <li>✓ Maximum 10 resources, 10MB each</li>
            </ul>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-red-900">Import Failed</p>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-green-900">Import Successful!</p>
                <p className="text-sm text-green-700 mt-1">
                  {success.skillName} has been imported. Redirecting to edit page...
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={handleImport}
              disabled={!file || uploading || !!success}
              className="flex-1"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Import Skill
                </>
              )}
            </Button>

            {file && !uploading && (
              <Button
                variant="outline"
                onClick={() => {
                  setFile(null)
                  setError(null)
                  setSuccess(null)
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Help Card */}
      <Card>
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Where to get Claude Skills?</h4>
            <p className="text-gray-600">
              Download official Claude Skills from the{' '}
              <a
                href="https://github.com/anthropics/skills"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Anthropic Skills Repository
              </a>
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Example Skills:</h4>
            <ul className="text-gray-600 space-y-1">
              <li>• brand-guidelines - Brand styling and design</li>
              <li>• docx - Create Word documents</li>
              <li>• canvas-design - Design work with canvas</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Creating your own?</h4>
            <p className="text-gray-600">
              Use the{' '}
              <Link href="/skills/new" className="text-blue-600 hover:underline">
                Create Skill
              </Link>{' '}
              page to build a new skill, then download it as a ZIP to share.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
