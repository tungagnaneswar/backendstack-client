import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function authMiddleware(request: NextRequest) {
  const sessionId = request.cookies.get('session_id')?.value;

  // Protected feature routes — require authentication
  const protectedPaths = ['/my-courses', '/resume-builder', '/quizzes', '/ai-assistant', '/profile'];
  const isProtectedRoute = protectedPaths.some(path => request.nextUrl.pathname.startsWith(path));

  if (isProtectedRoute && !sessionId) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Admin routes
  if (request.nextUrl.pathname.startsWith('/admin') && !sessionId) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect authenticated users away from login/register pages
  if ((request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/register')) && sessionId) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}
