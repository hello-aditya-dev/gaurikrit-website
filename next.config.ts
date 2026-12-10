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
