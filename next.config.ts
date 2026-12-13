import type { NextConfig } from 'next';

/**
 * Gaurikrit Bio Products — Next.js configuration.
 *
 * - Directory URLs with trailing slashes, exactly like the previous build
 *   (/about/ serves 200; /about 301-redirects to /about/).
 * - /innovation/ and /for-business/ are real pages (as on the site the
 *   client saw), so no merges/redirects are configured.
 * - Security + cache headers ported from the previous .htaccess.
 */
const nextConfig: NextConfig = {
  trailingSlash: true,

  // V114 — the GitHub Pages preview build (NEXT_BASE_PATH=/gaurikrit-website)
  // bakes the project-page prefix into the router, RSC payload and _next
  // asset URLs, so React hydration matches the deployed URL exactly. Without
  // it the router can never match /gaurikrit-website/… and every interactive
  // element (dropdown, mobile menu, carousels) silently dies. Production
  // builds leave the env unset and behave exactly as before.
  basePath: process.env.NEXT_BASE_PATH || '',

  // V114 — the Pages preview build uses Next's real static export
  // (NEXT_OUTPUT_EXPORT=1): the router then runs in export mode and consumes
  // the payload/shell the way a purely static host must serve it. The
  // production pipeline keeps the crawl-based export and stays untouched.
  output: process.env.NEXT_OUTPUT_EXPORT ? 'export' : undefined,

  async headers() {
    return [
      {
        // Security headers — ported from the previous .htaccess.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
        ],
      },
      {
        // Long-cache the static asset families (ported from .htaccess).
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
