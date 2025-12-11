'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Download, CheckCircle, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react'
import { downloadBlob } from '@/lib/skill-generator/zip-builder'

export default function DownloadSkillPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string

  const [skill, setSkill] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [couponCode, setCouponCode] = useState('')
  const [validatingCoupon, setValidatingCoupon] = useState(false)
  const [couponValid, setCouponValid] = useState(false)
  const [couponError, setCouponError] = useState<string | null>(null)
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [validatedCoupon, setValidatedCoupon] = useState<any>(null)

  useEffect(() => {
    async function loadSkill() {
      try {
        const supabase = createClient()

        // Get current user
        const { data: { user } } = await supabase.auth.getUser()

        // Fetch skill without visibility filter
        const { data, error } = await supabase
          .from('skills')
          .select(`
            *,
            profiles:author_id (
              username,
              full_name
            )
          `)
          .eq('slug', slug)
          .eq('status', 'published')
          .is('deleted_at', null)
          .single()

        if (error) throw error

        // Check access: must be author OR skill must be public
        const isAuthor = user && data.author_id === user.id
        const isPublic = data.visibility === 'public'

        if (!isAuthor && !isPublic) {
          throw new Error('This skill is private')
        }

        setSkill(data)

        // If skill is free, no coupon needed
        if (data.pricing_type === 'free') {
          setCouponValid(true)
        }
      } catch (err: any) {
        console.error('Failed to load skill:', err)
      } finally {
        setLoading(false)
      }
    }

    loadSkill()
  }, [slug])

  const validateCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code')
      return
    }

    setValidatingCoupon(true)
    setCouponError(null)

    try {
      const supabase = createClient()

      // Fetch coupon
      const { data: coupon, error: couponError } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', couponCode.trim().toUpperCase())
        .eq('skill_id', skill.id)
        .eq('is_active', true)
        .single()

      if (couponError || !coupon) {
        setCouponError('Invalid coupon code')
        setCouponValid(false)
        return
      }

      // Check if coupon is expired
      if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
        setCouponError('This coupon has expired')
        setCouponValid(false)
        return
      }

      // Check if coupon has reached max uses
      if (coupon.used_count >= coupon.max_uses) {
        setCouponError('This coupon has reached its usage limit')
        setCouponValid(false)
        return
      }

      // Coupon is valid!
      setCouponValid(true)
      setValidatedCoupon(coupon)
      setCouponError(null)
    } catch (err: any) {
      setCouponError('Failed to validate coupon')
      console.error('Coupon validation error:', err)
    } finally {
      setValidatingCoupon(false)
    }
  }

  const handleDownload = async () => {
    setDownloading(true)
    setDownloadError(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      // Use the API route to generate the ZIP with proper SKILL.md format
      const response = await fetch(`/api/skills/${skill.id}/download`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to download skill')
      }

      // Get the ZIP blob from response
      const blob = await response.blob()
      downloadBlob(blob, `${skill.slug}.zip`)

      // Track download in database
      const downloadData: any = {
        skill_id: skill.id,
        user_id: user?.id || null,
        coupon_id: validatedCoupon?.id || null,
        ip_address: null, // Would need server-side to capture real IP
        user_agent: navigator.userAgent,
      }

      await supabase.from('downloads').insert(downloadData)

      // Update skill download count
      await supabase
        .from('skills')
        .update({ download_count: (skill.download_count || 0) + 1 })
        .eq('id', skill.id)

      // Update coupon used count if coupon was used
      if (validatedCoupon) {
        await supabase
          .from('coupons')
          .update({ used_count: validatedCoupon.used_count + 1 })
          .eq('id', validatedCoupon.id)
      }

      // Show success and redirect
      setTimeout(() => {
        router.push(`/s/${slug}`)
      }, 2000)
    } catch (err: any) {
      setDownloadError(err.message || 'Failed to download skill')
      console.error('Download error:', err)
    } finally {
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading skill...</p>
        </div>
      </div>
    )
  }

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="py-16 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Skill Not Found</h2>
            <p className="text-gray-600 mb-6">
              The skill you're looking for doesn't exist or is not publicly available.
            </p>
            <Link href="/explore">
              <Button>Browse Skills</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isFree = skill.pricing_type === 'free'
  const discountAmount = validatedCoupon
    ? (skill.price * (validatedCoupon.discount_percent / 100)).toFixed(2)
    : 0
  const finalPrice = validatedCoupon
    ? (skill.price * (1 - validatedCoupon.discount_percent / 100)).toFixed(2)
    : skill.price

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Back Button */}
        <Link
          href={`/s/${slug}`}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skill
        </Link>

        {/* Download Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Download: {skill.name}</CardTitle>
            <CardDescription>
              {isFree
                ? 'This skill is free to download'
                : 'Enter a coupon code to download this skill'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Pricing Info */}
            {!isFree && (
              <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-600">Original Price:</span>
                  <span className={validatedCoupon ? 'line-through text-gray-400' : 'font-semibold'}>
                    ${skill.price}
                  </span>
                </div>
                {validatedCoupon && (
                  <>
                    <div className="flex justify-between items-center text-lg text-green-600">
                      <span>Discount ({validatedCoupon.discount_percent}%):</span>
                      <span>-${discountAmount}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center text-xl font-bold">
                      <span>Total:</span>
                      <span className="text-green-600">
                        {finalPrice === '0.00' ? 'FREE' : `$${finalPrice}`}
                      </span>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Coupon Input (for paid skills) */}
            {!isFree && !couponValid && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="coupon">Coupon Code</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="coupon"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value.toUpperCase())
                        setCouponError(null)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          validateCoupon()
                        }
                      }}
                      className="font-mono"
                      disabled={validatingCoupon}
                    />
                    <Button
                      onClick={validateCoupon}
                      disabled={validatingCoupon || !couponCode.trim()}
                    >
                      {validatingCoupon ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Validating...
                        </>
                      ) : (
                        'Apply'
                      )}
                    </Button>
                  </div>
                  {couponError && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      {couponError}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Coupon Valid Message */}
            {couponValid && !isFree && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900">Valid coupon applied!</p>
                  <p className="text-sm text-green-700 mt-1">
                    {validatedCoupon.discount_percent === 100
                      ? 'You can download this skill for free.'
                      : `You're getting ${validatedCoupon.discount_percent}% off!`}
                  </p>
                </div>
              </div>
            )}

            {/* Download Button */}
            {couponValid && (
              <div className="space-y-4">
                <Button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="w-full"
                  size="lg"
                >
                  {downloading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5 mr-2" />
                      Download Skill Package
                    </>
                  )}
                </Button>

                {downloadError && (
                  <div className="flex items-center gap-2 text-sm text-red-600">
                    <AlertCircle className="w-4 h-4" />
                    {downloadError}
                  </div>
                )}

                {/* Installation Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">After Downloading:</h4>
                  <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                    <li>Extract the ZIP file</li>
                    <li>
                      Move the folder to your Claude skills directory:
                      <ul className="ml-6 mt-1 space-y-0.5 list-disc">
                        <li>macOS/Linux: <code className="bg-blue-100 px-1 rounded">~/Library/Application Support/Claude/skills/</code></li>
                        <li>Windows: <code className="bg-blue-100 px-1 rounded">%APPDATA%\Claude\skills\</code></li>
                      </ul>
                    </li>
                    <li>Restart Claude Desktop</li>
                  </ol>
                </div>
              </div>
            )}

            {/* Skill Info */}
            <div className="border-t pt-6">
              <h4 className="font-semibold mb-3">Skill Information</h4>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Version:</dt>
                  <dd className="font-medium">{skill.version}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Category:</dt>
                  <dd className="font-medium">{skill.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Difficulty:</dt>
                  <dd className="font-medium capitalize">{skill.difficulty}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Downloads:</dt>
                  <dd className="font-medium">{skill.download_count || 0}</dd>
                </div>
              </dl>
            </div>
          </CardContent>
        </Card>

        {/* Need Help */}
        <Card className="mt-6">
          <CardContent className="py-6">
            <h4 className="font-semibold mb-2">Need a coupon code?</h4>
            <p className="text-sm text-gray-600">
              Contact the skill creator or check if they've shared any promotional codes.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
