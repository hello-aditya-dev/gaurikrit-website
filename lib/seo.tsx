/**
 * Gaurikrit Bio Products — SEO metadata component.
 * Ported from includes/seo.php (render_meta). Accurate Organization
 * JSON-LD using only supplied factual data.
 *
 * NOTE — quirks faithfully preserved from the PHP build:
 *  - '/sustainability/' maps to og image "og-innovation.jpg" and breadcrumb
 *    name "Innovation" (in the PHP array literals the later duplicate key
 *    wins). The rendered reference HTML carries these values.
 *  - Organization JSON-LD addressRegion uses address line 4
 *    ("District Bulandshahr"), as in the PHP output.
 */
import { headers } from 'next/headers';
import { COMPANY, getProduct } from './data';

export function siteUrl(): string {
  return (process.env.SITE_URL || 'https://gaurikrit.com').replace(/\/$/, '');
}

/**
 * V49 social-preview fix: the og/twitter URLs must be ABSOLUTE and must
 * resolve for the crawler. The previous build hardcoded SITE_URL's default
 * (gaurikrit.com), which is not connected yet — every crawler got a dead
 * image URL and rendered no banner. Now: SITE_URL env wins when set;
 * otherwise the base is derived from the actual request host
 * (x-forwarded-host behind a proxy), so previews work on whatever domain
 * the site currently serves from — Hostinger preview domain today,
 * gaurikrit.com later, zero further changes.
 */
async function requestBaseUrl(): Promise<string | null> {
  try {
    const h = await headers();
    const host =
      h.get('x-forwarded-host')?.split(',')[0].trim() ||
      h.get('host')?.trim() ||
      '';
    if (!host) return null;
    // Public domains ALWAYS get https URLs (Hostinger issues SSL for every
    // host; crawlers must not be handed http links). Local dev servers
    // (localhost / 127.x) keep their real scheme.
    const isLocal =
      /^(localhost|127\.|0\.0\.0\.0|\[::1\]|::1)/.test(host) ||
      host.endsWith('.local');
    const proto = isLocal
      ? h.get('x-forwarded-proto')?.split(',')[0].trim() || 'http'
      : 'https';
    return `${proto}://${host}`;
  } catch {
    // Prerender pass with no request scope — fall back to the canonical domain.
    return null;
  }
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  /** Optional explicit OG image URL (absolute). Falls back to og-<slug>.jpg. */
  ogImage?: string | null;
}

/** OG image slug per canonical route — duplicate-key last-wins, as rendered. */
const OG_NAMES: Record<string, string> = {
  '/': 'home',
  '/products/': 'products',
  '/products/prakritik-distemper/': 'distemper',
  '/products/prakritik-emulsion/': 'emulsion',
  '/why-prakritik/': 'why-prakritik',
  '/about/': 'about',
  '/sustainability/': 'innovation',
  '/innovation/': 'innovation',
  '/for-business/': 'contact',
  '/contact/': 'contact',
  '/paint-calculator/': 'calculator',
  '/downloads/': 'downloads',
  '/colours/': 'colours',
};

/** Breadcrumb name per canonical route — duplicate-key last-wins, as rendered. */
const CRUMB_NAMES: Record<string, string> = {
  '/products/': 'Products',
  '/products/prakritik-distemper/': 'Prakritik Distemper Paint',
  '/products/prakritik-emulsion/': 'Prakritik Emulsion Paint',
  '/why-prakritik/': 'Why Prakritik',
  '/about/': 'Our Story',
  '/sustainability/': 'Innovation',
  '/innovation/': 'Innovation',
  '/for-business/': 'Contact',
  '/contact/': 'Contact',
  '/paint-calculator/': 'Paint Calculator',
  '/downloads/': 'Downloads',
  '/colours/': 'Colours',
};

const PRODUCT_SLUGS: Record<string, string> = {
  '/products/prakritik-distemper/': 'prakritik-distemper',
  '/products/prakritik-emulsion/': 'prakritik-emulsion',
};

function pretty(obj: unknown): string {
  // Matches PHP json_encode($x, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
  return JSON.stringify(obj, null, 4);
}

