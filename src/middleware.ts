import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authMiddleware } from './shared/middleware/auth.middleware';

// This is the main edge middleware for Next.js.
// It will delegate to the domain-specific middlewares in src/shared/middleware/

export function middleware(request: NextRequest) {
  // Delegate to auth middleware
  const authResult = authMiddleware(request);
  if (authResult.headers.get('location')) {
    // If it's a redirect, return it immediately
    return authResult;
  }

  // Add other middleware logic here that delegates to:
  // - src/shared/middleware/admin.middleware.ts
  // - src/shared/middleware/rateLimit.middleware.ts
  // etc.

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
