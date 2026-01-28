import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  // Extract tenant info from request
  const host = req.headers.get('host') || '';
  const pathname = req.nextUrl.pathname;

  // Skip for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Extract tenant from subdomain or path
  let tenantSlug: string | null = null;

  // Check for subdomain (desk.yourplatform.com or desk.localhost:3001)
  const parts = host.split('.');
  if (parts.length > 1 && parts[0] !== 'www' && parts[0] !== 'localhost') {
    tenantSlug = parts[0];
  }

  // Check for path-based routing (yourplatform.com/desk)
  if (!tenantSlug && pathname.startsWith('/')) {
    const pathSegments = pathname.split('/').filter(Boolean);
    if (pathSegments.length > 0) {
      const potentialSlug = pathSegments[0];
      // Check if it's a valid tenant slug
      if (
        potentialSlug === 'desk' ||
        potentialSlug === 'parking' ||
        potentialSlug === 'storage' ||
        potentialSlug === 'kitchen' ||
        potentialSlug === 'shibuya'
      ) {
        tenantSlug = potentialSlug;
      }
    }
  }

  // Create response with tenant context
  const response = NextResponse.next({
    request: {
      headers: req.headers,
    },
  });

  // Store tenant info in a cookie for client-side access
  if (tenantSlug) {
    response.cookies.set('tenant_slug', tenantSlug, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
    });
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
