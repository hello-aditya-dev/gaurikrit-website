/**
 * Gaurikrit site proxy (Next.js "middleware"):
 *
 *  1. Per-page body class — the previous PHP build set
 *     <body class="page-<page>"> per route template (page-home, page-about,
 *     page-products, page-product-distemper, …, page-error-404). This proxy
 *     maps the request pathname to that class and passes it to the root
 *     layout via the x-gk-page-class request header. Paths with no mapped
 *     class get "error-404" — exactly the behaviour of the PHP build,
 *     where any unmatched URL rendered 404.php.
 *
 *  2. CSRF double-submit cookie — the PHP build used session-based CSRF
 *     tokens for the enquiry forms. This port uses the equivalent
 *     double-submit pattern: the proxy issues a random token cookie on
 *     page requests, the contact page renders the token into the hidden
 *     form field, and the API routes verify that the submitted token
 *     matches the cookie.
 */
import { NextRequest, NextResponse } from 'next/server';

const CSRF_COOKIE = 'gk_csrf';

/** Pathname (trailing slash stripped) → body page class, as in the previous build. */
const PAGE_CLASSES: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/colours': 'colours',
  '/contact': 'contact',
  '/downloads': 'downloads',
  '/for-business': 'for-business',
  '/innovation': 'innovation',
  '/paint-calculator': 'paint-calculator',
  '/products': 'products',
  '/products/prakritik-distemper': 'product-distemper',
  '/products/prakritik-emulsion': 'product-emulsion',
  '/sustainability': 'sustainability',
  '/why-prakritik': 'why-prakritik',
};

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, '') || '/';
  const pageClass = PAGE_CLASSES[pathname] ?? 'error-404';

  const headers = new Headers(request.headers);
  headers.set('x-gk-page-class', pageClass);

  const hasCsrf = Boolean(request.cookies.get(CSRF_COOKIE)?.value);
  if (hasCsrf) {
    return NextResponse.next({ request: { headers } });
  }

  // New visitor: issue the CSRF token cookie. Make it readable by this
  // same request (the contact page renders it into the form), and persist
  // it on the response.
  const token = crypto.randomUUID().replace(/-/g, '');
  request.cookies.set(CSRF_COOKIE, token);
  headers.set('cookie', request.cookies.toString());

  const response = NextResponse.next({ request: { headers } });
  response.cookies.set(CSRF_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.COOKIE_SECURE
      ? process.env.COOKIE_SECURE === 'true'
      : process.env.NODE_ENV === 'production',
  });
  return response;
}

// Run on page routes only — skip Next internals, the API, and static files.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|api/|assets/|favicon\\.ico|favicon-16x16\\.png|favicon-32x32\\.png|favicon-48x48\\.png|apple-touch-icon\\.png|android-chrome-192x192\\.png|android-chrome-512x512\\.png|site\\.webmanifest|robots\\.txt|sitemap\\.xml).*)',
  ],
};
