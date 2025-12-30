/**
 * CONCEPTUAL MIDDLEWARE (REPRESENTATIVE FOR NEXT.JS/SERVER ENVIRONMENTS)
 * 
 * In the current browser implementation, this logic is handled within App.tsx 
 * during the initialization phase and route rendering.
 */

/*
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const { data: { session } } = await supabase.auth.getSession()

  // Rule 1: Redirect to login if not authenticated and not on login page
  if (!session && !req.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Rule 2: Redirect to dashboard if authenticated and on login page
  if (session && req.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return res
}
*/