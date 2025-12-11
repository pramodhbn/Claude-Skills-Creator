import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip auth check for public pages that don't need it
  const publicPaths = [
    '/',
    '/explore',
    '/login',
    '/signup',
    '/s/',
    '/api/skills/',
  ]

  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path))

  // For public paths, skip the expensive auth check
  if (isPublicPath && !pathname.includes('/download')) {
    return NextResponse.next()
  }

  // Only check auth for protected routes
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - api routes (handled separately)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
