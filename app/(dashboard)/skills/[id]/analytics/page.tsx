import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  ArrowLeft,
  Download,
  Eye,
  TrendingUp,
  Users,
  Ticket,
  DollarSign,
  Calendar,
  Activity,
  Award,
  BarChart3,
} from 'lucide-react'

interface AnalyticsPageProps {
  params: {
    id: string
  }
}

export default async function AnalyticsPage({ params }: AnalyticsPageProps) {
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch skill
  const { data: skill, error: skillError } = await supabase
    .from('skills')
    .select('*')
    .eq('id', params.id)
    .single()

  if (skillError || !skill) {
    notFound()
  }

  // Verify ownership
  if (skill.author_id !== user.id) {
    redirect('/skills')
  }

  // Fetch downloads
  const { data: downloads, error: downloadsError } = await supabase
    .from('downloads')
    .select('*')
    .eq('skill_id', params.id)
    .order('downloaded_at', { ascending: false })

  const allDownloads = downloads || []

  // Fetch coupons
  const { data: coupons, error: couponsError } = await supabase
    .from('coupons')
    .select('*')
    .eq('skill_id', params.id)
    .order('created_at', { ascending: false })

  const allCoupons = coupons || []

  // Calculate metrics
  const totalDownloads = skill.download_count || 0
  const totalViews = skill.view_count || 0
  const conversionRate = totalViews > 0 ? ((totalDownloads / totalViews) * 100).toFixed(1) : '0.0'

  // Downloads with coupons vs without
  const downloadsWithCoupon = allDownloads.filter((d) => d.coupon_id !== null).length
  const downloadsWithoutCoupon = allDownloads.length - downloadsWithCoupon

  // Active coupons
  const activeCoupons = allCoupons.filter((c) => c.is_active).length
  const totalCouponUses = allCoupons.reduce((sum, c) => sum + (c.used_count || 0), 0)

  // Recent downloads (last 7 days)
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  const recentDownloads = allDownloads.filter(
    (d) => new Date(d.downloaded_at) > sevenDaysAgo
  ).length

  // Revenue potential (if coupons have discounts)
  const potentialRevenue = allCoupons.reduce((sum, c) => {
    const discountValue = 100 - (c.discount_percent || 0)
    return sum + c.used_count * (discountValue / 10) // Rough estimate
  }, 0)

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/skills/${params.id}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Skill
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Detailed metrics for <span className="font-semibold">{skill.name}</span>
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Download className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-3xl font-bold">{totalDownloads}</div>
                <p className="text-sm text-gray-600">Total Downloads</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>{recentDownloads} in last 7 days</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Eye className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-3xl font-bold">{totalViews}</div>
                <p className="text-sm text-gray-600">Total Views</p>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              {(totalViews - totalDownloads)} views without download
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Activity className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-3xl font-bold">{conversionRate}%</div>
                <p className="text-sm text-gray-600">Conversion Rate</p>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              Views to downloads ratio
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-3xl font-bold">{skill.rating?.toFixed(1) || '0.0'}</div>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              Out of 5.0 stars
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Download Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Download Analysis</CardTitle>
            <CardDescription>How users are accessing your skill</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Ticket className="w-8 h-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{downloadsWithCoupon}</div>
                  <p className="text-sm text-gray-600">With Coupon</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-blue-600">
                  {totalDownloads > 0
                    ? ((downloadsWithCoupon / totalDownloads) * 100).toFixed(0)
                    : 0}%
                </div>
                <p className="text-xs text-gray-600">of total</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{downloadsWithoutCoupon}</div>
                  <p className="text-sm text-gray-600">Direct Downloads</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-green-600">
                  {totalDownloads > 0
                    ? ((downloadsWithoutCoupon / totalDownloads) * 100).toFixed(0)
                    : 0}%
                </div>
                <p className="text-xs text-gray-600">of total</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-semibold text-gray-900 mb-2">Insights</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                {downloadsWithCoupon > downloadsWithoutCoupon ? (
                  <li>• Most downloads use coupons - consider coupon strategy</li>
                ) : (
                  <li>• Most downloads are direct - strong organic interest</li>
                )}
                {conversionRate && parseFloat(conversionRate) > 20 ? (
                  <li>• High conversion rate - users find your skill valuable</li>
                ) : (
                  <li>• Room to improve conversion - consider better descriptions</li>
                )}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coupon Performance</CardTitle>
            <CardDescription>Track your promotional campaigns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Ticket className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-600">Total Coupons</span>
                </div>
                <div className="text-2xl font-bold">{allCoupons.length}</div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Active</span>
                </div>
                <div className="text-2xl font-bold">{activeCoupons}</div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Download className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Total Uses</span>
                </div>
                <div className="text-2xl font-bold">{totalCouponUses}</div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm text-gray-600">Avg Use Rate</span>
                </div>
                <div className="text-2xl font-bold">
                  {allCoupons.length > 0
                    ? (totalCouponUses / allCoupons.length).toFixed(1)
                    : '0.0'}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <Link href={`/skills/${params.id}/coupons`}>
                <Button className="w-full">
                  <Ticket className="w-4 h-4 mr-2" />
                  Manage Coupons
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Downloads */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Downloads</CardTitle>
          <CardDescription>Last 10 downloads of your skill</CardDescription>
        </CardHeader>
        <CardContent>
          {allDownloads.length === 0 ? (
            <div className="text-center py-12">
              <Download className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No downloads yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {allDownloads.slice(0, 10).map((download) => (
                <div
                  key={download.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {download.user_id ? 'Authenticated User' : 'Anonymous User'}
                      </p>
                      <p className="text-xs text-gray-600">
                        {formatDate(download.downloaded_at)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {download.coupon_id && (
                      <Badge variant="outline" className="text-xs">
                        <Ticket className="w-3 h-3 mr-1" />
                        Coupon Used
                      </Badge>
                    )}
                    <Calendar className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Coming Soon Features */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Analytics (Coming Soon)</CardTitle>
          <CardDescription>Features we are working on</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">Time Series Charts</h4>
              <p className="text-sm text-gray-600">
                View downloads and views over time with interactive graphs
              </p>
            </div>

            <div className="p-4 border rounded-lg text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">User Demographics</h4>
              <p className="text-sm text-gray-600">
                Geographic distribution and user statistics
              </p>
            </div>

            <div className="p-4 border rounded-lg text-center">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">Performance Trends</h4>
              <p className="text-sm text-gray-600">
                Compare your skill against platform averages
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
