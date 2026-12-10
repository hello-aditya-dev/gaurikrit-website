/**
 * RootShell — shared root layout renderer used by every route group
 * (each group passes its body pageClass and page meta).
 *
 * Ported from includes/header.php + includes/footer.php of the previous
 * PHP production build: favicon/manifest links, font preloads, the global
 * stylesheet (served as a static file from /assets/css/app.css so the
 * preloaded font URLs keep matching the url() references inside the CSS),
 * the per-page <head> meta set, header, main, footer and the deferred
 * boot scripts.
 *
 * The stylesheet / fonts / LCP image are emitted into <head> through
 * React 19's preinit/preload resource APIs (same placement and download
 * order as the previous PHP build).
 *
 * All internal links on the site are plain <a> tags, so navigation is a
 * full page load — identical behaviour to the previous PHP site.
 */
import type { ReactNode } from 'react';
import { preinit, preload } from 'react-dom';
import { Meta, type PageMeta } from '@/lib/seo';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import BootScripts from './BootScripts';

export default function RootShell({
  pageClass,
  meta,
  heroLcp,
  children,
}: {
  pageClass: string;
  meta: PageMeta;
  /** True on the homepage: preload the hero carousel's first slide. */
  heroLcp?: boolean;
  children: ReactNode;
}) {
  // Global stylesheet — <link rel="stylesheet"> in <head>.
  preinit('/assets/css/app.css', { as: 'style', precedence: 'gk' });
  // First-paint fonts (URLs match the url() references inside app.css).
  preload('/assets/fonts/manrope-latin.woff2', {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  });
  preload('/assets/fonts/newsreader-latin.woff2', {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  });
  // V92 loading: homepage LCP image preload — imagesrcset/imagesizes
  // mirror the hero <picture> AVIF source exactly.
  if (heroLcp) {
    preload('/assets/images/ecosystem/carousel-eco-paints-640.avif', {
      as: 'image',
      fetchPriority: 'high',
      imageSrcSet:
        '/assets/images/ecosystem/carousel-eco-paints-640.avif 640w, /assets/images/ecosystem/carousel-eco-paints-960.avif 960w, /assets/images/ecosystem/carousel-eco-paints-1280.avif 1280w, /assets/images/ecosystem/carousel-eco-paints-1920.avif 1920w',
      imageSizes: '(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)',
    });
  }

  return (
    <html lang="en">
      <body className={`page-${pageClass}`}>
        <Meta {...meta} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <SiteHeader />
        <main id="main" className="site-main">
          {children}
        </main>
        <SiteFooter />
        <BootScripts />
      </body>
    </html>
  );
}
