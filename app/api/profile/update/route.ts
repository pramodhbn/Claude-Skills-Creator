import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { full_name, username, bio, portfolio_slug, timezone } = body

    // Validate username format (if provided)
    if (username && !/^[a-z0-9_-]+$/.test(username)) {
      return NextResponse.json(
        { error: 'Username can only contain lowercase letters, numbers, hyphens, and underscores' },
        { status: 400 }
      )
    }

    // Validate portfolio_slug format (if provided)
    if (portfolio_slug && !/^[a-z0-9-]+$/.test(portfolio_slug)) {
      return NextResponse.json(
        { error: 'Portfolio slug can only contain lowercase letters, numbers, and hyphens' },
        { status: 400 }
      )
    }

    // Check if username is already taken (if changing)
    if (username) {
      const { data: existingUser } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', username)
        .neq('id', user.id)
        .single()

      if (existingUser) {
        return NextResponse.json(
          { error: 'Username is already taken' },
          { status: 400 }
        )
      }
    }

    // Check if portfolio_slug is already taken (if changing)
    if (portfolio_slug) {
      const { data: existingSlug } = await supabase
        .from('profiles')
        .select('id')
        .eq('portfolio_slug', portfolio_slug)
        .neq('id', user.id)
        .single()

      if (existingSlug) {
        return NextResponse.json(
          { error: 'Portfolio slug is already taken' },
          { status: 400 }
        )
      }
    }

    // Update profile
    const { data, error } = await supabase
      .from('profiles')
      .update({
        full_name: full_name || null,
        username: username || null,
        bio: bio || null,
        portfolio_slug: portfolio_slug || null,
        timezone: timezone || 'UTC',
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({
      success: true,
      profile: data,
      message: 'Profile updated successfully',
    })
  } catch (error: any) {
    console.error('Profile update error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to update profile' },
      { status: 500 }
    )
  }
}
