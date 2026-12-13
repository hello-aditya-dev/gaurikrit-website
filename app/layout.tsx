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
  // V114: with the true static export (NEXT_OUTPUT_EXPORT) there is no
  // middleware/proxy, so headers() would block prerendering entirely. The
  // body page class is instead fixed up client-side by the inline script at
  // the end of <body> (same PAGE_CLASSES map as proxy.ts — also mirrors the
  // /gaurikrit-website/ Pages prefix). Production behaviour is unchanged.
  const pageClass = process.env.NEXT_OUTPUT_EXPORT
    ? 'error-404'
    : ((await headers()).get('x-gk-page-class') ?? 'error-404');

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
        {/* V114: body page class fix-up — runs at parse time, before first
            paint. Mirrors proxy.ts PAGE_CLASSES and strips the GitHub Pages
            project prefix when present. Written WITHOUT regex literals or
            quoted-slash literals so the snapshot path rewriter cannot touch
            it. Harmless on production (the proxy header already carries the
            same class). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var R='/gaurikrit-website',SL=String.fromCharCode(47),p=location.pathname;if(p.lastIndexOf(R+SL,0)===0)p=p.slice(R.length)||SL;while(p.length>1&&p.charCodeAt(p.length-1)===47)p=p.slice(0,-1);if(p===R)p=SL;var M={about:'about',colours:'colours',contact:'contact',downloads:'downloads','for-business':'for-business',innovation:'innovation','paint-calculator':'paint-calculator',products:'products','products/distemper':'product-distemper','products/emulsion':'product-emulsion',sustainability:'sustainability','why-eco-paint':'why-eco-paint'};document.body.className='page-'+(p===SL||p===''?'home':M[p.slice(1)]||'error-404')}catch(e){}",
          }}
        />
      </body>
    </html>
  );
}