function organizationLd(base: string): string {
  const addr = [...COMPANY.address];
  const streetAddress = addr.slice(0, 3).filter(Boolean).join(', ');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.devanagari,
    slogan: COMPANY.brandLine,
    description: COMPANY.mission,
    url: base,
    logo: `${base}/assets/brand/gaurikrit-logo-full.png`,
    email: COMPANY.email,
    telephone: [...COMPANY.phones],
    vatID: COMPANY.gstin,
    address: {
      '@type': 'PostalAddress',
      streetAddress,
      addressLocality: addr[3] ?? 'Khurja',
      addressRegion: addr[4] ?? 'Uttar Pradesh',
      postalCode: '203131',
      addressCountry: 'IN',
    },
    // V110 — where the organisation operates, derived from its own address
    // (city → district → state → country). No wider service-area claims.
    areaServed: [
      { '@type': 'City', name: 'Khurja' },
      { '@type': 'AdministrativeArea', name: 'District Bulandshahr' },
      { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
  };
  return pretty(ld);
}

/** V109 — WebSite entity for site-level grounding in search/AI indexes. */
function websiteLd(base: string): string {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    name: 'Gaurikrit',
    url: base,
    inLanguage: 'en',
    publisher: { '@id': `${base}/#organization` },
  };
  return pretty(ld);
}

function breadcrumbLd(base: string, canonical: string, fullCanonical: string): string | null {
  if (canonical === '/' || !CRUMB_NAMES[canonical]) return null;
  const items: object[] = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
  ];
  if (canonical.startsWith('/products/prakritik-')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Products', item: `${base}/products/` });
    items.push({ '@type': 'ListItem', position: 3, name: CRUMB_NAMES[canonical], item: fullCanonical });
  } else {
    items.push({ '@type': 'ListItem', position: 2, name: CRUMB_NAMES[canonical], item: fullCanonical });
  }
  return pretty({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items });
}

function productLd(base: string, canonical: string, fullCanonical: string, description: string, ogSlug: string): string | null {
  const slug = PRODUCT_SLUGS[canonical];
  if (!slug) return null;
  const p = getProduct(slug);
  if (!p) return null;
  // V109 — the Product entity now carries the OFFICIAL product photographs
  // at their real on-site locations (the client-supplied single-cut pack
  // shots in /assets/images/client/, PNG + WebP) plus the factual spec
  // sheet as additionalProperty. No prices, ratings or certifications —
  // none exist in the locked data (lib/data.ts).
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    alternateName: p.descriptor,
    description,
    brand: { '@type': 'Brand', name: 'Gaurikrit' },
    manufacturer: { '@id': `${base}/#organization` },
    category: p.name,
    url: fullCanonical,
    image: [
      `${base}${p.officialImage}`,
      `${base}${p.officialImageWebp}`,
    ],
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Packaging', value: p.packagingShort },
      { '@type': 'PropertyValue', name: 'Colour', value: p.colour },
      { '@type': 'PropertyValue', name: 'Finish', value: p.finish },
      { '@type': 'PropertyValue', name: 'Drying time', value: p.dryingTime },
      { '@type': 'PropertyValue', name: 'Coverage', value: p.coverage },
      { '@type': 'PropertyValue', name: 'VOC', value: p.voc },
      { '@type': 'PropertyValue', name: 'Usage', value: p.usage },
    ],
  };
  return pretty(ld);
}

/** Render the full per-page <head> meta set (hoisted to <head> by React 19). */
export async function Meta({ title, description, canonical, ogImage }: PageMeta) {
  const base =
    (process.env.SITE_URL ? process.env.SITE_URL.replace(/\/$/, '') : '') ||
    (await requestBaseUrl()) ||
    'https://gaurikrit.com';
  const ogSlug = OG_NAMES[canonical] ?? 'home';
  const fullCanonical = base + canonical;
  const og = ogImage || `${base}/assets/social/og-${ogSlug}.jpg`;
  const ogAlt = `Gaurikrit — ${title}`;

  const crumb = breadcrumbLd(base, canonical, fullCanonical);
  const product = productLd(base, canonical, fullCanonical, description, ogSlug);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Gaurikrit Bio Products" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={og} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={og} />
      <meta name="twitter:image:alt" content={ogAlt} />
      <meta name="theme-color" content="#173F2B" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationLd(base) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteLd(base) }} />
      {crumb ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumb }} /> : null}
      {product ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: product }} /> : null}
    </>
  );
}
