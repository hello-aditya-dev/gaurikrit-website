/**
 * Root layout — every page of the Gaurikrit site.
 *
 * Ported from includes/header.php + includes/footer.php of the previous
 * PHP production build: favicon/manifest links, font preloads, the global
 * stylesheet (served as a static file from /assets/css/app.css so the
 * preloaded font URLs keep matching the url() references inside the CSS),
 * the shared site header/footer, and the deferred boot scripts.
 *
 * Body page class: the PHP build set <body class="page-<page>"> per route;
 * proxy.ts maps the request pathname to the page class header
 * (x-gk-page-class), which this layout applies. Unknown paths get
 * "error-404" (they render the branded 404 through app/not-found.tsx).
 *
 * The stylesheet / fonts are emitted into <head> through React 19's
 * preinit/preload resource APIs (same placement and download order as the
 * previous PHP build).
 *
 * All internal links on the site are plain <a> tags, so navigation is a
 * full page load — identical behaviour to the previous PHP site.
 */
import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { preinit } from 'react-dom';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BootScripts from '@/components/BootScripts';
import { Analytics } from '@/lib/analytics';

export default async function RootLayout({ children }: { children: ReactNode }) {
  const pageClass = (await headers()).get('x-gk-page-class') ?? 'error-404';

  // Global stylesheet — <link rel="stylesheet"> in <head>.
  preinit('/assets/css/app.css', { as: 'style', precedence: 'gk' });

  return (
    <html lang="en">
      <body className={`page-${pageClass}`}>
        {/* V106: pre-paint animation gate. Runs before first paint, so
            [data-reveal] content is never painted hidden and then jerked
            into place. Skipped for prefers-reduced-motion (content simply
            never hides). The 1.6s failsafe removes .anim if animations.js
            never boots, so content can never stay stuck hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('anim');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('anim')},1600)}}catch(e){}",
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* Header logo paints above the fold on every page — preload the
            small official mark so the fallback never lingers visibly. */}
        <link
          rel="preload"
          href="/assets/brand/gaurikrit-logo-mark-sm.png"
          as="image"
          type="image/png"
        />
        <link
          rel="preload"
          href="/assets/fonts/manrope-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/newsreader-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <SiteHeader />
        <main id="main" className="site-main">
          {children}
        </main>
        <SiteFooter />
        {/* V110: GA4 — renders nothing until GA_MEASUREMENT_ID is set
            in lib/analytics-config.ts. */}
        <Analytics />
        <BootScripts />
      </body>
    </html>
  );
}
