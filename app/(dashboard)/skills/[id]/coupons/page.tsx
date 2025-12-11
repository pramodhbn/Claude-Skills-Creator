'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  ArrowLeft,
  Plus,
  Copy,
  CheckCircle,
  XCircle,
  Calendar,
  Users,
  Percent,
  Loader2,
  AlertCircle,
  Trash2
} from 'lucide-react'

export default function CouponsPage() {
  const params = useParams()
  const router = useRouter()
  const skillId = params.id as string

  const [skill, setSkill] = useState<any>(null)
  const [coupons, setCoupons] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  // Form state for new coupon
  const [customCode, setCustomCode] = useState('')
  const [discountPercent, setDiscountPercent] = useState(100)
  const [maxUses, setMaxUses] = useState(1)
  const [expiresAt, setExpiresAt] = useState('')

  useEffect(() => {
    loadData()
  }, [skillId])

  async function loadData() {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      // Load skill
      const { data: skillData, error: skillError } = await supabase
        .from('skills')
        .select('*')
        .eq('id', skillId)
        .single()

      if (skillError) throw skillError

      // Check ownership
      if (skillData.author_id !== user.id) {
        setError('You do not have permission to manage coupons for this skill')
        return
      }

      setSkill(skillData)

      // Load existing coupons
      const { data: couponsData, error: couponsError } = await supabase
        .from('coupons')
        .select('*')
        .eq('skill_id', skillId)
        .order('created_at', { ascending: false })

      if (couponsError) throw couponsError

      setCoupons(couponsData || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load data')
      console.error('Load error:', err)
    } finally {
      setLoading(false)
    }
  }

  function generateRandomCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = ''
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return code
  }

  async function handleGenerateCoupon() {
    setGenerating(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) throw new Error('Not authenticated')

      const code = customCode.trim() || generateRandomCode()
      const couponData = {
        skill_id: skillId,
        creator_id: user.id,
        code: code.toUpperCase(),
        discount_percent: discountPercent,
        max_uses: maxUses,
        used_count: 0,
        expires_at: expiresAt || null,
        is_active: true,
      }

      const { data, error: insertError } = await supabase
        .from('coupons')
        .insert(couponData)
        .select()
        .single()

      if (insertError) {
        if (insertError.code === '23505') {
          throw new Error('This coupon code already exists')
        }
        throw insertError
      }

      // Add to list
      setCoupons([data, ...coupons])

      // Reset form
      setCustomCode('')
      setDiscountPercent(100)
      setMaxUses(1)
      setExpiresAt('')
    } catch (err: any) {
      setError(err.message || 'Failed to generate coupon')
      console.error('Generate error:', err)
    } finally {
      setGenerating(false)
    }
  }

  async function toggleCouponStatus(coupon: any) {
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('coupons')
        .update({ is_active: !coupon.is_active })
        .eq('id', coupon.id)

      if (error) throw error

      // Update in list
      setCoupons(
        coupons.map((c) =>
          c.id === coupon.id ? { ...c, is_active: !c.is_active } : c
        )
      )
    } catch (err: any) {
      setError(err.message || 'Failed to update coupon')
      console.error('Update error:', err)
    }
  }

  async function deleteCoupon(couponId: string) {
    if (!confirm('Are you sure you want to delete this coupon? This action cannot be undone.')) {
      return
    }

    try {
      const supabase = createClient()

      const { error } = await supabase
        .from('coupons')
        .delete()
        .eq('id', couponId)

      if (error) throw error

      // Remove from list
      setCoupons(coupons.filter((c) => c.id !== couponId))
    } catch (err: any) {
      setError(err.message || 'Failed to delete coupon')
      console.error('Delete error:', err)
    }
  }

  function copyToClipboard(code: string) {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  function isExpired(expiresAt: string | null): boolean {
    if (!expiresAt) return false
    return new Date(expiresAt) < new Date()
  }

  function isMaxedOut(coupon: any): boolean {
    return coupon.used_count >= coupon.max_uses
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading coupons...</p>
        </div>
      </div>
    )
  }

  if (error && !skill) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Card>
          <CardContent className="py-16 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <div className="text-red-600 text-lg font-semibold">{error}</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link href={`/skills/${skillId}`}>
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Skill
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Manage Coupons</h1>
        <p className="text-gray-600 mt-2">
          Create and manage coupon codes for: <strong>{skill?.name}</strong>
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* Generate New Coupon */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Generate New Coupon
          </CardTitle>
          <CardDescription>
            Create a coupon code to share with users for downloading your skill
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Coupon Code */}
            <div>
              <Label htmlFor="code">Coupon Code (Optional)</Label>
              <Input
                id="code"
                placeholder="Leave empty for random code"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
                maxLength={20}
                className="font-mono"
              />
              <p className="text-xs text-gray-500 mt-1">
                Auto-generated if left empty
              </p>
            </div>

            {/* Discount Percent */}
            <div>
              <Label htmlFor="discount">Discount Percentage</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="discount"
                  type="number"
                  min="0"
                  max="100"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(parseInt(e.target.value) || 0)}
                />
                <Percent className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                100% = Free download
              </p>
            </div>

            {/* Max Uses */}
            <div>
              <Label htmlFor="maxUses">Maximum Uses</Label>
              <Input
                id="maxUses"
                type="number"
                min="1"
                value={maxUses}
                onChange={(e) => setMaxUses(parseInt(e.target.value) || 1)}
              />
              <p className="text-xs text-gray-500 mt-1">
                How many times can this code be used
              </p>
            </div>

            {/* Expiration Date */}
            <div>
              <Label htmlFor="expires">Expiration Date (Optional)</Label>
              <Input
                id="expires"
                type="datetime-local"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty for no expiration
              </p>
            </div>
          </div>

          <Button
            onClick={handleGenerateCoupon}
            disabled={generating}
            className="w-full md:w-auto"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Generate Coupon
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Existing Coupons */}
      <Card>
        <CardHeader>
          <CardTitle>Active Coupons ({coupons.length})</CardTitle>
          <CardDescription>
            Manage your existing coupon codes
          </CardDescription>
        </CardHeader>
        <CardContent>
          {coupons.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No coupons yet
              </h3>
              <p className="text-gray-600">
                Generate your first coupon to start sharing your skill
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {coupons.map((coupon) => {
                const expired = isExpired(coupon.expires_at)
                const maxedOut = isMaxedOut(coupon)
                const isValid = coupon.is_active && !expired && !maxedOut

                return (
                  <div
                    key={coupon.id}
                    className={`border rounded-lg p-4 ${
                      isValid
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Coupon Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <code className="text-2xl font-bold font-mono bg-white px-3 py-1 rounded border">
                            {coupon.code}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(coupon.code)}
                          >
                            {copiedCode === coupon.code ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Percent className="w-4 h-4" />
                            <span>{coupon.discount_percent}% off</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>
                              {coupon.used_count} / {coupon.max_uses} used
                            </span>
                          </div>
                          {coupon.expires_at && (
                            <div className="flex items-center gap-1 text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>
                                Expires: {new Date(coupon.expires_at).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Status Badges */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {isValid ? (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full flex items-center gap-1">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                          {expired && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                              Expired
                            </span>
                          )}
                          {maxedOut && (
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                              Max Uses Reached
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleCouponStatus(coupon)}
                        >
                          {coupon.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteCoupon(coupon.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Share Instructions */}
      {coupons.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>How to Share</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Share this link with users along with a coupon code:
            </p>
            <code className="block bg-gray-100 px-4 py-3 rounded text-sm break-all">
              {typeof window !== 'undefined' && window.location.origin}/s/{skill?.slug}
            </code>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
