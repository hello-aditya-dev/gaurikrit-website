/**
 * Gaurikrit Bio Products — Static HTML build script for GitHub Pages.
 *
 * Task ID: V12-FINISH
 *
 * Reads the PHP source in dist-hostinger/ and produces
 * a static HTML site in docs/ that can be deployed to
 * GitHub Pages (served from a subdirectory, so all paths are relative).
 *
 * V12 mirrors the finishing pass: the five-family section-background
 * rhythm, the shared typographic eight-benefit grid (the radial
 * ashta-laabh seal and the calculator wall-scene are RETIRED — their
 * partials deleted; only gaurikrit-cow-mark (logo fallback) and
 * field-botanicals (404 accent) remain), quiet catalogue plates for
 * product photography, and the calculator page as a single-column tool.
 * The eight benefits use the shared .benefits-grid classes from app.css
 * §18 on every page that shows them.
 *
 * V15 mirrors: the "Plan your quantity" calculator deep-link row on both
 * product detail pages (?paint=distemper / ?paint=emulsion), the
 * chapter-index contents block on why-prakritik, and the print-only
 * estimate sheet header (.calc-print-sheet) on the calculator page.
 *
 * V10 asset policy (supersedes V5):
 *   - zebu-study           → RETIRED from all pages (decorative cow
 *     illustration removed per art-direction pass; files kept on disk).
 *   - raw-material-study   → NEW in V10 (1344×768) — natural material
 *     texture. Home material statement + material step 01 + Why 01.
 *   - finished-surface-study → NEW in V10 (1344×768) — finished wall
 *     surface. Home material step 03 + Why 03.
 *   - interior-finish-study → NEW in V10 (1344×768) — Distemper chapter /
 *     detail plate wall-finish strip.
 *   - exterior-finish-study → NEW in V10 (1344×768) — Emulsion chapter /
 *     detail plate wall-finish strip.
 *   - colour-wall-study    → NEW in V10 (1344×768) — purpose-built wall
 *     elevation for the Colours of India SVG paint mask.
 *   - rural-landscape      → rural-landscape.webp/.jpg (1344×768)
 *   - architectural-elevation → REPLACED by business-context-study.webp/.jpg
 *     (1344×768) on For Business hero. architectural-elevation files are
 *     still copied to docs/assets/editorial/ for backward compatibility but
 *     are NOT referenced anywhere in V5.
 *   - interior-wall-study  → interior-wall-study.webp/.jpg (1344×768)
 *     (detail hero + calculator scene + about hero)
 *   - exterior-wall-study  → REPLACED by exterior-wall-study-v2.webp/.jpg
 *     (1344×768) (Emulsion detail hero). exterior-wall-study files are
 *     still copied to docs/assets/editorial/ for backward compatibility.
 *   - finished-wall-study  → V5 (1344×768) — retired from Home/Why step
 *     cards in V10 (replaced by finished-surface-study); file kept.
 *   - business-context-study → NEW in V5 (1344×768) — used on Home
 *     pathways, Why Prakritik Section 06 context, For Business hero.
 *   - prakritik-distemper-bucket → real product photo prakritik-distemper.jpg (490×621, complete bucket)
 *   - prakritik-emulsion-bucket  → real product photo prakritik-emulsion.jpg (450×621, complete bucket)
 *   - ashta-laabh-seal           → SVG KEPT (interactive radial seal)
 *   - calculator-wall-scene      → SVG KEPT (interactive wall scene, with photo bg)
 *   - gaurikrit-cow-mark          → SVG KEPT (logo fallback in header/footer + 404)
 *   - field-botanicals           → SVG KEPT (small 404 decorative accent)
 *   - calc-teaser wall SVG       → V5 inline SVG (wall + dimension lines)
 *
 * Static-specific adjustments:
 *   - Forms use mailto: placeholder action (no CSRF, no honeypot).
 *   - Calculator config: inline {"enabled":false} JSON.
 *   - Brochure: JS HEAD-fetch detection module (data-brochure-state="unknown"
 *     initially; both data-brochure-if-available and data-brochure-if-missing
 *     divs present; CSS shows available by default, swaps on missing state).
 *   - V5 paint-calculator: calc-helper hidden by default; an inline script
 *     watches [data-calc-result] for `hidden` removal and toggles .is-shown
 *     on the helper so the post-result CTA appears only after 4 steps are
 *     complete.
 *
 * Run with: `bun run build-static.mjs`
 */

import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync, rmSync, cpSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = join(__dirname, 'dist-hostinger');
const OUT = join(__dirname, 'docs');

// ============================================================
// 1. DATA — exact mirror of dist-hostinger/includes/data.php
// ============================================================

const SITE_URL = 'https://hello-aditya-dev.github.io/gaurikrit-website';

const COMPANY = {
    name: 'Gaurikrit',
    devanagari: 'गौरीकृत',
    legalName: 'Gaurikrit Bio Products (OPC) Private Limited',
    brandLine: 'Good for Nature. Good for Life.',
    mission: 'Transforming waste into wonder, one wall at a time.',
    hindiTagline: 'प्रकृति से, दीवारों तक.',
    headline: 'Walls that Breathe Sustainability',
    email: 'seva@gaurikrit.com',
    phones: ['+91 9999624446', '+91 9837638842'],
    gstin: '09AAMCG8400F1ZK',
    address: [
        'House No. 55',
        'Village Khuriyawali',
        'Post Arniya',
        'Khurja',
        'District Bulandshahr',
        'Uttar Pradesh – 203131',
        'India',
    ],
    siteUrl: SITE_URL,
    vision: 'To become a leading circular-economy company transforming natural and agricultural resources into sustainable products for homes, industries and communities.',
};

const PRODUCTS = [
    {
        id: 'prakritik-distemper',
        slug: 'prakritik-distemper',
        name: 'Prakritik Distemper Paint',
        descriptor: 'Eco-Friendly Cow Dung Paint',
        packaging: ['1 kg', '5 kg', '10 kg', '20 kg'],
        packagingShort: '1, 5, 10 & 20 kg',
        colour: 'White',
        finish: 'Matt',
        dryingTime: '4 hrs',
        coverage: '200 sq.ft.**',
        voc: 'Negligible',
        usage: 'Interior & Exterior',
        // V79: single-bucket cutout from the client's 2026-11-14 ZIP
        // (GBP Paint Bucket-4.png — blue Distemper, Khadi India branded).
        // Mirrors data.php. Replaces the stale gbp-paint-bucket-2 ref.
        officialImage: '/assets/images/client/prakritik-distemper-single-cut.png',
        officialImageWebp: '/assets/images/client/prakritik-distemper-single-cut.webp',
        officialImageW: 1269,
        officialImageH: 1240,
        image: 'prakritik-distemper',
        accent: 'indigo',
        route: '/products/prakritik-distemper/',
    },
    {
        id: 'prakritik-emulsion',
        slug: 'prakritik-emulsion',
        name: 'Prakritik Emulsion Paint',
        descriptor: 'Eco-Friendly Cow Dung Paint',
        packaging: ['1 litre', '4 litre', '10 litre', '20 litre'],
        packagingShort: '1, 4, 10 & 20 litre',
        colour: 'White',
        finish: 'Matt',
        dryingTime: '4 hrs',
        coverage: '300 sq.ft.**',
        voc: 'Negligible',
        usage: 'Interior & Exterior',
        // V79: single-bucket cutout from the client's 2026-11-14 ZIP
        // (GBP Paint Bucket-2.png — yellow-green Emulsion, Khadi India branded).
        // Mirrors data.php. Replaces the stale from-pair ref.
        officialImage: '/assets/images/client/prakritik-emulsion-single-cut.png',
        officialImageWebp: '/assets/images/client/prakritik-emulsion-single-cut.webp',
        officialImageW: 1122,
        officialImageH: 1402,
        image: 'prakritik-emulsion',
        accent: 'haldi',
        route: '/products/prakritik-emulsion/',
    },
];

const COVERAGE_DISCLAIMER =
    'Actual coverage may vary from mentioned coverage due to factors such as method, condition of application surface, roughness and porosity.';

const ASHTA_LAABH = [
    { name: 'Antibacterial', hindi: 'जीवाणुरोधी' },
    { name: 'Antifungal', hindi: 'कवकरोधी' },
    { name: 'Eco-Friendly', hindi: 'पर्यावरण-मित्र' },
    { name: 'Natural Thermal Insulator', hindi: 'प्राकृतिक ऊष्मीय इन्सुलेटर' },
    { name: 'Cost-Effective', hindi: 'किफ़ायती' },
    { name: 'Free from Heavy Metals', hindi: 'भारी धातुओं से मुक्त' },
    { name: 'Non-Toxic', hindi: 'गैर-विषाक्त' },
    { name: 'Odourless', hindi: 'गंधरहित' },
];

const COLOUR_STUDY = [
    { name: 'Haldi', hex: '#E3A51A', label: 'Turmeric' },
    { name: 'Mitti', hex: '#A86E4B', label: 'Earth' },
    { name: 'Neem', hex: '#748468', label: 'Leaf' },
    { name: 'Geru', hex: '#B65432', label: 'Ochre' },
    { name: 'Indigo', hex: '#365B67', label: 'Indigo' },
    { name: 'Chuna', hex: '#F4EFE2', label: 'Lime' },
];

const MATERIAL_JOURNEY = [
    { num: '01', title: 'Natural material', desc: 'Cow dung is the material inspiration.' },
    { num: '02', title: 'Prakritik Paint', desc: 'Available as Distemper and Emulsion.' },
    { num: '03', title: 'Finished wall', desc: 'Both are listed for interior and exterior use.' },
];

const PROJECT_PATHWAYS = [
    { title: 'Homeowners', desc: 'Explore Prakritik Paint for your space.' },
    { title: 'Architects & Builders', desc: 'Discuss product and project requirements.' },
    { title: 'Institutions / CSR', desc: 'Talk to Gaurikrit about institutional or sustainability-led projects.' },
    { title: 'Gaushalas / Partners', desc: 'Explore collaboration around cow-dung-based bio-products.' },
];

const INTEREST_OPTIONS = {
    general: 'General enquiry',
    'eco-paints': 'Eco-Paints',
    'prakritik-distemper': 'Prakritik Distemper',
    'prakritik-emulsion': 'Prakritik Emulsion',
    'gocast-logs': 'Cow-Dung Logs',
    'bio-coal-logs': 'Bio-Briquettes',
    'utility-products': 'Eco Utility Products',
    'bulk-project': 'Bulk / Project',
    'business-partnership': 'Business Partnership',
    'gaushala-collaboration': 'Gaushala Collaboration',
};

const PROJECT_TYPES = [
    'Residential',
    'Commercial',
    'Institutional',
    'CSR / NGO',
    'Gaushala Collaboration',
    'Eco-Paints',
    'Cow-Dung Logs',
    'Bio-Briquettes',
    'Eco Utility Products',
    'Distribution',
    'Sustainability Collaboration',
    'Other',
];

const FAQ = [
    { q: 'What products are available?', a: 'Prakritik Distemper Paint and Prakritik Emulsion Paint.' },
    { q: 'What is the finish?', a: 'Matt.' },
    { q: 'What is the drying time?', a: '4 hrs.' },
    { q: 'Can they be used indoors and outdoors?', a: 'The supplied product specifications list usage as Interior &amp; Exterior.' },
    { q: 'What pack sizes are available for Distemper?', a: '1 kg, 5 kg, 10 kg and 20 kg.' },
    { q: 'What pack sizes are available for Emulsion?', a: '1 litre, 4 litre, 10 litre and 20 litre.' },
    { q: 'What coverage is listed for Distemper?', a: '200 sq.ft.**' },
    { q: 'What coverage is listed for Emulsion?', a: '300 sq.ft.**' },
    { q: 'What is the listed V.O.C. information?', a: 'V.O.C.: Negligible.' },
];

const NAV = [
    { label: 'Home', href: '/' },
    { label: 'Our Story', href: '/about/' },
    { label: 'Products', href: '/products/' },
    { label: 'Sustainability', href: '/sustainability/' },
    { label: 'Contact', href: '/contact/' },
];

const NAV_UTILITIES = [
    { label: 'Painting Calculator', href: '/paint-calculator/' },
    { label: 'Downloads / Brochure', href: '/downloads/' },
];

const FAMILIES = [
    {
        num: '01', id: 'eco-paints', name: 'Eco-Paints',
        line: 'Healthy walls inspired by nature.',
        desc: 'Cow dung-based wall coatings in Distemper and Emulsion formats — the most developed family in the Gaurikrit ecosystem, documented with full product specifications.',
        status: 'Documented family',
        statusVariant: 'documented',
        themes: ['Eco-conscious formulation', 'Sustainable building applications', 'Natural-finish positioning'],
        href: '/products/#eco-paints',
    },
    {
        num: '02', id: 'gocast-logs', name: 'Cow-Dung Logs',
        line: 'Saving trees without changing traditions.',
        desc: 'A dense log format developed as an alternative to conventional wood — directed at ceremonial and traditional applications where wood has long been the default.',
        status: 'Development direction',
        statusVariant: 'development',
        themes: ['Alternative to conventional wood', 'Ceremonial applications', 'Forest-conservation direction'],
        href: '/products/#gocast-logs',
    },
    {
        num: '03', id: 'bio-coal-logs', name: 'Bio-Briquettes',
        line: 'Renewable energy from natural biomass.',
        desc: 'Biomass-based fuel logs — a renewable energy direction that explores how natural material streams can reduce reliance on fossil fuels.',
        status: 'Futureline · Not yet in production',
        statusVariant: 'futureline',
        themes: ['Biomass energy', 'Reduced fossil-fuel reliance direction', 'Sustainable fuel applications'],
        href: '/products/#bio-coal-logs',
    },
    {
        num: '04', id: 'utility-products', name: 'Eco Utility Products',
        line: 'Sustainable products for everyday living.',
        desc: 'Practical daily-use products from naturally derived materials — a plastic-reducing direction for homes, gardens and everyday routines.',
        status: 'Futureline · Not yet in production',
        statusVariant: 'futureline',
        themes: ['Plastic-reducing alternatives', 'Practical daily-use applications', 'Circular-economy solutions'],
        href: '/products/#utility-products',
    },
];

const CIRCULAR_STAGES = [
    { num: '01', name: 'Collection', desc: 'Natural and agricultural material streams are gathered.' },
    { num: '02', name: 'Processing', desc: 'The raw material is prepared and stabilised.' },
    { num: '03', name: 'Material Enhancement', desc: 'It is developed into useful working materials.' },
    { num: '04', name: 'Manufacturing', desc: 'Materials are formed into product families.' },
    { num: '05', name: 'Products', desc: 'Walls, energy and everyday-use applications.' },
    { num: '06', name: 'Environmental Impact', desc: 'Each use replaces a less sustainable alternative.' },
    { num: '07', name: 'Resource Regeneration', desc: 'The cycle renews — nothing goes to waste.' },
];

const IMPACT_AREAS = [
    { label: 'Trees', area: 'Resource conservation', desc: 'Reducing dependence on conventional resource-intensive alternatives.' },
    { label: 'Waste', area: 'Material reuse', desc: 'Creating useful applications for natural and agricultural material streams.' },
    { label: 'Energy', area: 'Alternative fuel', desc: 'Exploring renewable biomass-based fuel applications.' },
    { label: 'Carbon', area: 'Reduction direction', desc: 'Directional reduction of reliance on fossil-based materials.' },
    { label: 'Rural', area: 'Value creation', desc: 'Creating additional value around agricultural ecosystems.' },
];

const INNOVATION_AREAS = [
    { num: '01', name: 'Natural Coatings', desc: 'Wall coatings and finishes from naturally derived materials.' },
    { num: '02', name: 'Biomass Energy', desc: 'Fuel directions from natural biomass material streams.' },
    { num: '03', name: 'Bio-Composites', desc: 'Composite materials that carry natural fibres and minerals.' },
    { num: '04', name: 'Carbon Reduction Technologies', desc: 'Approaches that reduce reliance on fossil-based alternatives.' },
    { num: '05', name: 'Sustainable Building Materials', desc: 'Construction materials from renewable natural resources.' },
];

const APPLICATION_GROUPS = [
    {
        title: 'Buildings & Construction',
        items: [
            { name: 'Eco-Paints', href: '/products/#eco-paints', live: true },
            { name: 'Protective Coatings', href: null, live: false },
            { name: 'Decorative Finishes', href: null, live: false },
        ],
    },
    {
        title: 'Energy & Fuel',
        items: [
            { name: 'Bio-Briquettes', href: '/products/#bio-coal-logs', live: false },
            { name: 'Biomass Fuel Solutions', href: null, live: false },
        ],
    },
    {
        title: 'Traditional & Ritual Applications',
        items: [
            { name: 'Cow-Dung Logs', href: '/products/#gocast-logs', live: false },
            { name: 'Eco Cremation Solutions', href: null, live: false },
        ],
    },
    {
        title: 'Everyday Sustainable Living',
        items: [
            { name: 'Eco Utility Products', href: '/products/#utility-products', live: false },
            { name: 'Home & Garden Products', href: null, live: false },
            { name: 'Eco Lifestyle Solutions', href: null, live: false },
        ],
    },
];

const WHY_PRINCIPLES = [
    { num: '01', name: 'Nature-Led Innovation', desc: 'Products begin with a natural material, not a chemical substitute.' },
    { num: '02', name: 'Circular Thinking', desc: 'The same resource is designed to serve many applications.' },
    { num: '03', name: 'Environmental Responsibility', desc: 'Every direction replaces a less sustainable alternative.' },
    { num: '04', name: 'Rural Value Creation', desc: 'Value is created around agricultural ecosystems.' },
];

const PARTNER_AUDIENCES = [
    'Distributors',
    'Dealers',
    'Architects',
    'Contractors',
    'Institutions',
    'Industries',
    'Sustainability Partners',
];

// V90: footer hrefs aligned to includes/data.php $FOOTER_PRODUCTS — the
// semantic section anchors (#cow-dung-logs / #bio-briquettes) that footer.php
// already uses. The legacy alias spans (#gocast-logs / #bio-coal-logs) remain
// on the products page for old external links, but our own chrome now links
// to the real sections in BOTH builds.
const FOOTER_PRODUCTS = [
    { label: 'Eco-Paints', href: '/products/#eco-paints' },
    { label: 'Prakritik Distemper', href: '/products/prakritik-distemper/' },
    { label: 'Prakritik Emulsion', href: '/products/prakritik-emulsion/' },
    { label: 'Cow-Dung Logs', href: '/products/#cow-dung-logs' },
    { label: 'Bio-Briquettes', href: '/products/#bio-briquettes' },
    { label: 'Eco Utility Products', href: '/products/#utility-products' },
];

// V18 §54 — Products dropdown (desktop) + mobile menu sub-group.
const PRODUCTS_MENU = [
    { label: 'Product Ecosystem', href: '/products/', strong: true },
    { label: 'Eco-Paints', href: '/products/#eco-paints' },
    { label: 'Prakritik Distemper', href: '/products/prakritik-distemper/' },
    { label: 'Prakritik Emulsion', href: '/products/prakritik-emulsion/' },
    { label: 'Colours', href: '/colours/' },
    { label: 'Cow-Dung Logs', href: '/products/#cow-dung-logs' },
    { label: 'Bio-Briquettes', href: '/products/#bio-briquettes' },
    { label: 'Eco Utility Products', href: '/products/#utility-products' },
];

// V92 loading — homepage hero slides hoisted to module level so that BOTH
// the homepage body and renderHeader()'s <head> template read the same
// data: the first slide is the homepage LCP image and is preloaded with
// imagesrcset/imagesizes that mirror its <picture> AVIF source exactly.
// Mirrors the $HERO_SLIDES / $HERO_SIZES definitions in index.php.
const HOME_HERO_SLIDES = [
  {stem:'carousel-eco-paints',           widths:[640,960,1280,1920], w:1920, h:1080,
   label:'Eco-Paints',          sub:'Prakritik Paint family',
   alt:'Gaurikrit Prakritik Paint — eco-friendly cow dung paint, Distemper and Emulsion buckets with natural backdrop'},
  {stem:'carousel-bio-briquettes',       widths:[640,960,1280,1920], w:1920, h:1080,
   label:'Bio-Briquettes',      sub:'Futureline · Not yet in production',
   alt:'Gaurikrit Bio-Briquettes — a Futureline product direction shown in official Gaurikrit artwork; not yet in production'},
  {stem:'carousel-cow-dung-logs',        widths:[640,960,1280],      w:1672, h:941,
   label:'Cow-Dung Logs',       sub:'Development direction',
   alt:'Gaurikrit Cow-Dung Logs — a development direction shown in official Gaurikrit artwork'},
  {stem:'carousel-eco-utility-products', widths:[640,960,1280,1920], w:1920, h:1080,
   label:'Eco Utility Products', sub:'Futureline · Not yet in production',
   alt:'Gaurikrit Eco Utility Products — dhoop cups, cow-dung diyas, biodegradable plates and eco glasses shown in official Gaurikrit artwork; a Futureline product not yet in production'},
];
const HOME_HERO_SIZES = '(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)';

// V18 — Prakritik Paint shade catalogue (client-supplied, 2026-09-27
// batch). Names + codes EXACTLY as printed on the client shade cards;
// hex values are pixel-sampled approximations (ASSET_PROVENANCE.md).
const SHADE_SIGNATURE = [
    { code: 'GK-101', name: 'Ivory White', hex: '#F5EDE0' },
    { code: 'GK-102', name: 'Pearl Cream', hex: '#EFE4CE' },
    { code: 'GK-103', name: 'Sand Beige', hex: '#E0CDA5' },
    { code: 'GK-104', name: 'Mango Yellow', hex: '#F8AE03' },
    { code: 'GK-105', name: 'Turmeric Glow', hex: '#D58F18' },
    { code: 'GK-106', name: 'Earth Brown', hex: '#985A36' },
    { code: 'GK-107', name: 'Forest Green', hex: '#1E4825' },
    { code: 'GK-108', name: 'Neem Green', hex: '#6D9A57' },
    { code: 'GK-109', name: 'Sky Blue', hex: '#8BC3E7' },
    { code: 'GK-110', name: 'Ocean Blue', hex: '#024AA3' },
    { code: 'GK-111', name: 'Terracotta Sunset', hex: '#D14B1D' },
    { code: 'GK-112', name: 'Brick Red', hex: '#A3301E' },
];

const SHADE_PREMIUM_GROUPS = [
    { id: 'natural-neutrals', name: 'Natural Neutrals', shades: [
        { code: 'GK-201', name: 'Ivory White', hex: '#F5F0E6' },
        { code: 'GK-202', name: 'Pearl Cream', hex: '#EFE4CE' },
        { code: 'GK-203', name: 'Sand Beige', hex: '#E0CDA5' },
        { code: 'GK-204', name: 'Desert Dune', hex: '#D6B896' },
        { code: 'GK-205', name: 'Wheat Husk', hex: '#C9A87C' },
        { code: 'GK-206', name: 'Stone Mist', hex: '#B9AF9F' },
    ] },
    { id: 'sunshine', name: 'Sunshine Collection', shades: [
        { code: 'GK-207', name: 'Mango Yellow', hex: '#F8AE03' },
        { code: 'GK-208', name: 'Turmeric Glow', hex: '#D58F18' },
        { code: 'GK-209', name: 'Marigold Gold', hex: '#F69209' },
        { code: 'GK-210', name: 'Golden Harvest', hex: '#E8A00E' },
        { code: 'GK-211', name: 'Saffron Earth', hex: '#E05E04' },
        { code: 'GK-212', name: 'Honey Amber', hex: '#C97F1E' },
    ] },
    { id: 'nature-greens', name: 'Nature Greens', shades: [
        { code: 'GK-213', name: 'Forest Green', hex: '#1E4825' },
        { code: 'GK-214', name: 'Neem Green', hex: '#5E7945' },
        { code: 'GK-215', name: 'Tulsi Green', hex: '#6E9D46' },
        { code: 'GK-216', name: 'Bamboo Leaf', hex: '#7EA162' },
        { code: 'GK-217', name: 'Meadow Green', hex: '#8FBF77' },
        { code: 'GK-218', name: 'Olive Grove', hex: '#6A6A26' },
    ] },
    { id: 'sky-water', name: 'Sky & Water', shades: [
        { code: 'GK-219', name: 'Sky Blue', hex: '#8BC3E7' },
        { code: 'GK-220', name: 'Ocean Blue', hex: '#024AA3' },
        { code: 'GK-221', name: 'River Blue', hex: '#3988B4' },
        { code: 'GK-222', name: 'Monsoon Blue', hex: '#4F7BA5' },
        { code: 'GK-223', name: 'Morning Mist', hex: '#C5D5DF' },
        { code: 'GK-224', name: 'Lake Blue', hex: '#2399D9' },
    ] },
    { id: 'earth-heritage', name: 'Earth & Heritage', shades: [
        { code: 'GK-225', name: 'Earth Brown', hex: '#985A36' },
        { code: 'GK-226', name: 'Terracotta Sunset', hex: '#D14B1D' },
        { code: 'GK-227', name: 'Brick Red', hex: '#A3301E' },
        { code: 'GK-228', name: 'Cinnamon Clay', hex: '#B76C3E' },
        { code: 'GK-229', name: 'Rustic Ochre', hex: '#C18029' },
        { code: 'GK-230', name: 'Copper Rust', hex: '#9C4B22' },
    ] },
];

const NAV_PRODUCTS = [
    { label: 'Prakritik Distemper', href: '/products/prakritik-distemper/' },
    { label: 'Prakritik Emulsion', href: '/products/prakritik-emulsion/' },
    { label: 'View All Products', href: '/products/' },
];

function getProduct(slug) {
    return PRODUCTS.find((p) => p.slug === slug) || null;
}

// ============================================================
// 2. HELPERS
// ============================================================

/** HTML-escape a string for output (mirrors PHP e()). */
function e(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** sprintf-style %02d. */
function pad2(n) {
    return String(n).padStart(2, '0');
}

/**
 * Load a coded SVG illustration partial. Reads the .php file in
 * includes/illustrations/<name>.php, strips the PHP header (everything
 * up to and including the first `?>`), then replaces
 * `<?= htmlspecialchars($class, ENT_QUOTES) ?>` with the supplied
 * class attribute value (HTML-escaped).
 *
 * V4: only used for ashta-laabh-seal, calculator-wall-scene,
 * gaurikrit-cow-mark, field-botanicals.
 */
function loadSvg(name, className = '') {
    const file = join(SRC, 'includes/illustrations', `${name}.php`);
    if (!existsSync(file)) return '';
    const raw = readFileSync(file, 'utf8');
    const closeIdx = raw.indexOf('?>');
    if (closeIdx === -1) return raw;
    let svg = raw.slice(closeIdx + 2);
    svg = svg.replace(/<\?=\s*htmlspecialchars\(\$class,\s*ENT_QUOTES\)\s*\?>/g, e(className));
    return svg.trim();
}

/**
 * Build a <picture> tag with WebP source + JPEG fallback for editorial
 * artwork. V4 standard image integration pattern.
 *
 *   pic('/assets/editorial/raw-material-study.webp', '/assets/editorial/raw-material-study.jpg',
 *       'Raw lime-plastered wall surface', 1344, 768, depth,
 *       'class="editorial-image"')
 *
 * Default loading is "lazy" + decoding="async". For eager/above-the-fold
 * images, pass extra containing `loading="eager" fetchpriority="high"` —
 * the helper places extra BEFORE the default loading attribute so the
 * browser's first-attribute-wins rule applies the override.
 */
function pic(absWebpPath, absJpgPath, alt, w, h, depth, extra = '') {
    const webp = assetUrl(absWebpPath, depth);
    const jpg = assetUrl(absJpgPath, depth);
    return `<picture><source type="image/webp" srcset="${webp}"><img ${extra} src="${jpg}" alt="${e(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></picture>`;
}

/** V19 image system — responsive ladder helper for the ecosystem
 *  derivative set (AVIF first, WebP fallback, JPEG <img>). Mirrors the
 *  PHP eco_srcset()/eco_srcset_webp() helpers in includes/helpers.php. */
function ecoSrcset(stem, widths, depth) {
    return widths.map((w) => `${assetUrl(`/assets/images/ecosystem/${stem}-${w}.avif`, depth)} ${w}w`).join(', ');
}
function ecoSrcsetWebp(stem, widths, depth) {
    return widths.map((w) => `${assetUrl(`/assets/images/ecosystem/${stem}-${w}.webp`, depth)} ${w}w`).join(', ');
}
function ecoPic(stem, widths, sizes, fallbackW, w, h, alt, depth, extra = '') {
    // If the caller passed a loading= attribute in extra (e.g. loading="eager"),
    // do not also emit loading="lazy" — duplicate attributes are invalid HTML.
    const loadingAttr = /\bloading=/.test(extra) ? '' : ' loading="lazy"';
    return `<picture><source type="image/avif" srcset="${ecoSrcset(stem, widths, depth)}" sizes="${sizes}"><source type="image/webp" srcset="${ecoSrcsetWebp(stem, widths, depth)}" sizes="${sizes}"><img ${extra} src="${assetUrl(`/assets/images/ecosystem/${stem}-${fallbackW}.jpg`, depth)}" alt="${e(alt)}" width="${w}" height="${h}"${loadingAttr} decoding="async"></picture>`;
}

/**
 * Convert an absolute site path (e.g. '/products/') to a relative
 * path from the current page's depth.
 *   depth 0 (docs/index.html)  -> './products/'
 *   depth 1 (docs/about/...)   -> '../products/'
 *   depth 2 (docs/products/prakritik-distemper/...) -> '../../products/'
 */
function relUrl(absolutePath, depth) {
    const stripped = absolutePath.replace(/^\//, '');
    const prefix = depth === 0 ? './' : '../'.repeat(depth);
    return prefix + stripped;
}

/** Asset paths — same logic as relUrl but explicit. */
function assetUrl(absoluteAssetPath, depth) {
    return relUrl(absoluteAssetPath, depth);
}

// ============================================================
// 3. HEADER + FOOTER (mirror includes/header.php and footer.php)
// ============================================================

function renderHeader(pageMeta, depth) {
    const title = e(pageMeta.title);
    const desc = e(pageMeta.description);
    const fullCanonical = SITE_URL.replace(/\/$/, '') + pageMeta.canonical;
    const socialSlug = ({'/':'home','/products/':'products',
        '/products/prakritik-distemper/':'distemper',
        '/products/prakritik-emulsion/':'emulsion',
        '/why-prakritik/':'why-prakritik','/about/':'about',
        '/sustainability/':'sustainability','/sustainability/':'innovation',
        '/contact/':'for-business','/paint-calculator/':'calculator',
        '/downloads/':'downloads','/contact/':'contact',
        '/colours/':'colours'})[pageMeta.canonical] || 'home';
    const ogImage = SITE_URL.replace(/\/$/, '') + '/assets/social/og-' + socialSlug + '.jpg';
    const ogAlt = 'Gaurikrit — ' + pageMeta.title;

    const addr = COMPANY.address;
    const streetAddress = addr.slice(0, 3).filter(Boolean).join(', ');

    const ld = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        alternateName: COMPANY.devanagari,
        url: SITE_URL,
        email: COMPANY.email,
        telephone: COMPANY.phones,
        vatID: COMPANY.gstin,
        address: {
            '@type': 'PostalAddress',
            streetAddress,
            addressLocality: addr[3] || 'Khurja',
            addressRegion: addr[4] || 'Uttar Pradesh',
            postalCode: '203131',
            addressCountry: 'IN',
        },
    };

    // ---- V14: BreadcrumbList JSON-LD (every page except home). Mirrors the
    // visible breadcrumb; product detail pages include the Products level. ----
    const crumbNames = {
        '/products/': 'Products',
        '/products/prakritik-distemper/': 'Prakritik Distemper Paint',
        '/products/prakritik-emulsion/': 'Prakritik Emulsion Paint',
        '/why-prakritik/': 'Why Prakritik',
        '/about/': 'Our Story',
        '/sustainability/': 'Sustainability',
        '/sustainability/': 'Innovation',
        '/contact/': 'Partners',
        '/paint-calculator/': 'Paint Calculator',
        '/downloads/': 'Downloads',
        '/contact/': 'Contact',
        '/colours/': 'Colours',
    };
    let ldExtra = '';
    if (pageMeta.canonical !== '/' && crumbNames[pageMeta.canonical]) {
        const items = [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL.replace(/\/$/, '') + '/' },
        ];
        if (pageMeta.canonical.indexOf('/products/prakritik-') === 0) {
            items.push({ '@type': 'ListItem', position: 2, name: 'Products', item: SITE_URL.replace(/\/$/, '') + '/products/' });
            items.push({ '@type': 'ListItem', position: 3, name: crumbNames[pageMeta.canonical], item: fullCanonical });
        } else {
            items.push({ '@type': 'ListItem', position: 2, name: crumbNames[pageMeta.canonical], item: fullCanonical });
        }
        ldExtra += `
    <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items }, null, 2)}
    </script>`;
    }

    // ---- V14: Product JSON-LD on the two product detail pages. Factual
    // fields only (no offers/price/rating — those would be fabricated). ----
    const productSlugs = {
        '/products/prakritik-distemper/': 'prakritik-distemper',
        '/products/prakritik-emulsion/': 'prakritik-emulsion',
    };
    if (productSlugs[pageMeta.canonical]) {
        const p = getProduct(productSlugs[pageMeta.canonical]);
        if (p) {
            const ldProduct = {
                '@context': 'https://schema.org',
                '@type': 'Product',
                name: p.name,
                description: pageMeta.description,
                brand: { '@type': 'Brand', name: 'Gaurikrit' },
                category: p.name,
                url: fullCanonical,
                image: SITE_URL.replace(/\/$/, '') + '/assets/social/og-' + socialSlug + '.jpg',
            };
            ldExtra += `
    <script type="application/ld+json">
${JSON.stringify(ldProduct, null, 2)}
    </script>`;
        }
    }

    const cssHref = assetUrl('/assets/css/app.css', depth) + '?v=static';
    const brandMarkHref = assetUrl('/assets/brand/gaurikrit-logo-mark.png', depth);
    const faviconHref = assetUrl('/favicon.ico', depth);
    // V18 §54: Products becomes a dropdown (real routes/anchors only).
    const navLinks = NAV.map((link) => {
        if (link.label === 'Products') {
            const menuLinks = PRODUCTS_MENU.map(
                (item) =>
                    `                            <a href="${relUrl(item.href, depth)}" class="nav-menu__link${item.strong ? ' nav-menu__link--strong' : ''}">${e(item.label)}</a>`,
            ).join('\n');
            return `                    <div class="site-nav__item" data-nav-menu>
                        <button type="button" class="site-nav__link site-nav__link--parent"
                                data-nav-link="${e(link.href)}"
                                aria-expanded="false" aria-haspopup="true" aria-controls="nav-products-menu">
                            Products
                            <svg class="site-nav__chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5"/></svg>
                        </button>
                        <div class="nav-menu" id="nav-products-menu" hidden>
${menuLinks}
                        </div>
                    </div>`;
        }
        return `        <a href="${relUrl(link.href, depth)}" class="site-nav__link" data-nav-link="${e(link.href)}">${e(link.label)}</a>`;
    }).join('\n');

    // V18 §54: the mobile menu gains the Products sub-group.
    const mobileLinks = NAV.map((link) => {
        const base = `                <a href="${relUrl(link.href, depth)}" class="mobile-menu__link" data-nav-link="${e(link.href)}">${e(link.label)}<span class="mobile-menu__arrow">→</span></a>`;
        if (link.label !== 'Products') return base;
        const subLinks = PRODUCTS_MENU.map(
            (item) => `                          <a href="${relUrl(item.href, depth)}" class="mobile-menu__sub-link">${e(item.label)}</a>`,
        ).join('\n');
        return `${base}
                      <div class="mobile-menu__sub">
${subLinks}
                      </div>`;
    }).join('\n');

    const utilityLinks = NAV_UTILITIES.map(
        (link) =>
            `                    <a href="${relUrl(link.href, depth)}" class="mobile-menu__utility-link">${e(link.label)}</a>`,
    ).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="${faviconHref}" sizes="any">
    <link rel="icon" href="${assetUrl('/favicon-32x32.png', depth)}" type="image/png" sizes="32x32">
    <link rel="icon" href="${assetUrl('/favicon-16x16.png', depth)}" type="image/png" sizes="16x16">
    <link rel="apple-touch-icon" href="${assetUrl('/apple-touch-icon.png', depth)}">
    <link rel="manifest" href="${assetUrl('/site.webmanifest', depth)}">
    <title>${title}</title>
    <meta name="description" content="${desc}">
    <link rel="canonical" href="${e(fullCanonical)}">
    <meta name="robots" content="noindex, nofollow">
    <meta name="theme-color" content="#173F2B">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${e(fullCanonical)}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Gaurikrit Bio Products">
    <meta property="og:image" content="${e(ogImage)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${e(ogAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${desc}">
    <meta name="twitter:image" content="${e(ogImage)}">
    <meta name="twitter:image:alt" content="${e(ogAlt)}">
    <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
    </script>${ldExtra}

    <!-- V92 loading: fonts and (on the homepage) the LCP hero image start
         downloading immediately, in parallel with app.css, instead of
         being discovered only after the CSS is parsed. Font URLs match
         the unversioned url() inside app.css exactly (no ?v=) so the
         preloads are reused, never downloaded twice. -->
    <link rel="preload" href="${assetUrl('/assets/fonts/manrope-latin.woff2', depth)}" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="${assetUrl('/assets/fonts/newsreader-latin.woff2', depth)}" as="font" type="font/woff2" crossorigin>${pageMeta.canonical === '/' ? `
    <link rel="preload" as="image" fetchpriority="high"
          imagesrcset="${ecoSrcset(HOME_HERO_SLIDES[0].stem, HOME_HERO_SLIDES[0].widths, depth)}"
          imagesizes="${HOME_HERO_SIZES}">` : ''}
    <link rel="stylesheet" href="${cssHref}">
</head>
<body class="page-${e(pageMeta.pageClass)}">
    <a href="#main" class="skip-link">Skip to content</a>

    <!-- ===== Site header ===== -->
    <header class="site-header" id="site-header" data-scrolled="false">
        <div class="container site-header__inner">
            <a href="${relUrl('/', depth)}" class="brand" aria-label="Gaurikrit home">
                <span class="brand__mark" data-official-image="${brandMarkHref}">
                    <img class="brand__official" src="${brandMarkHref}" alt="Gaurikrit" width="36" height="36">
                    <span class="brand__fallback">${loadSvg('gaurikrit-cow-mark', 'brand__mark-svg')}</span>
                </span>
                <span class="brand__text">
                    <span class="brand__name">Gaurikrit</span>
                    <span class="brand__sub">Bio Products</span>
                </span>
            </a>

            <nav class="site-nav" aria-label="Primary" data-spy>
${navLinks}
            </nav>

            <div class="site-header__actions">
                <a href="${relUrl('/contact/', depth)}" class="btn btn--primary btn--sm site-header__cta">Talk to Us</a>
                <button class="menu-toggle" aria-label="Open menu" data-menu-toggle aria-expanded="false">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
                </button>
            </div>
        </div>
    </header>

    <!-- Mobile menu sheet -->
    <div class="mobile-menu" data-mobile-menu hidden>
        <div class="mobile-menu__panel">
            <div class="mobile-menu__head">
                <span class="mobile-menu__title">Menu</span>
                <button class="mobile-menu__close" aria-label="Close menu" data-menu-close>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
            </div>
            <nav class="mobile-menu__nav" aria-label="Mobile">
${mobileLinks}
            </nav>
            <!-- V16 §46: secondary utilities near the bottom of the menu. -->
            <div class="mobile-menu__utilities">
                <p class="mobile-menu__utilities-label">Tools</p>
${utilityLinks}
            </div>
            <div class="mobile-menu__foot">
                <a href="${relUrl('/contact/', depth)}" class="btn btn--primary btn--block">Talk to Us</a>
            </div>
        </div>
    </div>

    <main id="main" class="site-main">
`;
}

function renderFooter(depth) {
    const phones = COMPANY.phones;
    const phoneLinks = phones
        .map(
            (phone) =>
                `                <p class="site-footer__contact-line"><a href="tel:${e(phone.replace(/ /g, ''))}">${e(phone)}</a></p>`,
        )
        .join('\n');
    const phoneIconLinks = phones
        .map(
            (phone) =>
                `                    <a class="site-footer__social-link" href="tel:${e(phone.replace(/ /g, ''))}" aria-label="Call ${e(phone)}" title="Call ${e(phone)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>`,
        )
        .join('\n');
    const socialRow = `                <div class="site-footer__social" aria-label="Connect with Gaurikrit">
                    <a class="site-footer__social-link" href="mailto:${e(COMPANY.email)}" aria-label="Email Gaurikrit" title="Email ${e(COMPANY.email)}">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </a>
${phoneIconLinks}
                </div>`;
    const productLinks = FOOTER_PRODUCTS.map(
        (link) => `                <a href="${relUrl(link.href, depth)}">${e(link.label)}</a>`,
    ).join('\n');

    const year = new Date().getFullYear();
    const cowMarkSvg = loadSvg('gaurikrit-cow-mark', 'brand__mark-svg');
    const brandMarkHref = assetUrl('/assets/brand/gaurikrit-logo-mark.png', depth);
    const jsBase = assetUrl('/assets/js/', depth);

    return `    </main>

    <!-- ===== Site footer ===== -->
    <footer class="site-footer" id="footer">
        <div class="container site-footer__main">
            <div class="site-footer__brand">
                <a href="${relUrl('/', depth)}" class="brand brand--footer">
                    <span class="brand__mark" data-official-image="${brandMarkHref}">
                        <img class="brand__official" src="${brandMarkHref}" alt="Gaurikrit" width="36" height="36">
                        <span class="brand__fallback">${cowMarkSvg}</span>
                    </span>
                    <span class="brand__name">Gaurikrit</span>
                </a>
                <p class="site-footer__brandline">${e(COMPANY.brandLine)}</p>
                <p class="site-footer__legal-name">${e(COMPANY.address.slice(3, 6).join(', '))}</p>
            </div>
            <nav class="site-footer__col site-footer__col--company" aria-label="Company">
                <h4 class="site-footer__heading">Company</h4>
                <a href="${relUrl('/', depth)}">Home</a>
                <a href="${relUrl('/about/', depth)}">Our Story</a>
                <a href="${relUrl('/colours/', depth)}">Colours</a>
                <a href="${relUrl('/sustainability/', depth)}">Sustainability</a>
                <a href="${relUrl('/sustainability/', depth)}">Innovation</a>
            </nav>
            <nav class="site-footer__col" aria-label="Products">
                <h4 class="site-footer__heading">Products</h4>
${productLinks}
            </nav>
            <nav class="site-footer__col site-footer__col--work" aria-label="Work with us">
                <h4 class="site-footer__heading">Work With Us</h4>
                <a href="${relUrl('/contact/', depth)}">Partners</a>
                <a href="${relUrl('/paint-calculator/', depth)}">Painting Calculator</a>
                <a href="${relUrl('/downloads/', depth)}">Downloads</a>
                <a href="${relUrl('/contact/', depth)}">Contact</a>
            </nav>
            <div class="site-footer__col site-footer__col--contact">
                <h4 class="site-footer__heading">Contact</h4>
                <p class="site-footer__contact-line">
                    <a href="mailto:${e(COMPANY.email)}">${e(COMPANY.email)}</a>
                </p>
${phoneLinks}
${socialRow}
            </div>
        </div>

        <div class="site-footer__bottom">
            <div class="container site-footer__bottom-inner">
                <p>© ${year} ${e(COMPANY.legalName)}. GSTIN: ${e(COMPANY.gstin)}.</p>
                <p class="site-footer__bottom-deva" lang="hi" aria-label="Prakriti se, deewaron tak">${e(COMPANY.hindiTagline)}</p>
            </div>
        </div>
    </footer>

    <!-- Back-to-top -->
    <button class="back-to-top" data-back-to-top aria-label="Back to top" hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
    </button>

    <!-- Toast region -->
    <div class="toast-region" data-toast-region aria-live="polite" aria-atomic="true"></div>

    <!--
      Module scripts. Order matters: each module registers
      window.GaurikritApp.<Name> = { init: fn, ... } and app.js
      (loaded last) calls .init() on each.

      V92 loading: every script carries defer — downloads start earlier,
      execution keeps the same order and only happens after the DOM is
      fully parsed (mirrors the PHP footer).
    -->
    <script src="${jsBase}navigation.js?v=static" defer></script>
    <script src="${jsBase}animations.js?v=static" defer></script>
    <script src="${jsBase}hero-carousel.js?v=static" defer></script>
    <script src="${jsBase}colour-study.js?v=static" defer></script>
    <script src="${jsBase}forms.js?v=static" defer></script>
    <script src="${jsBase}calculator.js?v=static" defer></script>
    <script src="${jsBase}story.js?v=static" defer></script>
    <script src="${jsBase}app.js?v=static" defer></script>
</body>
</html>
`;
}

/** Wrap a page body in a full HTML document. */
function generatePage(pageMeta, depth, bodyContent) {
    return renderHeader(pageMeta, depth) + bodyContent + renderFooter(depth);
}

// ============================================================
// 4. PAGE BODIES — one function per route.
//    Each function returns the inline <style> + section HTML as a
//    single string (mirrors the V4 PHP pages exactly).
// ============================================================

// ---- Homepage (index.html) — V4 ----
function homeBody(depth) {
    // V22 — the four stages share one image system. flow-cow-dung (3:2),
    // flow-processing (1:1), flow-portfolio (2:3 portrait, poster frame)
    // and flow-impact (1:1).
    const STAGE_SIZES = '(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)';
    // V81: client — "this image needs to be change": Stage 01 now uses the
    // client-supplied Cow-Dung pile-1 photograph (rawmat-tree stem).
    const stageCowDung = ecoPic('rawmat-tree', [640, 960], STAGE_SIZES, 960, 960, 960, 'A cow-dung pile at a rural homestead with a Gir cow nearby &mdash; the natural material starting point for every Gaurikrit direction', depth);
    const stageProcessing = ecoPic('flow-processing', [640, 960], STAGE_SIZES, 960, 960, 960, 'Conceptual visual of natural-waste processing — biomass handling and material development', depth);
    const stageImpact = ecoPic('flow-impact', [640, 960], STAGE_SIZES, 960, 960, 960, 'Earth encircled by a leaf recycling symbol — a circular-economy direction', depth);

    const familiesMarkup = FAMILIES.map((family) => {
        // V40 (2026-11-14 pack): Eco-Paints and Cow-Dung Logs family cards
        // now use the ACTUAL product images sourced exclusively from the
        // GAURIKRIT_Full_Asset_Pack_2026-11-14 ZIP — distinct from the
        // preceding hero carousel (carousel-* artworks) and the 4-stage
        // flow (flow-* stems). Eco-Paints → GBP Paint Bucket (1536×1024);
        // Cow-Dung Logs → GBP Cow-Dung Logs (1024×1024). Bio-Briquettes
        // and Eco Utility keep the carousel artworks (Futureline, not yet
        // in production). Client terminology: "Cow-Dung Logs" (formerly
        // GoCast Logs) and "Bio-Briquettes" (formerly Bio-Coal Logs).
        const mediaSpec = {
            'eco-paints':       { stem: 'gbp-paint-bucket', alt: 'Prakritik Distemper and Emulsion paint packs — the actual Eco-Paints product from the 2026-11-14 client asset pack', widths: [640, 960, 1280, 1536], fb: 1536, w: 1536, h: 1024 },
            'gocast-logs':      { stem: 'homepage-cow-dung-logs', alt: 'Gaurikrit Cow-Dung Logs — premium biomass fuel. Development direction.', widths: [640, 960], fb: 960, w: 960, h: 540 },
            'bio-coal-logs':    { stem: 'carousel-bio-briquettes', alt: 'Gaurikrit Bio-Briquettes — A Futureline product direction, not yet in production.', widths: [640, 960, 1280, 1920], fb: 1920, w: 1920, h: 1080 },
            'utility-products': { stem: 'carousel-eco-utility-products', alt: 'Gaurikrit Eco Utility Products — A Futureline product direction, not yet in production.', widths: [640, 960, 1280, 1920], fb: 1920, w: 1920, h: 1080 },
        };
        const spec = mediaSpec[family.id];
        const media = `            <figure class="family__media family__media--photo">
                ${ecoPic(spec.stem, spec.widths, '(min-width: 768px) 45vw, calc(100vw - 2.5rem)', spec.fb, spec.w, spec.h, spec.alt, depth)}
            </figure>`;
        const themes = family.themes.map((t) => `              <li>${e(t)}</li>`).join('\n');
        const variant = family.statusVariant || (family.status === 'Documented family' ? 'documented' : 'development');
        const statusClass = variant === 'documented' ? '' : (variant === 'futureline' ? ' family__status--futureline' : ' family__status--direction');
        return `        <article class="family" id="family-${e(family.id)}">
${media}

          <div class="family__head">
            <span class="family__num" aria-hidden="true">${e(family.num)}</span>
            <h3 class="family__name">${e(family.name)}</h3>
          </div>
          <p class="family__line">${e(family.line)}</p>
          <p class="family__desc">${e(family.desc)}</p>
          <p class="family__meta">
            <span class="family__status${statusClass}"${variant === 'futureline' ? ' title="Futureline product — not yet in production"' : ''}>
              ${e(family.status)}
            </span>
          </p>
          <ul class="family__themes">
${themes}
          </ul>
          <a class="family__cta" href="${relUrl(family.href, depth)}">
            Explore ${e(family.name)} <span aria-hidden="true">→</span>
          </a>
        </article>`;
    }).join('\n');

    const circularStages = CIRCULAR_STAGES.map((stage) => `          <li class="stage">
            <span class="stage__num">${e(stage.num)}</span>
            <h3 class="stage__name">${e(stage.name)}</h3>
            <p class="stage__desc">${e(stage.desc)}</p>
          </li>`).join('\n');

    const appGroups = APPLICATION_GROUPS.map((group) => {
        const items = group.items.map((item) => {
            const cls = item.live ? ' app-group__item--live' : ' app-group__item--direction';
            const name = item.href
                ? `<a href="${relUrl(item.href, depth)}">${e(item.name)}</a>`
                : `<span>${e(item.name)}</span>`;
            return `            <li class="app-group__item${cls}">
              ${name}
              <span class="app-group__item-tag">${item.live ? 'Family' : 'Direction'}</span>
            </li>`;
        }).join('\n');
        return `        <div class="app-group">
          <h3 class="app-group__title">${e(group.title)}</h3>
          <ul class="app-group__list">
${items}
          </ul>
        </div>`;
    }).join('\n');

    const principles = WHY_PRINCIPLES.map((p) => `        <div class="principle">
          <span class="principle__num" aria-hidden="true">${e(p.num)}</span>
          <h3 class="principle__name">${e(p.name)}</h3>
          <p class="principle__desc">${e(p.desc)}</p>
        </div>`).join('\n');

    const impactRows = IMPACT_AREAS.map((area) => `        <div class="impact-row">
          <span class="impact-row__label">${e(area.label)}</span>
          <span class="impact-row__area">${e(area.area)}</span>
          <p class="impact-row__desc">${e(area.desc)}</p>
        </div>`).join('\n');

    const focusRows = INNOVATION_AREAS.map((focus) => `          <div class="focus-row">
            <span class="focus-row__num" aria-hidden="true">${e(focus.num)}</span>
            <h3 class="focus-row__name">${e(focus.name)}</h3>
            <p class="focus-row__desc">${e(focus.desc)}</p>
          </div>`).join('\n');

    const audienceItems = PARTNER_AUDIENCES.map((a) => `        <li class="partner-strip__item">${e(a)}</li>`).join('\n');

    // V22 — hero transitioning product showcase. Four final client-selected
    // landscape artworks (originals dated 2026-10-29, in
    // source-assets/client-originals/2026-10-29-update/Gaurikrit_Final_4_Carousel_Images/).
    // Derived responsive ladders live in
    // assets/images/ecosystem/carousel-<slug>-<W>.{avif,webp,jpg} and are
    // emitted through the same ecoSrcset()/ecoSrcsetWebp() helpers as the
    // rest of the V19 image system. Widths are the ACTUAL pixel widths
    // (truthful srcset w-descriptors). Slide order: Eco-Paints,
    // Bio-Briquettes, Cow-Dung Logs, Eco Utility Products.
    // V92 loading: the slide data itself lives in the module-level
    // HOME_HERO_SLIDES / HOME_HERO_SIZES constants so renderHeader() can
    // build the matching LCP <link rel="preload"> from the same source.
    const HERO_SLIDES = HOME_HERO_SLIDES;
    const HERO_SIZES = HOME_HERO_SIZES;
    const heroSlides = HERO_SLIDES.map((s, i) => {
      const isActive = i === 0;
      const largest = s.widths[s.widths.length - 1];
      return `              <figure class="hero-showcase__slide" role="group"
                      aria-label="Slide ${i + 1} of ${HERO_SLIDES.length}: ${e(s.label)}"
                      aria-hidden="${isActive ? 'false' : 'true'}"
                      data-slide="${i}"
                      data-label="${e(s.label)}"
                      data-sub="${e(s.sub)}">
                <picture>
                  <source type="image/avif"
                          srcset="${ecoSrcset(s.stem, s.widths, depth)}"
                          sizes="${HERO_SIZES}">
                  <source type="image/webp"
                          srcset="${ecoSrcsetWebp(s.stem, s.widths, depth)}"
                          sizes="${HERO_SIZES}">
                  <img src="${assetUrl('/assets/images/ecosystem/' + s.stem + '-' + largest + '.jpg', depth)}"
                       alt="${e(s.alt)}"
                       width="${s.w}" height="${s.h}"
                       ${isActive ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}
                       decoding="async">
                </picture>
              </figure>`;
    }).join('\n');
    const heroDots = HERO_SLIDES.map((s, i) => `              <button type="button" class="hero-showcase__dot" role="tab"
                      aria-selected="${i === 0 ? 'true' : 'false'}"
                      aria-label="Show ${e(s.label)}"
                      data-dot="${i}"></button>`).join('\n');

    return `<style>
  /* ===== 01. HERO — story lockup 5 / one composed photograph 7 ===== */
  .hero { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1.5rem; }
  @media (min-width: 1024px) {
    .hero { display: flex; align-items: center;
            padding-top: calc(var(--header-h) + 2rem); padding-bottom: 2rem; }
  }
  .hero__grid { align-items: center; position: relative; }
  @media (min-width: 1200px) {
    .hero__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(2rem, 4vw, 4rem); }
  }
  @media (min-width: 900px) and (max-width: 1199px) {
    .hero__grid { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: clamp(1.5rem, 3vw, 3rem); }
  }
  @media (max-width: 899px) {
    .hero__grid { grid-template-columns: minmax(0, 1fr); }
    .hero__visual { order: 5; }
  }
  .hero__eyebrow-chip { margin-bottom: 0.875rem; }
  /* V21 — brand descriptor lockup: company name + secondary descriptor line */
  .hero__brand-lockup { display: flex; flex-direction: column; gap: 0.0625rem; margin-bottom: 0.875rem; }
  .hero__brand-name { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--forest); }
  .hero__brand-desc { font-size: 0.5625rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fg-muted); }
  .hero__strapline { margin-top: 1.25rem; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.04em; color: var(--forest); font-style: italic; }

  /* V48: hero title font-size now standardized in app.css — removed page-local override */
  .hero__body { max-width: 40rem; }
  .hero__ctas { margin-top: 2.25rem; }

  /* V22 — transitioning product showcase. One stable 16/9 frame (no
     layout shift) matching the client's four ~16:9 landscape artworks.
     object-fit:contain keeps every label, pack and claim fully visible
     (no cropping of factual identity). Captions + dots + arrows sit
     below the frame. Autoplay/pause/keyboard/reduced-motion behaviour
     is in assets/js/hero-carousel.js. */
  .hero-showcase { position: relative; }
  .hero-showcase__frame {
    position: relative;
    aspect-ratio: 16 / 9;
    background: var(--paper-warm);
    border: 1px solid var(--border);
    border-radius: 0.25rem;
    box-shadow: 0 1px 2px rgba(32,30,25,0.06), 0 10px 28px -14px rgba(32,30,25,0.18);
    overflow: hidden;
  }
  .hero-showcase__track { position: absolute; inset: 0; }
  .hero-showcase__slide {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    margin: 0; padding: clamp(0.875rem, 2.2vw, 1.75rem);
    box-sizing: border-box;
    opacity: 0; visibility: hidden;
    transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1), visibility 0s linear 0.9s;
    pointer-events: none;
  }
  .hero-showcase__slide[aria-hidden="false"] {
    opacity: 1; visibility: visible;
    transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1), visibility 0s;
    pointer-events: auto;
  }
  /* V21 — bulletproof contain: picture fills the slide content box (definite
     height via inset:0 + box-sizing), img uses object-fit:contain so every
     poster — landscape, square or portrait — is shown in full without
     clipping packaging or labels. */
  .hero-showcase__slide picture {
    display: flex; align-items: center; justify-content: center;
    width: 100%; height: 100%; max-width: 100%; max-height: 100%;
    margin: 0;
  }
  .hero-showcase__slide img {
    display: block;
    max-width: 100%; max-height: 100%;
    width: auto; height: auto;
    object-fit: contain; object-position: center;
    border-radius: 0.125rem;
  }
  .hero-showcase__controls {
    display: flex; align-items: center; justify-content: space-between;
    gap: 0.75rem 1.25rem; margin-top: 1rem; flex-wrap: wrap;
    position: relative;
  }
  /* V26: dots optically centred under the frame on desktop */
  @media (min-width: 561px) {
    .hero-showcase__dots { position: absolute; left: 50%; transform: translateX(-50%); }
  }
  .hero-showcase__caption { display: flex; flex-direction: column; gap: 0.0625rem; min-width: 0; }
  .hero-showcase__label {
    font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--forest);
  }
  .hero-showcase__sub {
    font-size: 0.75rem; font-weight: 500; letter-spacing: 0.02em;
    color: var(--fg-muted);
  }
  .hero-showcase__dots { display: flex; gap: 0.4375rem; align-items: center; }
  .hero-showcase__dot {
    width: 1.5rem; height: 0.5rem; padding: 0; margin: 0; border: 0;
    border-radius: 999px; background: var(--border-strong);
    transform: scaleX(0.34); transform-origin: center; /* V26: transform, not width — and a larger touch target */
    cursor: pointer; appearance: none; -webkit-appearance: none;
    transition: background 0.3s ease, transform 0.3s ease;
  }
  .hero-showcase__dot[aria-selected="true"] { background: var(--forest); transform: scaleX(1); }
  .hero-showcase__dot:focus-visible { outline: 2px solid var(--haldi); outline-offset: 3px; }
  .hero-showcase__arrows { display: flex; gap: 0.5rem; align-items: center; }
  .hero-showcase__arrow {
    width: 2.25rem; height: 2.25rem; display: inline-flex;
    align-items: center; justify-content: center;
    border: 1px solid var(--border-strong); border-radius: 999px;
    background: var(--paper); color: var(--forest);
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }
  .hero-showcase__arrow:hover { background: var(--forest); color: var(--paper); border-color: var(--forest); }
  .hero-showcase__arrow:focus-visible { outline: 2px solid var(--haldi); outline-offset: 2px; }
  .hero-showcase__arrow svg { width: 1.125rem; height: 1.125rem; }
  /* V21 — accessible play/pause toggle */
  .hero-showcase__toggle {
    width: 2.25rem; height: 2.25rem; display: inline-flex;
    align-items: center; justify-content: center;
    border: 1px solid var(--border-strong); border-radius: 999px;
    background: var(--paper); color: var(--forest);
    cursor: pointer; margin-right: 0.25rem;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }
  .hero-showcase__toggle:hover { background: var(--forest); color: var(--paper); border-color: var(--forest); }
  .hero-showcase__toggle:focus-visible { outline: 2px solid var(--haldi); outline-offset: 2px; }
  .hero-showcase__toggle svg { width: 1.125rem; height: 1.125rem; }
  @media (prefers-reduced-motion: reduce) {
    .hero-showcase__slide,
    .hero-showcase__dot,
    .hero-showcase__arrow { transition: none; }
  }
  @media (max-width: 560px) {
    .hero-showcase__controls { flex-direction: column; align-items: center; gap: 0.875rem; }
    .hero-showcase__caption { order: 1; align-items: center; }
    .hero-showcase__dots { order: 2; position: static; transform: none; }
    .hero-showcase__arrows { order: 3; }
    .hero-showcase__arrow, .hero-showcase__toggle { width: 2.75rem; height: 2.75rem; }
    .hero-showcase__dot { height: 0.625rem; transform: scaleX(0.42); }
    .hero-showcase__dot[aria-selected="true"] { transform: scaleX(1); }
  }

  /* V21 — mission statement callout inside the story section */
  .resource-mission {
    margin-top: 1.75rem; padding: 1.25rem 1.5rem;
    border-left: 3px solid var(--haldi);
    background: color-mix(in srgb, var(--haldi) 6%, transparent);
    border-radius: 0 0.25rem 0.25rem 0;
  }
  .resource-mission__label {
    display: block; font-size: 0.5625rem; font-weight: 700;
    letter-spacing: 0.16em; text-transform: uppercase; color: var(--fg-muted);
    margin-bottom: 0.375rem;
  }
  .resource-mission__text {
    font-size: 1.0625rem; font-weight: 600; line-height: 1.4;
    color: var(--forest); margin: 0;
  }

  /* V22 — Stage 03 Product Portfolio: the client-supplied biodegradable
     product showcase artwork (portrait 2:3). object-fit:contain preserves
     the complete poster — embedded labels, logos and product imagery are
     never cropped to fill the frame. */
  .resource-step__figure--poster {
    display: flex; align-items: center; justify-content: center;
    background: var(--paper-warm); overflow: hidden;
  }
  .resource-step__figure--poster picture {
    display: block; width: 100%; height: 100%;
  }
  .resource-step__figure--poster img {
    width: 100%; height: 100%;
    object-fit: contain; object-position: center;
    display: block;
  }

  /* V21 — corporate tagline in the closing brand section */
  .brand-close__tagline {
    text-align: center; margin-top: 1.5rem; padding-top: 1.5rem;
    border-top: 1px solid color-mix(in srgb, var(--paper) 25%, transparent);
    font-size: 1rem; font-weight: 700; letter-spacing: 0.04em;
    color: var(--paper);
  }

  /* ===== 02. RESOURCE STEPS — one frame system for all three (§28) ===== */
  .resource-section__head { max-width: 48rem; margin-bottom: 2.5rem; }

  /* ===== 03. FOUR SOLUTIONS — page-local rhythm (structure §42.3) ===== */
  /* V74: widen head to fill page width (was 48rem, left big empty right margin) */
  .families-section__head { max-width: none; margin-bottom: 2.75rem; }

  /* ===== 04. CIRCULAR MODEL — page-local rhythm (structure §42.4) ===== */
  .circular-section__head { max-width: 48rem; margin-bottom: 2.75rem; }

  /* ===== 05. DOCUMENTED ECO-PAINT FAMILY — page-local rhythm ===== */
  .eco-documented .section-heading { max-width: 48rem; margin-bottom: 2.5rem; }

  /* ===== 06. INNOVATION TEASER — one research composition (§33) ===== */
  .innov-teaser__grid {
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.5rem; align-items: center;
  }
  @media (min-width: 1024px) { .innov-teaser__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3.5rem; } }
  .innov-composition { margin: 0; }
  .innov-composition img {
    width: 100%; height: auto; display: block; border-radius: 0.1875rem;
  }
  .innov-composition__captions {
    display: flex; gap: 1rem; margin-top: 0.875rem;
  }
  .innov-composition__caption {
    flex: 1; font-size: 0.5625rem; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--fg-muted);
    padding-top: 0.5rem; border-top: 1px solid var(--border);
  }
  .innov-composition__caption em {
    display: block; font-style: normal; font-weight: 500; letter-spacing: 0.04em;
    color: var(--fg-muted); opacity: 0.75; margin-top: 0.1875rem;
    text-transform: none; font-size: 0.6875rem;
  }

  /* ===== 08. PARTNERSHIP — page-local rhythm ===== */
  .partnership__head { max-width: 48rem; margin-bottom: 1.5rem; }
</style>

<!-- ============================================================
     01. HERO — one resource, many applications (§13-14)
     ============================================================ -->
<section class="hero bg-limewash" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero__grid">
      <div class="hero__lockup">
        <div class="hero__brand-lockup">
          <span class="hero__brand-name">GAURIKRIT&reg;</span>
          <span class="hero__brand-desc">Circular Economy &amp; Carbon Reduction Company</span>
        </div>
        <span class="hero__devanagari" aria-hidden="true">${e(COMPANY.devanagari)}</span>
        <h1 class="hero__title" id="hero-title">
          Reimagining Cow-Dung<br>as a Resource for Sustainable Living
        </h1>
        <p class="hero__body">
          Nature provides the resource. Gaurikrit explores how natural waste
          can be carried into practical material solutions&mdash;from
          Prakritik Paint to organic fuel and environmentally friendly utility
          products that help build a cleaner future.
        </p>
        <p class="hero__strapline">
          Transforming Natural Resources. Redefining Sustainable Living.
        </p>
        <div class="hero__ctas">
          <a class="btn btn--primary btn--lg" href="${relUrl('/products/', depth)}">Explore the Ecosystem</a>
          <a class="btn btn--secondary btn--lg" href="${relUrl('/about/', depth)}">Our Story</a>
        </div>
      </div>

      <!-- V22 — transitioning product showcase. Four final client-selected
           landscape artworks (2026-10-29 originals) crossfade inside one
           stable 16/9 frame. Autoplay 5s, accessible play/pause, prev/next,
           dots, ArrowLeft/Right keyboard, swipe, prefers-reduced-motion aware
           (no autoplay, instant switching). See assets/js/hero-carousel.js. -->
      <div class="hero__visual" data-reveal>
        <div class="hero-showcase" data-hero-carousel
             role="region" aria-roledescription="carousel"
             aria-label="Gaurikrit product showcase — four natural-resource directions"
             data-autoplay="5000" tabindex="0">
          <div class="hero-showcase__frame">
            <div class="hero-showcase__track">
${heroSlides}
            </div>
          </div>

          <div class="hero-showcase__controls">
            <span class="hero-showcase__caption" data-hero-caption>
              <span class="hero-showcase__label">${e(HERO_SLIDES[0].label)}</span>
              <span class="hero-showcase__sub">${e(HERO_SLIDES[0].sub)}</span>
            </span>
            <div class="hero-showcase__dots" role="tablist" aria-label="Choose product direction">
${heroDots}
            </div>
            <div class="hero-showcase__arrows">
              <button type="button" class="hero-showcase__toggle" data-hero-toggle
                      aria-pressed="true" aria-label="Pause product showcase autoplay">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-icon-pause><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-icon-play hidden><path d="M7 4v16l13-8z"/></svg>
              </button>
              <button type="button" class="hero-showcase__arrow" data-hero-prev
                      aria-label="Previous product direction">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button type="button" class="hero-showcase__arrow" data-hero-next
                      aria-label="Next product direction">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     02. ONE RESOURCE, FOUR SOLUTIONS — the ecosystem (§17-18)
     Editorial chapters, NOT SaaS cards. Eco-Paints uses REAL
     photography; the other families are honest type/material plates.
     ============================================================ -->
<section class="section section--haldi-wash families-section" aria-labelledby="families-title">
  <div class="container">
    <div class="families-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">The Gaurikrit Ecosystem</span>
      <h2 class="section-heading__title" id="families-title">One Resource, Four Solutions</h2>
      <p class="section-heading__desc">
        Cow dung is the shared material beginning. Gaurikrit develops it in four
        directions &mdash; Eco-Paints is the documented family; Cow-Dung Logs is
        a development direction; Bio-Briquettes and Eco Utility Products are
        Futureline product directions, not yet in production.
      </p>
      <p class="section-heading__desc">
        Every product we create contributes to a circular economy where waste becomes value and sustainability becomes practical.
      </p>
    </div>

    <div class="families" data-reveal-stagger>
${familiesMarkup}
    </div>
  </div>
</section>

<!-- ============================================================

     03. FROM WASTE TO RESOURCE — the Gaurikrit story (§15-16)
     ============================================================ -->
<section class="section section--paper resource-section" aria-labelledby="resource-title">
  <div class="container">
    <div class="resource-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">The Gaurikrit Story</span>
      <h2 class="section-heading__title" id="resource-title">From Waste to Resource</h2>
      <p class="section-heading__desc">
        Traditional India has long recognised cow dung as a useful material.
        Gaurikrit's direction is to carry that resource into practical
        contemporary applications &mdash; from naturally derived material to products
        for walls, energy and everyday use.
      </p>
      <div class="resource-mission" data-reveal>
        <span class="resource-mission__label">Our Mission</span>
        <p class="resource-mission__text">
          Transforming Cow Dung into Innovative Solutions for Sustainable Living.
        </p>
      </div>
    </div>

    <div class="resource-steps" data-reveal-stagger>
      <article class="resource-step">
        <figure class="resource-step__figure">
          ${stageCowDung}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Stage 01</span>
          <h3 class="resource-step__title">Cow Dung</h3>
          <p class="resource-step__desc">
            A natural material long valued in traditional Indian homes &mdash; the shared starting point for every Gaurikrit direction.
          </p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure">
          ${stageProcessing}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Stage 02</span>
          <h3 class="resource-step__title">Processing &amp; Innovation</h3>
          <p class="resource-step__desc">
            The resource is studied, processed and developed into useful working materials &mdash; from coatings to fuel formats.
          </p>
          <p class="resource-step__qualifier">Illustrative processing concept &mdash; not a photograph of Gaurikrit&rsquo;s facility.</p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--poster" aria-label="Gaurikrit biodegradable product showcase">
          ${ecoPic('flow-portfolio', [640, 960, 1254], STAGE_SIZES, 960, 1254, 1254, 'Gaurikrit Biodegradable Product Showcase — Prakritik Paint and dhoop cups shown as ', depth)}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Stage 03</span>
          <h3 class="resource-step__title">Product Portfolio</h3>
          <p class="resource-step__desc">
            Four solutions from one resource: Eco-Paints, Cow-Dung Logs, Bio-Briquettes and Eco Utility Products.
          </p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure">
          ${stageImpact}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Stage 04</span>
          <h3 class="resource-step__title">Environmental Impact</h3>
          <p class="resource-step__desc">
            Products that carry natural material back into everyday use &mdash; building a circular-economy direction for the future.
          </p>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- ============================================================
     04. A CIRCULAR MATERIAL DIRECTION — compact cycle summary
     V22: the homepage four-stage flow above is now the main visual
     narrative. This section is a brief closing statement + link to the
     full seven-stage model on /sustainability/ (kept intact there) —
     removing the duplicated timeline without losing substance.
     ============================================================ -->
<section class="section section--paper circular-section" aria-labelledby="circular-title">
  <div class="container">
    <div class="circular-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">The Circular Model</span>
      <h2 class="section-heading__title" id="circular-title">A Circular Material Direction</h2>
      <p class="section-heading__desc">
        The stages above repeat as one continuous cycle: the resource enters,
        is developed, becomes useful products &mdash; and further material
        opportunities keep the cycle going.
      </p>
      <p class="circular-section__cta" style="margin-top:1.25rem;">
        <a class="btn btn--outline" href="${relUrl('/sustainability/#circular-economy', depth)}">Explore the Full Circular Model <span aria-hidden="true">→</span></a>
      </p>
    </div>
  </div>
</section>

<!-- ============================================================
     05. VISION + MISSION — strong Forest section (§26)
     ============================================================ -->
<section class="section section--forest vision-mission" aria-labelledby="vision-title">
  <div class="container">
    <div class="vision-mission__grid">
      <div class="vision-mission__col">
        <span class="vision-mission__eyebrow">Vision</span>
        <h2 class="vision-mission__title" id="vision-title">A circular-economy company in the making</h2>
        <p class="vision-mission__text">
          ${e(COMPANY.vision)}
        </p>
      </div>
      <div class="vision-mission__col vision-mission__col--mission">
        <span class="vision-mission__eyebrow">Mission</span>
        <h2 class="vision-mission__title">Practical alternatives, responsibly made</h2>
        <p class="vision-mission__text">
          To develop practical, accessible and environmentally responsible
          material solutions &mdash; and to evaluate every direction for its
          environmental responsibility.
        </p>
      </div>
    </div>
    <p class="brand-close__tagline">Redefining Resources. Regenerating the Future.</p>
  </div>
</section>

<!-- ============================================================
     08. PARTNERSHIP CTA (§27)
     ============================================================ -->
<section class="section section--paper partnership" aria-labelledby="partnership-title">
  <div class="container">
    <div class="partnership__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Partnership</span>
      <h2 class="section-heading__title" id="partnership-title">Let's Build a Greener Future Together</h2>
    </div>
    <div class="partner-strip" data-reveal>
      <ul class="partner-strip__list">
${audienceItems}
      </ul>
      <div class="partner-strip__ctas">
        <a class="btn btn--primary" href="${relUrl('/contact/', depth)}">Become a Partner</a>
        <a class="btn btn--secondary" href="${relUrl('/contact/', depth)}">Request Product Information</a>
      </div>
    </div>
  </div>
</section>
`;
}

// V88: brush-chip shade panel for the colour-collection callouts
// (products §06 + why-prakritik §05). Mirrors the PHP foreach over
// SHADE_SIGNATURE indexes [0, 2, 3, 4, 6, 8, 10, 11]; every chip
// deep-links to its shade on the /colours/ wall preview (#shade=GK-xxx),
// which colour-study.js applies on load.
const COLOUR_CTA_SHADE_INDEXES = [0, 2, 3, 4, 6, 8, 10, 11];
function colourCtaPanel(depth) {
    const chips = COLOUR_CTA_SHADE_INDEXES.map((i) => {
        const s = SHADE_SIGNATURE[i];
        return `<a class="colour-cta__swatch" style="--shade: ${s.hex}" href="${relUrl('/colours/', depth)}#shade=${s.code}" aria-label="Preview ${e(s.name)} (${s.code}) on the wall" title="${e(s.name)} · ${s.code}"></a>`;
    }).join('\n          ');
    return `      <div class="colour-cta__panel">
        <div class="colour-cta__swatch-strip" role="group" aria-label="Preview a Signature shade on the wall">
          ${chips}
        </div>
        <a class="btn btn--primary colour-cta__btn" href="${relUrl('/colours/', depth)}">Explore Colours</a>
        <span class="colour-cta__hint">Tap a shade — see it painted on the wall instantly.</span>
      </div>`;
}

function productsBody(depth) {
    const distemper = getProduct('prakritik-distemper');
    const emulsion = getProduct('prakritik-emulsion');

    const appGroups = APPLICATION_GROUPS.map((group) => {
        const items = group.items.map((item) => {
            const cls = item.live ? ' app-group__item--live' : ' app-group__item--direction';
            const name = item.href
                ? `<a href="${relUrl(item.href, depth)}">${e(item.name)}</a>`
                : `<span>${e(item.name)}</span>`;
            return `            <li class="app-group__item${cls}">
              ${name}
              <span class="app-group__item-tag">${item.live ? 'Family' : 'Direction'}</span>
            </li>`;
        }).join('\n');
        return `        <div class="app-group">
          <h3 class="app-group__title">${e(group.title)}</h3>
          <ul class="app-group__list">
${items}
          </ul>
        </div>`;
    }).join('\n');

    const familySection = (num, id, aliasId, name, line, desc, themes, note, photoStem, photoWidths, photoFb, photoW, photoH, photoAlt, photoCaption, interest, reverse, hlevel, statusBadge, poster) => {
        const themeList = themes.map((t) => `          <li>${e(t)}</li>`).join('\n');
        const rev = reverse ? ' family-section--reverse' : '';
        const aliasSpan = aliasId ? `\n<span id="${aliasId}" aria-hidden="true"></span>` : '';
        const badge = statusBadge ? `\n        <p class="family-section__status"><span class="status-badge status-badge--futureline" title="${e(statusBadge)}">${e(statusBadge)}</span></p>` : '';
        const posterBlock = poster ? `\n    <div class="family-section__poster" data-reveal>\n      <figure class="family-section__poster-figure">\n        ${ecoPic(poster.stem, poster.widths, '(min-width: 1024px) 30vw, calc(100vw - 2.5rem)', poster.fb, poster.w, poster.h, poster.alt, depth)}\n        <figcaption>${e(poster.caption)}</figcaption>\n      </figure>\n    </div>` : '';
        // V88: the photoCutout branch (utility-box-cut webp+png) is retired —
        // the utility section now uses the standard ecoPic ladder like every
        // other family section (client instruction: use the official
        // Gaurikrit_Eco_Utility_Products_1920x1080 artwork).
        const photoBlock = ecoPic(photoStem, photoWidths, '(min-width: 1024px) 42vw, calc(100vw - 2.5rem)', photoFb, photoW, photoH, photoAlt, depth);
        return `${aliasSpan}
<!-- ============================================================
     ${num}. ${name.toUpperCase()} — development direction
     ============================================================ -->
<section class="section section--${reverse ? 'limewash' : 'paper'} family-section${rev}" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="family-section__grid" data-reveal>
      <div class="family-section__copy">
        <span class="family-section__num" aria-hidden="true">${num}</span>
        <h${hlevel} class="family-section__name" id="${id}-title">${e(name)}</h${hlevel}>
        <p class="family-section__line">${e(line)}</p>${badge}
        <p class="family-section__desc">
          ${e(desc)}
        </p>
        <ul class="family-section__themes">
${themeList}
        </ul>
        <p class="family-section__note">
          ${e(note)}
        </p>
        <div class="family-section__cta">
          <a class="btn btn--outline" href="${relUrl('/contact/', depth)}?interest=${interest}">Enquire About ${e(name.replace('Eco-Friendly ', ''))}</a>
        </div>
      </div>
      <figure class="family-section__photo" aria-label="${e(name)} — official product artwork">
        ${photoBlock}
        <figcaption>${e(photoCaption)}</figcaption>
      </figure>
    </div>${posterBlock}
  </div>
</section>`;
    };

    // V22 §16–17: Cow-Dung Logs gets the official client artwork in an
    // editorial 45/55 composition. Legacy anchor #gocast-logs preserved as
    // an invisible alias before the renamed #cow-dung-logs section.
    const gocastSection = `
<!-- ============================================================
     07. COW-DUNG LOGS — development direction (V18 §16-17, V22 rename)
     ============================================================ -->
<span id="gocast-logs" aria-hidden="true"></span>
<section class="section section--paper family-section" id="cow-dung-logs" aria-labelledby="cowdunglogs-title">
  <div class="container">
    <div class="gocast-feature" data-reveal>
      <figure class="gocast-feature__figure">
        ${ecoPic('gbp-cow-dung-logs', [640, 960, 1024], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 1024, 1024, 1024, 'Gaurikrit Cow-Dung Logs — premium biomass fuel. Development direction.', depth)}
        <figcaption>Cow-Dung Logs — premium biomass fuel. Development direction.</figcaption>
      </figure>
      <div class="gocast-feature__copy">
        <span class="family-section__num" aria-hidden="true">02</span>
        <h2 class="family-section__name" id="cowdunglogs-title">Cow-Dung Logs</h2>
        <p class="family-section__line">A cow-dung log direction.</p>
        <p>
          A dense log format shaped from cow dung — a development direction
          exploring material uses where wood has traditionally been used.
        </p>
        <ul class="family-section__themes">
          <li>Natural material format</li>
          <li>Traditional-use direction</li>
          <li>Resource-conscious direction</li>
        </ul>
        <p class="muted">
          Cow-Dung Logs is a development direction — the artwork shows the
          client's supplied product visual, not a documented product specification.
          Dimensions, composition and availability will be published when the
          client supplies verified information.
        </p>
        <div class="family-section__cta">
          <a class="btn btn--outline" href="${relUrl('/contact/?interest=gocast-logs', depth)}">Enquire About Cow-Dung Logs</a>
        </div>
      </div>
    </div>
    <!-- V58: secondary poster removed — only the GBP Cow-Dung Logs image above is used -->
  </div>
</section>`;

    const biocoalSection = familySection('03', 'bio-briquettes', 'bio-coal-logs', 'Bio-Briquettes',
        'A bio-based fuel material direction.',
        'Biomass-based fuel briquettes — a Futureline product direction exploring how natural material streams could serve fuel applications. Not yet in production.',
        ['Bio-based fuel material', 'Biomass applications', 'Fuel-material direction', 'Circular material use'],
        'Bio-Briquettes is a Futureline product — not yet in production. Composition, calorific value and test data will be published when the client supplies verified information.',
        // V81: client — full official artwork (parity with Cow-Dung Logs presentation).
        'bio-briquettes-full', [640, 960, 1024], 1024, 1024, 1024,
        'Gaurikrit Bio-Briquettes — official client product artwork. Futureline product, not yet in production.',
        'Bio-Briquettes — official product artwork. Futureline, not yet in production; the artwork is the client\'s supplied visual, not a documented specification.',
        'bio-coal-logs', true, '2', 'Futureline · Not yet in production',
        null);

    // V88: client — the official Gaurikrit_Eco_Utility_Products_1920x1080
    // artwork (carousel-eco-utility-products stem) replaces the V81
    // kraft-box cutout; full 16:9 artwork at natural ratio, no crop.
    const utilitySection = familySection('04', 'utility-products', null, 'Eco Utility Products',
        'A natural-material utility direction.',
        'Practical daily-use products from naturally derived materials — a Futureline product direction for homes, gardens and everyday routines. Not yet in production.',
        ['Natural-material utility direction', 'Moulded material forms', 'Home / garden / lifestyle direction', 'Circular-economy direction'],
        'Eco Utility Products is a Futureline product — not yet in production. A confirmed product list will be published when the client supplies verified information.',
        'carousel-eco-utility-products', [640, 960, 1280], 1280, 1280, 720,
        'Gaurikrit Eco Utility Products — official client product artwork. Futureline product direction, not yet in production.',
        'Eco Utility Products — official product artwork. Futureline, not yet in production.',
        'utility-products', false, '2', 'Futureline · Not yet in production',
        null);

    const ashtaItems = ASHTA_LAABH.map((benefit, i) => `        <li class="benefits-grid__item">
          <span class="benefits-grid__num" aria-hidden="true">${pad2(i + 1)}</span>
          <span class="benefits-grid__name">${e(benefit.name)}</span>
          <span class="benefits-grid__deva">${e(benefit.hindi)}</span>
        </li>`).join('\n');

    const faqItems = FAQ.map((item) => `        <div class="faq-item">
          <button type="button" class="faq-item__q" aria-expanded="false">
            <span>${e(item.q)}</span>
            <svg class="faq-item__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="faq-item__a">
            <div class="faq-item__a-inner">${item.a}</div>
          </div>
        </div>`).join('\n');

    const specMatrixRows = [
        ['Pack sizes', distemper.packagingShort, emulsion.packagingShort],
        ['Colour', distemper.colour, emulsion.colour],
        ['Finish', distemper.finish, emulsion.finish],
        ['Drying time', distemper.dryingTime, emulsion.dryingTime],
        ['Coverage', distemper.coverage, emulsion.coverage],
        ['V.O.C.', distemper.voc, emulsion.voc],
        ['Usage', distemper.usage, emulsion.usage],
    ].map(([label, d, m]) => `      <div class="spec-matrix__row">
        <span class="spec-matrix__label">${e(label)}</span>
        <span class="spec-matrix__value">${e(d)}</span>
        <span class="spec-matrix__value">${e(m)}</span>
      </div>`).join('\n');

    const specMobile = (product) => specMatrixRowsSource(product).map(([label, v]) => `        <div class="spec-matrix-mobile__row"><span class="k">${e(label)}</span><span class="v">${e(v)}</span></div>`).join('\n');

    function specMatrixRowsSource(product) {
        return [
            ['Pack sizes', product.packagingShort],
            ['Colour', product.colour],
            ['Finish', product.finish],
            ['Drying time', product.dryingTime],
            ['Coverage', product.coverage],
            ['V.O.C.', product.voc],
            ['Usage', product.usage],
        ];
    }

    return `<style>
  /* ===== Editorial image reset (V4) ===== */
  .editorial-image { display: block; width: 100%; height: 100%; object-fit: cover; }

  /* ===== 1. ECOSYSTEM HERO ===== */
  .products-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }
  .products-hero__grid { display: grid; gap: 2.5rem; align-items: center; grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) { .products-hero__grid { grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); gap: clamp(2rem, 4vw, 4rem); } }
  .products-hero__lockup { max-width: 42rem; }
  .products-hero__visual { position: relative; width: 100%; overflow: hidden; }
  .products-hero__visual .hero-group-photo { display: block; width: 100%; height: auto; border-radius: 0.1875rem; }

  /* V19 §36: representative category photos for Bio-Coal + Utility. */
  .family-section__photo {
    border: 1px solid var(--border); border-radius: var(--r-panel);
    overflow: hidden; background: var(--paper); margin: 0;
  }
  /* V81: the cutout utility box floats on the page ground (limewash). */
  .family-section__photo--cutout { background: var(--limewash); }
  .family-section__photo img {
    display: block; width: 100%; height: auto;
    transition: transform var(--dur) var(--ease);
  }
  .family-section__photo:hover img { transform: scale(1.015); }
  .family-section__photo figcaption {
    padding: 0.625rem 1rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em;
  }
  .family-section__poster {
    margin-top: 2rem; max-width: 28rem; margin-left: auto; margin-right: auto;
  }
  @media (min-width: 768px) {
    .family-section__poster { margin-left: 0; margin-right: 0; }
  }
  .family-section__poster-figure {
    margin: 0; background: var(--paper-warm); border: 1px solid var(--border);
    border-radius: var(--r-card); overflow: hidden;
  }
  .family-section__poster-figure picture {
    display: block; aspect-ratio: 1 / 1; width: 100%;
  }
  .family-section__poster-figure img {
    width: 100%; height: 100%; object-fit: contain; display: block;
  }
  .family-section__poster-figure figcaption {
    padding: 0.625rem 1rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em;
  }
  .journey-infographic {
    margin: 0; border: 1px solid var(--border); border-radius: var(--r-panel);
    overflow: hidden; background: var(--paper-warm);
  }
  .journey-infographic picture { display: block; }
  .journey-infographic img { width: 100%; height: auto; display: block; }
  .journey-infographic figcaption {
    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em; font-style: italic;
  }

  /* ===== 2. ECO-PAINTS FAMILY SECTION ===== */
  .eco-family { padding-block: clamp(3rem, 6vw, 5rem); }
  .eco-family__grid { display: grid; gap: 2.5rem; align-items: center; grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) { .eco-family__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(2rem, 4vw, 4rem); } }
  .eco-family__plate { background: none; border: 0; border-radius: 0; padding: 0; }
  .eco-family__plate img { display: block; width: 100%; height: auto; }
  .eco-family__head { display: flex; align-items: baseline; gap: 0.875rem; }
  .eco-family__num { font-family: var(--font-display); font-size: clamp(2rem, 3vw, 2.75rem); font-weight: 700; color: var(--haldi-deep); line-height: 1; font-variant-numeric: tabular-nums; }
  .eco-family__name { font-family: var(--font-display); font-size: clamp(1.875rem, 3.5vw, 3rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; }
  .eco-family__line { font-family: var(--font-display); font-style: italic; font-size: 1.125rem; color: var(--primary); margin-top: 0.75rem; }
  .eco-family__sub { margin-top: 1rem; max-width: 40rem; line-height: 1.65; }
  .eco-family__links { margin-top: 1.75rem; display: flex; flex-wrap: wrap; gap: 0.75rem; }

  /* ===== UNDOCUMENTED FAMILY SECTIONS ===== */
  .family-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .family-section__grid { display: grid; gap: 2.5rem; align-items: center; grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) {
    .family-section__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2.5rem, 5vw, 4.5rem); }
    .family-section--reverse .family-section__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
    .family-section--reverse .family-section__copy { order: 2; }
  }
  .family-section__num { font-family: var(--font-display); font-size: clamp(2rem, 3vw, 2.75rem); font-weight: 700; color: var(--haldi-deep); line-height: 1; font-variant-numeric: tabular-nums; }
  .family-section__name { font-family: var(--font-display); font-size: clamp(1.75rem, 3.5vw, 2.75rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; margin-top: 0.5rem; }
  .family-section__line { font-family: var(--font-display); font-style: italic; font-size: 1.125rem; color: var(--primary); margin-top: 0.625rem; }
  .family-section__desc { margin-top: 1rem; max-width: 40rem; line-height: 1.7; }
  .family-section__themes { list-style: none; margin-top: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; border-top: 1px solid var(--border); padding-top: 1.125rem; }
  .family-section__themes li { font-size: 0.875rem; color: var(--fg-muted); padding-left: 1.125rem; position: relative; line-height: 1.5; }
  .family-section__themes li::before { content: ""; position: absolute; left: 0; top: 0.5em; width: 0.4375rem; height: 1px; background: var(--primary); }
  .family-section__note { margin-top: 1.5rem; font-size: 0.8125rem; color: var(--fg-muted); line-height: 1.55; border-left: 2px solid var(--haldi); padding-left: 1rem; max-width: 40rem; }
  .family-section__plate { display: none; }
  .family-section__plate-texture { position: absolute; inset: 0; opacity: 0.15; }
  .family-section__plate-texture img { width: 100%; height: 100%; object-fit: cover; }
  .family-section__plate-word { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2rem; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.5rem, 2.5vw, 2.25rem); color: var(--primary); line-height: 1.15; }
  .family-section__plate-tag { position: absolute; left: 1rem; bottom: 0.875rem; font-size: 0.5625rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--fg-muted); }
  .family-section__cta { margin-top: 1.75rem; }

  /* ===== SPEC MATRIX ===== */
  .spec-matrix-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .spec-matrix-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
  .spec-matrix { border: 1px solid var(--border); border-radius: var(--r-panel); overflow: hidden; background: var(--paper); }
  .spec-matrix__row { grid-template-columns: minmax(0, 1fr); gap: 0.75rem; padding: 1.75rem 1.25rem; border-bottom: 1px solid var(--border); }
  @media (min-width: 768px) { .spec-matrix__row { grid-template-columns: 12rem 1fr 1fr; gap: 1.5rem; padding: 1.75rem 1.5rem; } }
  .spec-matrix__row:nth-child(even) { background: color-mix(in srgb, var(--haldi) 3%, transparent); }
  .spec-matrix__row:first-child { border-bottom: 2px solid var(--forest); background: color-mix(in srgb, var(--limewash) 80%, var(--paper)); }
  .spec-matrix__row:last-child { border-bottom: 0; }
  .spec-matrix__col-head { font-size: 0.8125rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--forest); }
  .spec-matrix__col-head--distemper { color: var(--indigo); }
  .spec-matrix__col-head--emulsion { color: var(--leaf-deep); }
  .spec-matrix__label { font-weight: 700 !important; font-size: 0.875rem !important; color: var(--fg) !important; letter-spacing: 0.02em; }
  .spec-matrix__value { font-weight: 600 !important; color: var(--fg) !important; }
  .spec-matrix-mobile { display: none; }
  @media (max-width: 639px) { .spec-matrix { display: none; } .spec-matrix-mobile { display: grid; gap: 1.5rem; } }
  .spec-matrix-mobile__block { border: 1px solid var(--border); border-top: 3px solid var(--forest); border-radius: var(--r-panel); background: var(--paper); overflow: hidden; }
  .spec-matrix-mobile__block--emulsion { border-top-color: var(--leaf); }
  .spec-matrix-mobile__name { padding: 1rem 1.25rem; font-size: 0.8125rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--forest); background: color-mix(in srgb, var(--limewash) 80%, var(--paper)); border-bottom: 1px solid var(--border); }
  .spec-matrix-mobile__block--emulsion .spec-matrix-mobile__name { color: var(--leaf); }
  .spec-matrix-mobile__row { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding: 0.75rem 1.25rem; border-bottom: 1px solid var(--border); }
  .spec-matrix-mobile__row:last-child { border-bottom: 0; }
  .spec-matrix-mobile__row .k { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--fg-muted); }
  .spec-matrix-mobile__row .v { font-weight: 600; color: var(--fg); text-align: right; }

  /* ===== APP MAP / COLOUR CTA / GOCAST FEATURE (V18) ===== */
  .appmap-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .appmap-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
  .colour-cta-section { padding-block: clamp(2.75rem, 5vw, 4rem); }
  .gocast-feature__copy .family-section__num { display: block; margin-bottom: 0.75rem; }
  .gocast-feature__copy .family-section__name { margin-bottom: 0.5rem; }
  .gocast-feature__copy .family-section__line { margin-bottom: 1.125rem; }
  .gocast-feature__copy .family-section__themes { margin-top: 1.25rem; }
  .gocast-feature__copy .family-section__cta { margin-top: 1.75rem; }
</style>

<!-- ============================================================
     1. HERO — THE GAURIKRIT PRODUCT ECOSYSTEM (§30)
     ============================================================ -->
<section class="products-hero bg-limewash" aria-labelledby="products-hero-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Products</span>
    </nav>
    <div class="products-hero__grid">
      <div class="products-hero__lockup" data-reveal>
        <span class="eyebrow"><span class="products-hero__eyebrow-dot" aria-hidden="true"></span>The Gaurikrit Product Ecosystem</span>
        <hr class="products-hero__rule">
        <h1 class="products-hero__title" id="products-hero-title">One Natural Resource, Multiple Useful Applications</h1>
        <p class="products-hero__sub">
          Cow dung is the shared material beginning. Gaurikrit develops it in
          four directions — Eco-Paints is the documented family; Cow-Dung Logs,
          Bio-Briquettes and Eco Utility Products are Futureline product directions, not yet in production.
        </p>
      </div>
      <div class="products-hero__visual" data-reveal>
        ${ecoPic('gbp-paint-bucket', [640, 960, 1280, 1536], '(min-width: 1200px) 52vw, (min-width: 900px) 48vw, calc(100vw - 2.5rem)', 1536, 1536, 1024, 'Prakritik Distemper and Emulsion paint packs — the actual Eco-Paints product from the client asset pack', depth, 'class="hero-group-photo" loading="eager" fetchpriority="high" ')}
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     1b. PRODUCT RANGE BANNER — GBP Products Banner
     ============================================================ -->
<section class="section section--paper" aria-labelledby="ecosystem-banner-title" style="padding-block: clamp(2rem, 4vw, 3rem);">
  <div class="container">
    <div class="section-heading section-heading--left" data-reveal style="max-width: 48rem; margin-bottom: 1.5rem;">
      <span class="section-heading__eyebrow">Product Directions</span>
      <h2 class="section-heading__title" id="ecosystem-banner-title" style="font-size: clamp(1.5rem, 3vw, 2rem);">The Gaurikrit product range</h2>
      <p class="section-heading__desc">
        All four Gaurikrit product directions in one view — from the
        documented Eco-Paints family to the Futureline directions still
        in development.
      </p>
    </div>
    <figure class="journey-infographic" data-reveal>
      ${ecoPic('products-banner', [640, 960, 1280, 1536], '(min-width: 1024px) 80vw, calc(100vw - 2.5rem)', 1280, 1536, 1024, 'Official Gaurikrit product range banner — Eco-Paints, Cow-Dung Logs, Bio-Briquettes (Futureline) and Eco Utility Products (Futureline). The Futureline products are not yet in production.', depth)}
      <figcaption>The official Gaurikrit product range &mdash; Bio-Briquettes and Eco Utility Products are Futureline products, not yet in production.</figcaption>
    </figure>
  </div>
</section>

<!-- ============================================================
     2. ECO-PAINTS — the documented family (§31)
     ============================================================ -->
<section class="section section--paper eco-family" id="eco-paints" aria-labelledby="eco-family-title">
  <div class="container">
    <div class="eco-family__grid" data-reveal style="display:block">
      <div class="eco-family__copy">
        <div class="eco-family__head">
          <span class="eco-family__num" aria-hidden="true">01</span>
          <h2 class="eco-family__name" id="eco-family-title">Eco-Paints</h2>
        </div>
        <p class="eco-family__line">Healthy walls inspired by nature.</p>
        <p class="eco-family__sub">
          Cow dung-based wall coatings in Distemper and Emulsion formats — the
          most developed family in the Gaurikrit ecosystem, documented with
          full product specifications.
        </p>
        <div class="eco-family__links">
          <a class="btn btn--primary" href="${relUrl(distemper.route, depth)}">View Distemper</a>
          <a class="btn btn--secondary" href="${relUrl(emulsion.route, depth)}">View Emulsion</a>
          <a class="btn btn--outline" href="${relUrl('/paint-calculator/', depth)}">Painting Calculator</a>
          <a class="btn btn--outline" href="${relUrl('/why-prakritik/', depth)}">Why Prakritik?</a>
        </div>
      </div>
      <!-- V42: eco-family plate removed (hero carries the group photo; chapters carry individual products) -->
    </div>
  </div>
</section>

<!-- ============================================================
     3. DISTEMPER PRODUCT CHAPTER — catalogue plate
     ============================================================ -->
<section class="product-chapter product-chapter--distemper" aria-labelledby="distemper-chapter-title">
  <div class="container">
    <div class="product-chapter__inner" data-reveal>
      <figure class="product-chapter__visual">
        <div class="product-chapter__stage">
          <picture>
            <source type="image/webp" srcset="${assetUrl(distemper.officialImageWebp, depth)}">
            <img class="chapter-product chapter-product--distemper"
                 src="${assetUrl(distemper.officialImage, depth)}"
                 alt="${e(distemper.name)} paint pack"
                 width="${distemper.officialImageW}" height="${distemper.officialImageH}"
                 loading="lazy" decoding="async">
          </picture>
        </div>
        <!-- V42: removed editorial interior-finish-study strip (invented wall image) -->
      </figure>
      <div class="product-chapter__copy">
        <span class="product-chapter__eyebrow">Eco-Paints — Distemper</span>
        <h2 class="product-chapter__name" id="distemper-chapter-title">${e(distemper.name)}</h2>
        <p class="product-chapter__desc">
          ${e(distemper.descriptor)}. A paint listed for
          interior and exterior walls. Supplied in ${e(distemper.packagingShort)} packs.
        </p>
        <dl class="product-chapter__specs">
          <div class="duo-panel__row"><dt>Finish</dt><dd>${e(distemper.finish)}</dd></div>
          <div class="duo-panel__row"><dt>Drying time</dt><dd>${e(distemper.dryingTime)}</dd></div>
          <div class="duo-panel__row"><dt>Coverage</dt><dd>${e(distemper.coverage)}</dd></div>
          <div class="duo-panel__row"><dt>V.O.C.</dt><dd>${e(distemper.voc)}</dd></div>
        </dl>
        <div class="product-chapter__cta">
          <a class="btn btn--secondary" href="${relUrl(distemper.route, depth)}">View Distemper</a>
          <a class="btn btn--outline" href="${relUrl('/contact/', depth)}?interest=prakritik-distemper">Enquire About Distemper</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     4. EMULSION PRODUCT CHAPTER (reversed) — catalogue plate
     ============================================================ -->
<section class="product-chapter product-chapter--emulsion" aria-labelledby="emulsion-chapter-title">
  <div class="container">
    <div class="product-chapter__inner" data-reveal>
      <figure class="product-chapter__visual">
        <div class="product-chapter__stage">
          <picture>
            <source type="image/webp" srcset="${assetUrl(emulsion.officialImageWebp, depth)}">
            <img class="chapter-product chapter-product--emulsion"
                 src="${assetUrl(emulsion.officialImage, depth)}"
                 alt="${e(emulsion.name)} paint pack"
                 width="${emulsion.officialImageW}" height="${emulsion.officialImageH}"
                 loading="lazy" decoding="async">
          </picture>
        </div>
        <!-- V42: removed editorial exterior-finish-study strip (invented wall image) -->
      </figure>
      <div class="product-chapter__copy">
        <span class="product-chapter__eyebrow">Eco-Paints — Emulsion</span>
        <h2 class="product-chapter__name" id="emulsion-chapter-title">${e(emulsion.name)}</h2>
        <p class="product-chapter__desc">
          ${e(emulsion.descriptor)}. A paint listed for
          interior and exterior walls. Supplied in ${e(emulsion.packagingShort)} packs.
        </p>
        <dl class="product-chapter__specs">
          <div class="duo-panel__row"><dt>Finish</dt><dd>${e(emulsion.finish)}</dd></div>
          <div class="duo-panel__row"><dt>Drying time</dt><dd>${e(emulsion.dryingTime)}</dd></div>
          <div class="duo-panel__row"><dt>Coverage</dt><dd>${e(emulsion.coverage)}</dd></div>
          <div class="duo-panel__row"><dt>V.O.C.</dt><dd>${e(emulsion.voc)}</dd></div>
        </dl>
        <div class="product-chapter__cta">
          <a class="btn btn--secondary" href="${relUrl(emulsion.route, depth)}">View Emulsion</a>
          <a class="btn btn--outline" href="${relUrl('/contact/', depth)}?interest=prakritik-emulsion">Enquire About Emulsion</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     5. SPEC MATRIX — factual comparison of the two documented formats
     ============================================================ -->
<section class="section section--paper spec-matrix-section" aria-labelledby="compare-title">
  <div class="container">
    <div class="spec-matrix-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Eco-Paints — side by side</span>
      <h2 class="section-heading__title" id="compare-title">Compare the two formats</h2>
    </div>

    <div class="spec-matrix" data-reveal>
      <div class="spec-matrix__row">
        <span class="spec-matrix__col-head">Specification</span>
        <span class="spec-matrix__col-head spec-matrix__col-head--distemper">Prakritik Distemper</span>
        <span class="spec-matrix__col-head spec-matrix__col-head--emulsion">Prakritik Emulsion</span>
      </div>
${specMatrixRows}
    </div>

    <div class="spec-matrix-mobile" data-reveal>
      <div class="spec-matrix-mobile__block">
        <div class="spec-matrix-mobile__name">${e(distemper.name)}</div>
${specMobile(distemper)}
      </div>
      <div class="spec-matrix-mobile__block spec-matrix-mobile__block--emulsion">
        <div class="spec-matrix-mobile__name">${e(emulsion.name)}</div>
${specMobile(emulsion)}
      </div>
    </div>

    <p class="coverage-disclaimer" style="margin-top: 2rem;">
      <span class="coverage-disclaimer__label">Coverage note</span>
      <span class="coverage-disclaimer__text">${e(COVERAGE_DISCLAIMER)}</span>
    </p>
  </div>
</section>

<!-- ============================================================
     06. COLOUR COLLECTIONS — unmissable shade banner after the
     format comparison (V18 §20; V88 promotion). TWO separate
     collections — never "36 unique colours". V88: brush-stroke
     chips each DEEP-LINK to their shade on the wall preview.
     ============================================================ -->
<section class="section section--haldi-wash colour-cta-section" aria-labelledby="colour-cta-title">
  <div class="container">
    <div class="colour-cta" data-reveal>
      <div class="colour-cta__intro">
        <span class="colour-cta__eyebrow">Colour Collections</span>
        <h3 class="colour-cta__title" id="colour-cta-title">Two Shade Collections, Inspired by Nature</h3>
        <p class="colour-cta__body">
          <strong>12 Signature shades</strong> and a <strong>Premium
          collection in five groups</strong> — names and codes exactly as
          printed on the Gaurikrit shade card, previewed live on the wall.
        </p>
      </div>
${colourCtaPanel(depth)}
    </div>
  </div>
</section>

${gocastSection}

${biocoalSection}

${utilitySection}

<!-- ============================================================
     10. APPLICATION MAP — where the ecosystem works (§35)
     ============================================================ -->
<section class="section section--haldi-wash appmap-section" aria-labelledby="appmap-title">
  <div class="container">
    <div class="appmap-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Application map</span>
      <h2 class="section-heading__title" id="appmap-title">Where the Ecosystem Works</h2>
    </div>
    <div class="app-matrix" data-reveal-stagger>
${appGroups}
    </div>
    <p class="app-matrix-note" data-reveal>
      Entries marked <strong>Direction</strong> are application areas under exploration —
      not products currently for sale.
    </p>
  </div>
</section>

<!-- ============================================================
     11. NEED HELP CHOOSING — CTA (V18 §41: FAQ retired)
     ============================================================ -->
<section class="section section--forest" aria-labelledby="choose-cta-title">
  <div class="container">
    <div class="why-cta" data-reveal>
      <span class="why-cta__eyebrow">Still deciding?</span>
      <h2 class="why-cta__title" id="choose-cta-title">Need help choosing? Talk to Gaurikrit</h2>
      <p class="why-cta__sub">
        We can walk through your project — interior or exterior, fresh walls or
        repainting — and help you pick the right Prakritik format.
      </p>
      <div class="why-cta__actions">
        <a class="btn btn--primary" href="${relUrl("/contact/", depth)}">Talk to Us</a>
        <a class="btn btn--secondary" href="${relUrl('/paint-calculator/', depth)}">Painting Calculator</a>
      </div>
    </div>
  </div>
</section>
`;
}

function distemperBody(depth) {
    const product = getProduct('prakritik-distemper');
    const emulsion = getProduct('prakritik-emulsion');

    const specRows = [
        { num: '01', label: 'Packaging',  value: product.packagingShort, note: '1 kg / 5 kg / 10 kg / 20 kg packs' },
        { num: '02', label: 'Colour',     value: product.colour },
        { num: '03', label: 'Finish',     value: product.finish },
        { num: '04', label: 'Drying time', value: product.dryingTime },
        { num: '05', label: 'Coverage',   value: product.coverage, note: '** ' + COVERAGE_DISCLAIMER },
        { num: '06', label: 'V.O.C.',     value: product.voc },
        { num: '07', label: 'Usage',      value: product.usage },
    ];

    const specItems = specRows.map((row) => {
        const note = row.note ? `\n              <small>${e(row.note)}</small>` : '';
        return `        <div class="spec-sheet__item">
          <span class="spec-sheet__num">${e(row.num)}</span>
          <div>
            <dt class="spec-sheet__label">${e(row.label)}</dt>
            <dd class="spec-sheet__value">
              ${e(row.value)}${note}
            </dd>
          </div>
        </div>`;
    }).join('\n');

    const ashtaItems = ASHTA_LAABH.map((benefit, i) => {
        return `        <li class="benefits-grid__item">
          <span class="benefits-grid__num" aria-hidden="true">${pad2(i + 1)}</span>
          <span class="benefits-grid__name">${e(benefit.name)}</span>
          <span class="benefits-grid__deva">${e(benefit.hindi)}</span>
        </li>`;
    }).join('\n');

    // V10: hero media is a clean catalogue plate — white product stage (the
    // real 490×621 pack photo, eager+high-priority, complete) + an
    // interior-finish strip below.
    const interiorFinishStripPic = pic('/assets/editorial/interior-finish-study.webp', '/assets/editorial/interior-finish-study.jpg',
        '', 1344, 768, depth, 'class="media-strip"');

    return `<style>
  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */
  .editorial-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ===== HERO (copy 5 / product 7 — cool env) ===== */
  .product-detail { padding-bottom: clamp(3rem, 6vw, 5rem); }
  .product-detail__hero {
    display: grid; gap: 2rem; padding-top: calc(var(--header-h) + 2rem);
    padding-bottom: 2rem; align-items: center;
  }
  @media (min-width: 1024px) {
    .product-detail__hero {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(2.5rem, 5vw, 4rem);
    }
  }
  /* V12: media is ONE designed catalogue panel (same language as the home
     product chapters, app.css §14) — soft neutral wall plate tinted with
     the format wash, complete pack anchored toward the base, slim
     wall-finish strip. Hairline border only: no 3px accent stripe,
     no shadow. */
  .product-detail__media {
    display: flex; flex-direction: column;
    /* V81: client — "only bucket image without background" + "make it same
       as home page BG color": the panel shares the limewash page ground. */
    background: var(--limewash);
    border: 1px solid var(--border);
    border-radius: var(--r-panel); overflow: hidden;
  }
  /* V20 §37: landscape catalogue presentation — the new master IS the
     composition (product at native-scale with negative space), so
     contain-fit shows the whole designed plate. Product is never cropped:
     lid, body and base always visible. */
  .product-detail__panel { position: relative; aspect-ratio: 4 / 3; }
  .product-detail__panel img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: contain;
  }
  .product-detail__strip {
    height: clamp(6rem, 13vw, 9rem);
    border-top: 1px solid var(--border);
    overflow: hidden;
    background: var(--limewash);
  }
  .product-detail__strip .media-strip {
    display: block; width: 100%; height: 100%;
    object-fit: cover;
  }
  .product-detail__info { display: flex; flex-direction: column; gap: 0.75rem; }
  .product-detail__name { margin-top: 0.5rem; }
  .product-detail__descriptor { color: var(--indigo); }

  /* ===== SPEC SHEET (numbered 01-07 ruled rows, NOT pills) ===== */
  .distemper-specs-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .spec-sheet__head { margin-bottom: 1.5rem; }
  .spec-sheet__list {
    grid-template-columns: minmax(0, 1fr);
  }

  /* ===== COVERAGE DISCLAIMER ===== */
  .coverage-disclaimer { margin-top: 2rem; border-left-color: var(--indigo); }

  /* ===== ASHTA LAABH GRID ===== */
  .distemper-ashta-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .distemper-ashta-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
</style>

<!-- ===== HERO (cool env, copy 5 / product 7) ===== -->
<section class="product-detail product-detail--cool" aria-labelledby="distemper-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <a href="${relUrl('/products/', depth)}">Products</a><span>›</span>
      <span>Prakritik Distemper</span>
    </nav>

    <div class="product-detail__hero" data-reveal>
      <div class="product-detail__info">
        <span class="distemper-hero__eyebrow">Format 01 — Distemper</span>
        <h1 class="product-detail__name" id="distemper-title">${e(product.name)}</h1>
        <p class="product-detail__descriptor">${e(product.descriptor)}</p>
        <p class="distemper-hero__body">
          The distemper format of the Prakritik Paint family — supplied in
          ${e(product.packagingShort)} packs, with a listed coverage of
          ${e(product.coverage.replace('**', ''))}.
        </p>
        <div class="distemper-hero__cta-row">
          <a class="btn btn--primary btn--lg"
             href="${relUrl('/contact/', depth)}?interest=prakritik-distemper">Enquire About Distemper</a>
          <a class="btn btn--outline" href="${relUrl('/products/', depth)}">View All Products</a>
        </div>
      </div>

      <figure class="product-detail__media">
        <div class="product-detail__panel">
          <!-- V81: client — "only bucket image without background": transparent
               bucket cutout on the limewash ground. -->
          <picture><source type="image/webp" srcset="${assetUrl('/assets/images/client/prakritik-distemper-single-cut.webp', depth)}"><img class="media-product" src="${assetUrl('/assets/images/client/prakritik-distemper-single-cut.png', depth)}" alt="Prakritik Distemper paint pack — single Distemper bucket, complete label and pack photograph" width="1269" height="1240" loading="eager" fetchpriority="high" decoding="async"></picture>
        </div>
        <div class="product-detail__strip" aria-hidden="true">
          ${interiorFinishStripPic}
        </div>
      </figure>
    </div>
  </div>
</section>

<!-- ===== SPEC SHEET (numbered 01-07 ruled rows) ===== -->
<section class="section section--paper distemper-specs-section" aria-labelledby="specs-title">
  <div class="container">
    <div class="spec-sheet__head section-heading section-heading--left" data-reveal>
      <span class="spec-sheet__eyebrow">Specifications</span>
      <h2 class="spec-sheet__title" id="specs-title">Product specifications</h2>
      <!-- V9: print affordance — window.print() + the app.css §36 print
           stylesheet turns this page into a printable spec sheet. -->
      <button type="button" class="spec-sheet__print" data-print-spec>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>
        <span>Print spec sheet</span>
      </button>
    </div>

    <dl class="spec-sheet__list" data-reveal>
${specItems}
    </dl>

    <p class="coverage-disclaimer" data-reveal>
      <span class="coverage-disclaimer__label">Coverage note</span>
      <span class="coverage-disclaimer__text">${e(COVERAGE_DISCLAIMER)}</span>
    </p>

    <!-- V15: calculator partial-prefill deep link (?paint=distemper) —
         opens the tool with step 3 already chosen. -->
    <p class="spec-plan" data-reveal>
      <span class="spec-plan__label">Plan your quantity</span>
      <a class="spec-plan__link" href="${relUrl('/paint-calculator/', depth)}?paint=distemper">
        Open the paint calculator, pre-set for Prakritik Distemper
        <span class="spec-plan__arrow" aria-hidden="true">→</span>
      </a>
    </p>
    <!-- V20 §39: contextual colour route — supplied shade references,
         never implying every shade exists in this format. -->
    <p class="spec-plan" data-reveal style="margin-top: 0.5rem;">
      <span class="spec-plan__label">Explore colours</span>
      <a class="spec-plan__link" href="${relUrl('/colours/', depth)}">
        Explore the shade collections
        <span class="spec-plan__arrow" aria-hidden="true">→</span>
      </a>
    </p>
  </div>
</section>

<!-- ===== ASHTA LAABH — the shared typographic eight-benefit grid ===== -->
<section class="section section--haldi-wash distemper-ashta-section" aria-labelledby="distemper-ashta-title">
  <div class="container">
    <div class="distemper-ashta-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Ashta Laabh — अष्ट लाभ</span>
      <h2 class="section-heading__title" id="distemper-ashta-title">Eight benefits of Prakritik Paint</h2>
      <p class="section-heading__desc">
        Benefits as listed in the Prakritik Paint brochure.
      </p>
    </div>

    <ol class="benefits-grid" data-reveal-stagger>
${ashtaItems}
    </ol>
  </div>
</section>

<!-- ===== CROSS-LINK ===== -->
<section class="section section--paper" aria-labelledby="cross-title">
  <div class="container">
    <div class="distemper-cta" data-reveal>
      <div class="distemper-cta__inner">
        <div>
          <span class="distemper-hero__eyebrow">Looking at the other format?</span>
          <h2 class="distemper-cta__title" id="cross-title">Prakritik Emulsion</h2>
          <p class="distemper-cta__body">
            Cow dung-based Emulsion Paint. Coverage ${e(emulsion.coverage)}.
            Supplied in ${e(emulsion.packagingShort)} packs.
          </p>
        </div>
        <div class="distemper-cta__actions">
          <a class="btn btn--secondary" href="${relUrl(emulsion.route, depth)}">View Emulsion</a>
        </div>
      </div>
    </div>
  </div>
</section>

`;
}

// ---- Prakritik Emulsion detail — V4 (reversed) ----
function emulsionBody(depth) {
    const product = getProduct('prakritik-emulsion');
    const distemper = getProduct('prakritik-distemper');

    const specRows = [
        { num: '01', label: 'Packaging',   value: product.packagingShort, note: '1 litre / 4 litre / 10 litre / 20 litre packs' },
        { num: '02', label: 'Colour',      value: product.colour },
        { num: '03', label: 'Finish',      value: product.finish },
        { num: '04', label: 'Drying time', value: product.dryingTime },
        { num: '05', label: 'Coverage',    value: product.coverage, note: '** ' + COVERAGE_DISCLAIMER },
        { num: '06', label: 'V.O.C.',      value: product.voc },
        { num: '07', label: 'Usage',       value: product.usage },
    ];

    const specItems = specRows.map((row) => {
        const note = row.note ? `\n              <small>${e(row.note)}</small>` : '';
        return `        <div class="spec-sheet__item">
          <span class="spec-sheet__num">${e(row.num)}</span>
          <div>
            <dt class="spec-sheet__label">${e(row.label)}</dt>
            <dd class="spec-sheet__value">
              ${e(row.value)}${note}
            </dd>
          </div>
        </div>`;
    }).join('\n');

    const ashtaItems = ASHTA_LAABH.map((benefit, i) => {
        return `        <li class="benefits-grid__item">
          <span class="benefits-grid__num" aria-hidden="true">${pad2(i + 1)}</span>
          <span class="benefits-grid__name">${e(benefit.name)}</span>
          <span class="benefits-grid__deva">${e(benefit.hindi)}</span>
        </li>`;
    }).join('\n');

    // V10: hero media is a clean catalogue plate — white product stage (the
    // real 450×621 pack photo, eager+high-priority, complete) + an
    // exterior-finish strip below.
    const exteriorFinishStripPic = pic('/assets/editorial/exterior-finish-study.webp', '/assets/editorial/exterior-finish-study.jpg',
        '', 1344, 768, depth, 'class="media-strip"');

    return `<style>
  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */
  .editorial-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ===== HERO — REVERSED (product left, copy right — warm env) ===== */
  .product-detail { padding-bottom: clamp(3rem, 6vw, 5rem); }
  .product-detail__hero {
    display: grid; gap: 2rem; padding-top: calc(var(--header-h) + 2rem);
    padding-bottom: 2rem; align-items: center;
  }
  @media (min-width: 1024px) {
    .product-detail__hero {
      grid-template-columns: minmax(0, 11fr) minmax(0, 9fr); gap: clamp(2.5rem, 5vw, 4rem);
    }
    /* Reversed: product is the first child, on the left. */
    .product-detail--warm .product-detail__hero > :first-child { order: 1; }
    .product-detail--warm .product-detail__hero > :last-child  { order: 2; }
  }
  /* V12: media is ONE designed catalogue panel (same language as the home
     product chapters, app.css §14) — soft neutral wall plate tinted with
     the format wash, complete pack anchored toward the base, slim
     wall-finish strip. Hairline border only: no 3px accent stripe,
     no shadow. */
  .product-detail__media {
    display: flex; flex-direction: column;
    /* V81: limewash page ground — cutout bucket floats without a backdrop box. */
    background: var(--limewash);
    border: 1px solid var(--border);
    border-radius: var(--r-panel); overflow: hidden;
  }
  /* V20 §37: landscape catalogue presentation — the new master IS the
     composition (product at native-scale with negative space), so
     contain-fit shows the whole designed plate. Product is never cropped:
     lid, body and base always visible. */
  .product-detail__panel { position: relative; aspect-ratio: 4 / 3; }
  .product-detail__panel img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: contain;
  }
  .product-detail__strip {
    height: clamp(6rem, 13vw, 9rem);
    border-top: 1px solid var(--border);
    overflow: hidden;
    background: var(--limewash);
  }
  .product-detail__strip .media-strip {
    display: block; width: 100%; height: 100%;
    object-fit: cover;
  }
  .product-detail__info { display: flex; flex-direction: column; gap: 0.75rem; }
  .product-detail__name { margin-top: 0.5rem; }
  .product-detail__descriptor { color: var(--leaf); }

  /* ===== SPEC SHEET ===== */
  .emulsion-specs-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .spec-sheet__head { margin-bottom: 1.5rem; }
  .spec-sheet__list { grid-template-columns: minmax(0, 1fr); }

  /* ===== COVERAGE DISCLAIMER ===== */
  .coverage-disclaimer { margin-top: 2rem; border-left-color: var(--leaf); }

  /* ===== ASHTA LAABH — the shared typographic grid (app.css §18) ===== */
  .emulsion-ashta-section { padding-block: clamp(3rem, 6vw, 5rem); }
  .emulsion-ashta-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
</style>

<!-- ===== HERO — REVERSED (warm env) ===== -->
<section class="product-detail product-detail--warm" aria-labelledby="emulsion-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <a href="${relUrl('/products/', depth)}">Products</a><span>›</span>
      <span>Prakritik Emulsion</span>
    </nav>

    <div class="product-detail__hero" data-reveal>
      <figure class="product-detail__media">
        <div class="product-detail__panel">
          <!-- V81: transparent bucket cutout on the limewash ground. -->
          <picture><source type="image/webp" srcset="${assetUrl('/assets/images/client/prakritik-emulsion-single-cut.webp', depth)}"><img class="media-product" src="${assetUrl('/assets/images/client/prakritik-emulsion-single-cut.png', depth)}" alt="Prakritik Emulsion paint pack — a clean single Emulsion bucket from the Prakritik Paint range" width="1122" height="1402" loading="eager" fetchpriority="high" decoding="async"></picture>
        </div>
        <div class="product-detail__strip" aria-hidden="true">
          ${exteriorFinishStripPic}
        </div>
      </figure>

      <div class="product-detail__info">
        <span class="emulsion-hero__eyebrow">Format 02 — Emulsion</span>
        <h1 class="product-detail__name" id="emulsion-title">${e(product.name)}</h1>
        <p class="product-detail__descriptor">${e(product.descriptor)}</p>
        <p class="emulsion-hero__body">
          The emulsion format of the Prakritik Paint family — supplied in
          ${e(product.packagingShort)} packs, with a listed coverage of
          ${e(product.coverage.replace('**', ''))}.
        </p>
        <div class="emulsion-hero__cta-row">
          <a class="btn btn--primary btn--lg"
             href="${relUrl('/contact/', depth)}?interest=prakritik-emulsion">Enquire About Emulsion</a>
          <a class="btn btn--outline" href="${relUrl('/products/', depth)}">View All Products</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SPEC SHEET (numbered 01-07 ruled rows) ===== -->
<section class="section section--paper emulsion-specs-section" aria-labelledby="specs-title">
  <div class="container">
    <div class="spec-sheet__head section-heading section-heading--left" data-reveal>
      <span class="spec-sheet__eyebrow">Specifications</span>
      <h2 class="spec-sheet__title" id="specs-title">Product specifications</h2>
      <!-- V9: print affordance — window.print() + the app.css §36 print
           stylesheet turns this page into a printable spec sheet. -->
      <button type="button" class="spec-sheet__print" data-print-spec>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>
        <span>Print spec sheet</span>
      </button>
    </div>

    <dl class="spec-sheet__list" data-reveal>
${specItems}
    </dl>

    <p class="coverage-disclaimer" data-reveal>
      <span class="coverage-disclaimer__label">Coverage note</span>
      <span class="coverage-disclaimer__text">${e(COVERAGE_DISCLAIMER)}</span>
    </p>

    <!-- V15: calculator partial-prefill deep link (?paint=emulsion) —
         opens the tool with step 3 already chosen. -->
    <p class="spec-plan" data-reveal>
      <span class="spec-plan__label">Plan your quantity</span>
      <a class="spec-plan__link" href="${relUrl('/paint-calculator/', depth)}?paint=emulsion">
        Open the paint calculator, pre-set for Prakritik Emulsion
        <span class="spec-plan__arrow" aria-hidden="true">→</span>
      </a>
    </p>
    <!-- V20 §39: contextual colour route — supplied shade references,
         never implying every shade exists in this format. -->
    <p class="spec-plan" data-reveal style="margin-top: 0.5rem;">
      <span class="spec-plan__label">Explore colours</span>
      <a class="spec-plan__link" href="${relUrl('/colours/', depth)}">
        Explore the shade collections
        <span class="spec-plan__arrow" aria-hidden="true">→</span>
      </a>
    </p>
  </div>
</section>

<!-- ===== ASHTA LAABH — the shared typographic eight-benefit grid ===== -->
<section class="section section--haldi-wash emulsion-ashta-section" aria-labelledby="emulsion-ashta-title">
  <div class="container">
    <div class="emulsion-ashta-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Ashta Laabh — अष्ट लाभ</span>
      <h2 class="section-heading__title" id="emulsion-ashta-title">Eight benefits of Prakritik Paint</h2>
      <p class="section-heading__desc">
        Benefits as listed in the Prakritik Paint brochure.
      </p>
    </div>

    <ol class="benefits-grid" data-reveal-stagger>
${ashtaItems}
    </ol>
  </div>
</section>

<!-- ===== CROSS-LINK ===== -->
<section class="section section--paper" aria-labelledby="cross-title">
  <div class="container">
    <div class="emulsion-cta" data-reveal>
      <div class="emulsion-cta__inner">
        <div>
          <span class="emulsion-hero__eyebrow">Looking at the other format?</span>
          <h2 class="emulsion-cta__title" id="cross-title">Prakritik Distemper</h2>
          <p class="emulsion-cta__body">
            Cow dung-based Distemper Paint. Coverage ${e(distemper.coverage)}.
            Supplied in ${e(distemper.packagingShort)} packs.
          </p>
        </div>
        <div class="emulsion-cta__actions">
          <a class="btn btn--secondary" href="${relUrl(distemper.route, depth)}">View Distemper</a>
        </div>
      </div>
    </div>
  </div>
</section>
`;
}

// ---- Why Prakritik ----
function whyPrakritikBody(depth) {
    const distemper = getProduct('prakritik-distemper');
    const emulsion = getProduct('prakritik-emulsion');
    const groupImage = '/assets/products/prakritik-group.jpg';
    const groupImg = assetUrl(groupImage, depth);

    const ashtaItems = ASHTA_LAABH.map((benefit, i) => {
        return `        <li class="benefits-grid__item">
          <span class="benefits-grid__num" aria-hidden="true">${pad2(i + 1)}</span>
          <span class="benefits-grid__name">${e(benefit.name)}</span>
          <span class="benefits-grid__deva">${e(benefit.hindi)}</span>
        </li>`;
    }).join('\n');

    // V10 picture tags — the zebu art is retired from this page. The hero
    // shows a single quiet finished-wall study; Section 01 grounds the
    // material in a raw plaster surface; Section 03 uses the shared step
    // cards (raw material / paint / finished wall).
    const heroFinishPic = ecoPic('real-wall-pearl', [640, 960, 1280, 1600], '(min-width: 1024px) 50vw, calc(100vw - 2.5rem)', 1280, 1280, 800, "A freshly painted wall in warm cream — Prakritik Paint's natural matte finish", depth, 'class="why-hero__img" loading="eager" fetchpriority="high"');
    const rawMaterialCh1Pic = ecoPic('real-wall-forest', [640, 960, 1280, 1600], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 1280, 1280, 800, "A freshly painted wall in forest green — Prakritik Paint's natural matte finish", depth, 'class="editorial-image"');
    const courtyardCh2Pic = pic('/assets/editorial/courtyard-study.webp', '/assets/editorial/courtyard-study.jpg',
        'Indian limewashed courtyard elevation', 1942, 809, depth, 'class="editorial-image"');
    const rawMaterialFlowPic = ecoPic('rawmat-tree', [640, 960],
        '(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)', 960, 960, 960,
        'Cow dung — the shared starting material for every Gaurikrit direction', depth, 'class="editorial-image"');
    const finishedSurfaceFlowPic = ecoPic('real-wall-neem', [640, 960, 1280, 1600], '(min-width: 1024px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)', 1280, 1280, 800, "A freshly painted wall in leaf green — Prakritik Paint's natural matte finish", depth, 'class="editorial-image"');

    // V16: the Colours of India study moved here from Home (Eco-Paints
    // educational context, §64). Wall-only SVG paint mask + swatches.
    const colourSwatches = COLOUR_STUDY.map((sw) => {
        const id = sw.name.toLowerCase();
        return `        <button type="button"
                class="colours-swatch"
                role="radio"
                aria-checked="false"
                style="background: ${e(sw.hex)};"
                data-shade="${e(sw.hex)}"
                data-shade-name="${e(sw.name)} (${e(sw.label)})"
                data-colour-id="${e(id)}"
                aria-label="${e(sw.name)} — ${e(sw.label)}">
          <span class="colours-swatch__label">${e(sw.name)}</span>
        </button>`;
    }).join('\n');

    return `<style>
  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */
  .editorial-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .editorial-image--contain { object-fit: contain; }

  /* ===== 07 COLOURS OF INDIA (V16 move from home — page-local share row;
     structural colours CSS lives in app.css §19) ===== */
  .colours-share {
    min-height: 2rem;
    margin: 3.5rem 0 0;
    display: flex;
    align-items: center;
  }
  .colours-share .copy-btn { margin-left: 0; }

  /* ===== HERO (V10: single quiet finished-wall study) ===== */
  .why-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }
  .why-hero__container { display: grid; gap: 2rem; align-items: center; }
  @media (min-width: 1024px) {
    .why-hero__container { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }
  }
  .why-hero__lockup { max-width: 42rem; }
  .why-hero__art {
    position: relative; aspect-ratio: 1344/768;
    background: var(--paper); border-radius: var(--r-panel);
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .why-hero__art .why-hero__img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; display: block;
  }
  .why-hero__title { line-height: 1.1; letter-spacing: -0.02em; } /* V48: font-size standardized in app.css */

  /* ===== NUMBERED CHAPTERS ===== */
  .why-chapter {
    display: grid; gap: 2rem; padding-block: clamp(3.5rem, 6vw, 5rem);
  }
  @media (min-width: 1024px) {
    .why-chapter { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 3rem; align-items: start; }
  }
  /* V12: Section 02 TRADITION — the courtyard elevation is the chapter's
     dominant visual: copy ~45 / image ~55 on desktop; copy first, image
     second at every breakpoint. */
  @media (min-width: 1024px) {
    .why-chapter--wide-art { grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); gap: 3rem; align-items: center; }
  }
  .why-chapter__num {
    font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 700; color: var(--haldi-deep); line-height: 1;
  }
  .why-chapter__eyebrow {
    display: block; margin-top: 0.875rem; font-size: 0.75rem;
    font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    color: var(--primary);
  }
  .why-chapter__title {
    margin-top: 1rem; font-family: var(--font-display); /* V26 hallmark 71: nearer what it heads */
    font-size: clamp(1.75rem, 4vw, 2.75rem); line-height: 1.1;
    letter-spacing: -0.02em; text-wrap: balance;
  }
  .why-chapter__body {
    margin-top: 0.75rem; color: var(--fg-muted);
    font-size: 1.0625rem; line-height: 1.75; max-width: 60ch;
  }
  .why-chapter__body p + p { margin-top: 1.25rem; }
  .why-chapter__pull {
    margin-top: 1.5rem; font-family: var(--font-display);
    font-style: italic; font-size: clamp(1.25rem, 2.5vw, 1.625rem);
    line-height: 1.4; color: var(--primary);
    padding-left: 1.5rem; border-left: 3px solid var(--haldi);
  }

  /* === Chapter 01 — MATERIAL: raw-material-study (plaster surface) === */
  .why-material-sample {
    position: relative; aspect-ratio: 1344/768;
    background: var(--paper); border-radius: var(--r-panel);
    overflow: hidden;
  }
  .why-material-sample .editorial-image {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  }
  .why-material-sample__patch,
  .why-material-sample__tag { display: none; }

  /* === Chapter 02 — TRADITION: large courtyard === */
  .why-tradition-art {
    width: 100%; aspect-ratio: 1942/809;
    background: var(--limewash); border-radius: var(--r-panel);
    overflow: hidden;
  }
  .why-tradition-art .editorial-image {
    width: 100%; height: 100%; object-fit: cover; display: block;
  }

  /* === Chapter 03 — MATERIAL TO WALL: 3 step cards (structure in
     app.css §17 .material-step — same cards as the homepage journey) === */
  .why-flow-section { padding-block: clamp(3.5rem, 6vw, 5rem); }
  .why-flow-section .material-steps { margin-top: 2rem; }

  /* === Chapter 04 — ASHTA: the shared typographic grid (app.css §18) === */
  .why-ashta-section { padding-block: clamp(3.5rem, 6vw, 5rem); }
  .why-ashta-section__head { max-width: 48rem; margin-bottom: 2.5rem; }

  /* === Chapter 05 — FORMATS: two real product visuals on quiet
     format-wash grounds (hairline border, no gradient, no accent
     stripe; soft grounded product shadow only). === */
  .why-formats-section { padding-block: clamp(3.5rem, 6vw, 5rem); }
  .why-formats {
    display: grid; gap: 2rem; margin-top: 2rem;
  }
  @media (min-width: 768px) { .why-formats { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
  .why-format-card {
    position: relative;
    background: color-mix(in srgb, var(--paper-cool) 25%, var(--paper));
    border: 1px solid var(--border);
    border-radius: var(--r-panel); overflow: hidden;
    display: flex; align-items: center; justify-content: center; padding: 1.5rem;
    min-height: 22rem;
  }
  .why-format-card--emulsion {
    background: color-mix(in srgb, var(--paper-leaf) 25%, var(--paper));
  }
  .why-format-card .format-product {
    display: block;
    max-height: 26rem; max-width: 100%;
    width: auto; height: auto;
    object-fit: contain;
    filter: drop-shadow(0 10px 16px rgba(34, 36, 27, 0.12));
  }
  .why-format-card__caption {
    position: absolute; bottom: 1rem; left: 1rem;
    background: rgba(250, 248, 241, 0.9); padding: 0.5rem 0.875rem;
    border-radius: var(--r-pill); font-size: 0.8125rem; font-weight: 600;
  }
  .why-format-card--distemper .why-format-card__caption { color: var(--indigo); }
  .why-format-card--emulsion  .why-format-card__caption { color: var(--leaf-deep); }

  /* === Chapter 06 — CONTEXT: typographic band (V20 §68: the generated
     rural-landscape engraving is retired; ruled facts carry the region.) === */
  .why-context-section { padding-block: clamp(3.5rem, 6vw, 5rem); }
  .why-context-facts {
    margin: 0; align-self: center; width: 100%;
    display: grid; gap: 0;
    border-top: 1px solid var(--border);
  }
  .why-context-facts > div {
    display: grid; gap: 0.25rem; padding: 0.875rem 0;
    border-bottom: 1px solid var(--border);
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 640px) {
    .why-context-facts > div { grid-template-columns: 10rem 1fr; gap: 1rem; align-items: baseline; }
  }
  .why-context-facts dt {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--fg-muted);
  }
  .why-context-facts dd { margin: 0; font-family: var(--font-display); font-size: 1.0625rem; }
</style>

<!-- ===== HERO ===== -->
<section class="why-hero bg-limewash" aria-labelledby="why-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Why Prakritik</span>
    </nav>
    <div class="why-hero__container" data-reveal>
      <div class="why-hero__lockup">
        <span class="why-hero__eyebrow"><span class="why-hero__eyebrow-dot" aria-hidden="true"></span>An old Indian material idea</span>
        <hr class="why-hero__rule">
        <h1 class="why-hero__title" id="why-title">An old material idea, reconsidered for modern walls</h1>
        <p class="why-hero__sub">
          Traditional Indian homes have long used cow-dung-based coatings on
          walls and floors. Prakritik Paint brings that material idea into a
          contemporary paint format.
        </p>
      </div>
      <div class="why-hero__art">
        ${heroFinishPic}
      </div>
    </div>

    <!-- V15: chapter index — a quiet book-style contents list linking the
         six chapter headings below. Stays inside the limewash hero band
         (no new section background family). -->
    <nav class="chapter-index" aria-label="Page contents" data-reveal>
      <p class="chapter-index__eyebrow">Contents</p>
      <ol class="chapter-index__list">
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-01-title">
            <span class="chapter-index__num" aria-hidden="true">01</span>
            <span class="chapter-index__name">A natural material for modern walls.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-02-title">
            <span class="chapter-index__num" aria-hidden="true">02</span>
            <span class="chapter-index__name">Limewashed walls, courtyard elevations.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-03-title">
            <span class="chapter-index__num" aria-hidden="true">03</span>
            <span class="chapter-index__name">From a natural material to a finished wall.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-04-title">
            <span class="chapter-index__num" aria-hidden="true">04</span>
            <span class="chapter-index__name">Eight benefits of Prakritik Paint.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-05-title">
            <span class="chapter-index__num" aria-hidden="true">05</span>
            <span class="chapter-index__name">Distemper and Emulsion.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="#chapter-06-title">
            <span class="chapter-index__num" aria-hidden="true">06</span>
            <span class="chapter-index__name">From Bulandshahr, Uttar Pradesh.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li class="chapter-index__item">
          <a class="chapter-index__link" href="${relUrl('/colours/', depth)}">
            <span class="chapter-index__num" aria-hidden="true">07</span>
            <span class="chapter-index__name">Explore the shade collections.</span>
            <span class="chapter-index__arrow" aria-hidden="true">→</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
</section>

<!-- ===== 01 MATERIAL ===== -->
<section class="section section--paper" aria-labelledby="chapter-01-title">
  <div class="container">
    <div class="why-chapter" data-reveal>
      <div>
        <span class="why-chapter__num">01</span>
        <span class="why-chapter__eyebrow">The material</span>
        <h2 class="why-chapter__title" id="chapter-01-title">A natural material for modern walls</h2>
        <div class="why-chapter__body">
          <p>
            Cow dung has a long history of use on walls and floors in India.
          </p>
          <p>
            Gaurikrit offers cow dung-based Prakritik Paint in Distemper and Emulsion formats.
          </p>
        </div>
        <p class="why-chapter__pull">
          Not a novelty. A useful material, reconsidered.
        </p>
      </div>
      <div class="why-material-sample">
        ${rawMaterialCh1Pic}
      </div>
    </div>
  </div>
</section>

<!-- ===== 02 TRADITION — courtyard elevation: copy ~45 / image ~55 ===== -->
<section class="section section--haldi-wash" aria-labelledby="chapter-02-title">
  <div class="container">
    <div class="why-chapter why-chapter--wide-art" data-reveal>
      <div>
        <span class="why-chapter__num">02</span>
        <span class="why-chapter__eyebrow">The tradition</span>
        <h2 class="why-chapter__title" id="chapter-02-title">Limewashed walls, courtyard elevations</h2>
        <div class="why-chapter__body">
          <p>
            Indian vernacular architecture is full of limewashed walls, plinths,
            verandahs, and rectangular openings — plaster, lime and earth.
          </p>
          <p>
            The courtyard study shows a wall surface in an everyday Indian setting.
          </p>
        </div>
      </div>
      <div class="why-tradition-art" aria-hidden="true">
        ${courtyardCh2Pic}
      </div>
    </div>
  </div>
</section>

<!-- ===== 03 MATERIAL TO WALL — 3-panel composition ===== -->
<section class="section section--paper why-flow-section" aria-labelledby="chapter-03-title">
  <div class="container">
    <div data-reveal>
      <span class="why-chapter__num">03</span>
      <span class="why-chapter__eyebrow">Material to wall</span>
      <h2 class="why-chapter__title" id="chapter-03-title">From a natural material to a finished wall</h2>
      <p class="why-chapter__body">
        Natural material, Prakritik Paint, finished walls.
      </p>
    </div>
    <div class="material-steps" data-reveal>
      <article class="material-step">
        <figure class="material-step__figure">
          ${rawMaterialFlowPic}
        </figure>
        <div class="material-step__caption">
          <span class="material-step__num">01</span>
          <h3 class="material-step__title">Natural material</h3>
          <p class="material-step__desc">Cow dung is the material inspiration.</p>
        </div>
      </article>
      <article class="material-step material-step--product">
        <figure class="material-step__figure">
          ${ecoPic('gbp-bucket-pair-v70', [640, 960, 1280, 1536], '(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)', 960, 1536, 770, 'Prakritik Distemper and Emulsion paint buckets — the two-bucket product pair', depth, 'class="material-step__product" ')}
        </figure>
        <div class="material-step__caption">
          <span class="material-step__num">02</span>
          <h3 class="material-step__title">Prakritik Paint</h3>
          <p class="material-step__desc">Available as Distemper and Emulsion.</p>
        </div>
      </article>
      <article class="material-step">
        <figure class="material-step__figure">
          ${finishedSurfaceFlowPic}
        </figure>
        <div class="material-step__caption">
          <span class="material-step__num">03</span>
          <h3 class="material-step__title">Finished wall</h3>
          <p class="material-step__desc">Both are listed for interior and exterior use.</p>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- ===== 04 ASHTA — the shared typographic eight-benefit grid ===== -->
<section class="section section--haldi-wash why-ashta-section" aria-labelledby="chapter-04-title">
  <div class="container">
    <div class="why-ashta-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Ashta Laabh — अष्ट लाभ</span>
      <h2 class="section-heading__title" id="chapter-04-title">Eight benefits of Prakritik Paint</h2>
      <p class="section-heading__desc">
        Benefits as listed in the Prakritik Paint brochure.
      </p>
    </div>
    <ol class="benefits-grid" data-reveal-stagger>
${ashtaItems}
    </ol>
  </div>
</section>

<!-- ===== 05 FORMATS — real product visuals ===== -->
<section class="section section--paper why-formats-section" aria-labelledby="chapter-05-title">
  <div class="container">
    <div data-reveal>
      <span class="why-chapter__num">05</span>
      <span class="why-chapter__eyebrow">Two formats</span>
      <h2 class="why-chapter__title" id="chapter-05-title">Distemper and Emulsion</h2>
      <p class="why-chapter__body">
        Two paint formats, one material idea. Both are listed for
        interior and exterior walls.
      </p>
    </div>

    <div class="why-formats" data-reveal-stagger>
      <div class="why-format-card why-format-card--distemper">
        ${ecoPic('gbp-bucket-trio-v70', [640, 960, 1280, 1536], '(min-width: 768px) 45vw, calc(100vw - 2.5rem)', 1280, 1536, 1024, 'Prakritik Distemper and Emulsion paint buckets — the three-bucket product group on a wooden floor', depth, 'class="format-product" ')}
        <span class="why-format-card__caption">${e(distemper.packagingShort)} packs</span>
      </div>
      <div class="why-format-card why-format-card--emulsion">
        ${ecoPic('gbp-bucket-trio-v70', [640, 960, 1280, 1536], '(min-width: 768px) 45vw, calc(100vw - 2.5rem)', 1280, 1536, 1024, 'Prakritik Distemper and Emulsion paint buckets — the three-bucket product group on a wooden floor', depth, 'class="format-product" ')}
        <span class="why-format-card__caption">${e(emulsion.packagingShort)} packs</span>
      </div>
    </div>

    <!-- V18 §21: Explore Colours — the end of the paint/formats story.
         V88: promoted to the unmissable shade banner (deep-linking chips). -->
    <div class="colour-cta" data-reveal style="margin-top: 2rem;">
      <div class="colour-cta__intro">
        <span class="colour-cta__eyebrow">Colour Collections</span>
        <h3 class="colour-cta__title">Colours Inspired by Nature</h3>
        <p class="colour-cta__body">
          Two shade collections — <strong>12 Signature shades</strong>
          and a <strong>Premium collection in five groups</strong> — previewed
          live on the wall.
        </p>
      </div>
${colourCtaPanel(depth)}
    </div>
  </div>
</section>

<!-- ===== 06 CONTEXT — framed editorial context band (regional context,
     never company premises): copy ~4 / band ~8 on desktop ===== -->
<section class="section section--limewash why-context-section" aria-labelledby="chapter-06-title">
  <div class="container">
    <div class="why-chapter" data-reveal>
      <div>
        <span class="why-chapter__num">06</span>
        <span class="why-chapter__eyebrow">Context</span>
        <h2 class="why-chapter__title" id="chapter-06-title">From Bulandshahr, Uttar Pradesh</h2>
        <div class="why-chapter__body">
          <p>
            Prakritik Paint is made by ${e(COMPANY.legalName)}, in
            ${e(COMPANY.address[3] || '')}, ${e(COMPANY.address[4] || '')}.
            The company address is in Bulandshahr, Uttar Pradesh.
          </p>
        </div>
        <div class="mission-band__cta" style="margin-top: 1.5rem;">
          <a class="btn btn--primary" href="${relUrl('/products/', depth)}">Explore Products</a>
          <a class="btn btn--outline" href="${relUrl('/about/', depth)}">Our Story</a>
        </div>
      </div>
      <!-- V20 §68: the generated rural-landscape illustration is retired —
           no image is better than a misleading one. The closing band is
           typographic: strong copy + ruled company facts, no fake rural
           photography, no engraving. -->
      <dl class="why-context-facts" data-reveal>
        <div>
          <dt>Company</dt>
          <dd>${e(COMPANY.legalName)}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>${e(COMPANY.address[3] || '')}, ${e(COMPANY.address[4] || '')}</dd>
        </div>
        <div>
          <dt>Registered</dt>
          <dd>GSTIN ${e(COMPANY.gstin)}</dd>
        </div>
      </dl>
    </div>
  </div>
</section>

`;
}

// ---- About — V4 ----
function aboutBody(depth) {
    const address = COMPANY.address;
    const addressLine = address.slice(0, 6).join('\n');

    return `<style>
  .story-page { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1rem; }
  /* V87: client — "too much space": remove redundant .story-hero padding-top (~116px dead space).
     V89: client — hero layout improvement: centre the lockup against the taller
     hero image (was top-aligned with ~145px dead zone under the subtitle). */
  .story-page .story-hero { padding-top: 0; padding-bottom: 0.75rem; align-items: center; }
  .story-hero {
    display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) {
    /* V70: widen text column from 5fr to 7fr so hero title fits on 2 lines (PDF p9) */
    .story-hero { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2.5rem, 5vw, 5rem); }
  }
  .story-hero__lockup { display: flex; flex-direction: column; gap: 0.375rem; }
  /* V81: client — "why too much space been left, marked as green": quote→title gap trimmed. */
  .story-hero__quote {
    font-family: var(--font-display); font-size: clamp(1rem, 2vw, 1.25rem);
    font-style: italic; color: var(--forest); line-height: 1.5;
    border-left: 3px solid var(--haldi); padding-left: 1rem; max-width: 36rem;
  }
  .story-hero__title {
    font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 700; letter-spacing: -0.02em; line-height: 1.1;
    text-wrap: balance; color: var(--primary);
  }
  .story-hero__subtitle {
    font-size: clamp(1rem, 2vw, 1.25rem); color: var(--fg-muted);
    line-height: 1.4; max-width: 36rem;
  }
  /* V89: hero CTAs — same device as the colours/sustainability heroes. */
  .story-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  .story-hero__image {
    position: relative; aspect-ratio: 5 / 4; overflow: hidden;
    border-radius: var(--r-panel); background: var(--paper-warm);
    box-shadow: 0 4px 24px rgba(16, 47, 32, 0.12);
  }
  .story-hero__image img { width: 100%; height: 100%; object-fit: cover; display: block; }
  /* V81 trimmed. V87: client — "too much space": further trim. */
  .story-section { padding-block: clamp(1.25rem, 2.5vw, 2rem); }
  .story-section__inner { max-width: 48rem; margin: 0 auto; }
  /* V68: opening narrative — widen to fill page width */
  .story-section__inner--wide { max-width: 72rem; }
  .story-section__inner--wide .story-section__body { max-width: none; }
  /* V69: Section 5 — also widen to fill page width (override --forest 42rem cap) */
  .story-section__inner--wide.story-section__inner--forest { max-width: 72rem; }
  .story-section__num {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--haldi); margin-bottom: 0.5rem;
  }
  .story-section__title {
    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem);
    font-weight: 700; letter-spacing: -0.01em; line-height: 1.2;
    margin-bottom: 0.5rem; text-wrap: balance;
  }
  .story-section__body {
    font-size: clamp(1rem, 1.5vw, 1.125rem); line-height: 1.75;
    color: var(--fg); max-width: 42rem;
  }
  .story-section__body p { margin-bottom: 1rem; text-align: justify; hyphens: auto; }
  .story-section__list { list-style: none; padding: 0; margin: 0 0 1rem 0; }
  .story-section__list li { position: relative; padding-left: 1.5rem; margin-bottom: 0.625rem; text-align: justify; line-height: 1.6; }
  .story-section__list li::before { content: ''; position: absolute; left: 0; top: 0.55em; width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--haldi); }
  .story-section__body p:last-child { margin-bottom: 0; }
  .story-section__image {
    margin-top: 1.25rem; position: relative; overflow: hidden;
    border-radius: var(--r-panel); background: var(--paper-warm);
    box-shadow: 0 2px 16px rgba(16, 47, 32, 0.08);
  }
  .story-section__image picture { display: block; }
  .story-section__image img { width: 100%; height: auto; display: block; }
  .story-section__image--contain img { object-fit: contain; max-height: 36rem; }
  .story-section__image figcaption {
    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em; font-style: italic;
  }
  /* Alternating layouts — V88: client "too much empty space in sections":
     text takes the wide 7fr track, image the 5fr track (image side still
     alternates); copy centres vertically against the image so no column
     shows a dead zone below it. */
  .story-section--alt .story-section__inner {
    max-width: none; display: grid; gap: clamp(1.25rem, 3vw, 2.5rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) {
    .story-section--alt .story-section__inner { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
    .story-section--alt-reverse .story-section__inner { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
  }
  .story-section--alt .story-section__copy { order: 1; }
  .story-section--alt .story-section__image { order: 2; margin-top: 0; }
  .story-section--alt .story-section__copy { order: 1; }
  .story-section--alt .story-section__image { order: 2; margin-top: 0; }
  @media (min-width: 1024px) {
    .story-section--alt-reverse .story-section__copy { order: 2; }
    .story-section--alt-reverse .story-section__image { order: 1; margin-top: 0; }
  }
  /* V71: re-enabled display:contents layout for full-width section headings (PDF p11)
     Heading + num span full page width; body + image side-by-side below.
     Safe now that V66 uses portrait/square images (no landscape gap issue).
     V71b: explicit grid-row: 3 on body+image — fixes sparse auto-placement bug
     that put body and image in different rows. */
  .story-section--alt .story-section__copy { display: contents; }
  .story-section--alt .story-section__num,
  .story-section--alt .story-section__title,
  .story-section--alt .concept-qualifier { grid-column: 1 / -1; }
  .story-section--alt .story-section__title { max-width: none; }
  /* V78: the 2-column body/image placement is DESKTOP-ONLY. At mobile the
     1-column grid must let body + image stack naturally — the previous
     unconditional grid-column:2 on the image forced an implicit 0px track
     that collapsed the text column to ~0 width. */
  @media (min-width: 1024px) {
    .story-section--alt .story-section__body { grid-column: 1; grid-row: 3; max-width: none; }
    .story-section--alt .story-section__image { grid-column: 2; grid-row: 3; margin-top: 0; }
    .story-section--alt-reverse .story-section__body { grid-column: 2; }
    .story-section--alt-reverse .story-section__image { grid-column: 1; }
  }

  /* V71: highlighted closing line for story paragraphs (PDF p11) */
  .story-section__body > p.story-section__closing {
    font-weight: 600;
    color: var(--forest);
    background: color-mix(in srgb, var(--haldi) 8%, transparent);
    border-left: 3px solid var(--haldi);
    padding: 0.75rem 1rem;
    margin-top: 1rem;
    border-radius: 0.25rem;
  }
  .story-section__body--forest > p.story-section__closing {
    color: var(--paper);
    /* V81: client — "this is the closing statement to highlighted". */
    background: color-mix(in srgb, var(--haldi) 28%, transparent);
    border-left-color: var(--haldi);
    font-size: 1.0625em;
    padding: 1rem 1.25rem;
  }
  /* V94: client (2026-12-08) — remove the highlight from the Section 5
     closing line ("Not merely by manufacturing…"): keep the closing
     weight and paper colour, drop the background box and the bar. */
  .story-section__body--forest > p.story-section__closing--plain {
    background: none;
    border-left: 0;
    padding: 0;
  }
  /* V81: client — "no need to justify this": the defining statement is centered. */
  .story-closing__statement { text-align: center; hyphens: none; }
  /* Forest section scoped classes (V38: explicit contrast — no opacity dimming) */
  .story-section__inner--forest { color: var(--paper); max-width: 42rem; margin-inline: auto; }
  .story-section__num--forest { color: var(--haldi); }
  .story-section__title--forest { color: var(--paper); }
  .story-section__body--forest { color: var(--paper); }
  .story-section__body--forest p { color: var(--paper); }
  .story-section__body--forest strong,
  .story-section__body--forest em { color: var(--paper); }
  .story-section__sequence {
    text-align: center; font-weight: 600; font-size: 1.125em; line-height: 1.6;
    color: var(--paper); padding: 1rem 0; border-top: 1px solid color-mix(in srgb, var(--paper) 20%, transparent); border-bottom: 1px solid color-mix(in srgb, var(--paper) 20%, transparent);
  }
  @media (max-width: 768px) {
    .story-section__sequence { font-size: 0.875em; line-height: 1.8; }
  }

  .story-closing { padding-block: clamp(2rem, 4vw, 3rem); text-align: center; }
  .story-closing__intro {
    text-align: center; font-size: clamp(0.875rem, 1.5vw, 1rem);
    color: var(--fg-muted); letter-spacing: 0.1em; text-transform: uppercase;
    margin-bottom: 1rem;
  }
  .story-closing__statement {
    font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 700; font-style: italic; line-height: 1.35;
    color: var(--forest); max-width: 42rem; margin: 0 auto; text-wrap: balance;
    padding: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 3vw, 3rem);
    background: color-mix(in srgb, var(--haldi) 8%, var(--paper));
    border-left: 3px solid var(--haldi);
    border-radius: var(--r-card);
  }
  .story-closing__divider { width: 3rem; height: 2px; background: var(--haldi); margin: 1.5rem auto; }
  /* V88: company ledger trimmed from the full global section rhythm to
     match the tightened story-section rhythm. Scoped to this page. */
  .company-plate-section { padding-block: clamp(2rem, 4vw, 3rem); }
  .concept-qualifier {
    display: inline-block; font-size: 0.6875rem; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-muted);
    background: color-mix(in srgb, var(--haldi) 10%, transparent);
    padding: 0.25rem 0.625rem; border-radius: 0.1875rem; margin-bottom: 1rem;
    border: 1px solid color-mix(in srgb, var(--haldi) 30%, transparent);
  }
  .product-status-inline {
    font-size: 0.75rem; font-weight: 600; color: var(--forest);
    background: color-mix(in srgb, var(--haldi) 12%, transparent);
    padding: 0.125rem 0.5rem; border-radius: 0.1875rem; white-space: nowrap;
  }
</style>

<section class="story-page bg-limewash" aria-labelledby="story-hero-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>&rsaquo;</span>
      <span>Our Story</span>
    </nav>
    <div class="story-hero" data-reveal>
      <div class="story-hero__lockup">
        <p class="story-hero__quote">
          &ldquo;The cow that nourished us for years should never lose her worth when she stops giving milk&rdquo;
        </p>
        <h1 class="story-hero__title" id="story-hero-title">When Reverence<br>Becomes Responsibility</h1>
        <p class="story-hero__subtitle">A Story of Compassion, Circularity &amp; a Sustainable India</p>
        <div class="story-hero__ctas">
          <a class="btn btn--primary" href="${relUrl('/products/', depth)}">Explore the Ecosystem</a>
          <a class="btn btn--secondary" href="${relUrl('/contact/', depth)}">Talk to Us</a>
        </div>
      </div>
      <figure class="story-hero__image">
        ${ecoPic('story-gir-cow-calf', [640, 960, 1254], '(min-width: 1024px) 50vw, calc(100vw - 2.5rem)', 960, 1254, 1254, 'A Gir cow and calf at golden hour — the opening image of the Gaurikrit story', depth, 'fetchpriority="high" ')}
      </figure>
    </div>
  </div>
</section>

<section class="section section--paper story-section">
  <div class="container">
    <div class="story-section__inner story-section__inner--wide">
      <div class="story-section__body">
        <p>For centuries, we have worshipped the cow as a mother. But somewhere along the journey of modernization, we began to forget what it truly means to care for her.</p>
        <p>In Indian civilization, the cow has never been merely an animal. She has been revered as <em>Gau Mata</em> &mdash; a symbol of nourishment, compassion, abundance. Deeply woven into our traditions, she has been associated with divine presence, agricultural prosperity, and the very foundation of rural life.</p>
        <p>She gave us so much. Yet today, we must ask ourselves one uncomfortable question:</p>
        <p><strong>What happens to Gau Mata when she can no longer give us milk?</strong></p>
      </div>
    </div>
  </div>
</section>

<section class="section section--limewash story-section story-section--alt">
  <div class="container">
    <div class="story-section__inner">
      <div class="story-section__copy">
        <span class="story-section__num">Section 1</span>
        <h2 class="story-section__title">Restoring the Dignity of Gau Mata</h2>
        <div class="story-section__body">
          <p>Across India, countless cows face abandonment when they grow old or stop producing milk.</p>
          <p>For a farmer struggling with rising costs, maintaining a non-milking cow can become an economic burden. Fodder, shelter, veterinary care and daily maintenance continue, even when income from milk, stops.</p>
          <p>And so, an animal once considered an essential part of the family may find herself wandering through crowded streets, searching for food among garbage, exposed to traffic, disease and neglect.</p>
          <p><em>How can an animal we worship, become an animal we abandon?</em></p>
          <p>We believe that reverence must be expressed not only through rituals and traditions, but through meaningful action.</p>
          <p>A cow&rsquo;s dignity should never depend on her ability to produce milk.</p>
          <p class="story-section__closing">Her value must continue throughout her life.</p>
        </div>
      </div>
      <figure class="story-section__image">
        ${ecoPic('story-farmer-cow-14', [640, 864], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 864, 864, 1080, 'A Gir cow and her calf standing together in a village courtyard at golden hour — the bond at the heart of Gau Mata welfare', depth, 'loading="eager"')}
        <figcaption>Golden hour with a Gir cow and her calf — the bond at the heart of Gau Mata welfare.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section section--paper story-section story-section--alt story-section--alt-reverse">
  <div class="container">
    <div class="story-section__inner">
      <div class="story-section__copy">
        <span class="story-section__num">Section 2</span>
        <h2 class="story-section__title">Giving Farmers a Reason to Care &mdash; Turning Compassion into Livelihood</h2>
        <div class="story-section__body">
          <p>Through modern innovation, GAURIKRIT&reg; transforms natural resources into sustainable products &mdash; including cow-dung logs, bio-briquettes, eco-friendly paints, and biodegradable utility products.</p>
          <p>Our biomass fuel solutions aim to reduce dependence on conventional firewood, help protect trees, and promote responsible energy alternatives.</p>
          <p>What was once considered waste becomes a resource. What was once a burden becoming an opportunity.</p>
          <p>
            <span class="product-status-inline">Bio-Briquettes: Futureline &middot; Not yet in production</span><br>
            <span class="product-status-inline">Eco Utility Products: Futureline &middot; Not yet in production</span><br>
            <span class="product-status-inline">Cow-Dung Logs: Development direction</span>
          </p>
        </div>
      </div>
      <figure class="story-section__image">
        ${ecoPic('story-cow-calf-2', [640, 960, 1254], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 960, 1254, 1254, 'A Gir cow and calf at golden hour — representing the natural bond that sustains rural livelihoods', depth, 'loading="eager"')}
        <figcaption>A Gir cow and calf at golden hour — the natural bond that sustains rural livelihoods.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section section--limewash story-section story-section--alt">
  <div class="container">
    <div class="story-section__inner">
      <div class="story-section__copy">
        <span class="story-section__num">Section 3</span>
        <h2 class="story-section__title">Saving Trees by Rethinking Fuel: From Cow Dung to Green Energy</h2>
        <div class="story-section__body">
          <p>Every tree has a story.</p>
          <p>It absorbs carbon dioxide, supports biodiversity, protects soil, and provides essential ecological benefits.</p>
          <p>Yet millions of trees continue to be used as fuel, placing increasing pressure on our natural resources. When agricultural and livestock by-products can be transformed into valuable fuel, why depend on firewood?</p>
          <p>This belief inspired GAURIKRIT&reg; to focus on renewable biomass-based fuel solutions. Through products such as Cow-Dung Logs, Bio-Briquettes, and other biomass fuels, we aim to provide sustainable alternatives to conventional firewood and selected fossil-based fuels wherever technically and environmentally suitable.</p>
          <p>Our vision is simple: Reduce dependence on wood-based fuel, encourage responsible use of biomass resources, and support cleaner, more efficient energy practices.</p>
          <p class="story-section__closing">We believe the future of energy should not come at the cost of our forests. Every alternative to harvested firewood helps protect trees, and every underutilized resource transformed into useful energy brings us one step closer to a more sustainable and circular future.</p>
        </div>
      </div>
      <figure class="story-section__image">
        ${ecoPic('story-product-showcase', [640, 960, 1024], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 960, 960, 960, 'Gaurikrit showcase poster — Prakritik Paint (eco-friendly cow-dung paint), Dhoop Cups, cow-dung logs and diyas, and biodegradable cups made from natural materials', depth, 'loading="eager"')}
        <figcaption>Gaurikrit natural products — from cow-dung paint to everyday biodegradable alternatives.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section section--paper story-section story-section--alt story-section--alt-reverse">
  <div class="container">
    <div class="story-section__inner">
      <div class="story-section__copy">
        <span class="story-section__num">Section 4</span>
        <h2 class="story-section__title">Cleaner Streets, Healthier Communities &mdash; Giving Waste a Purpose</h2>
        <div class="story-section__body">
          <p>In many Indian towns and cities, abandoned cattle are a familiar sight.</p>
          <p>They wander along roads, gather near garbage dumps, and sometimes feed on plastic and contaminated waste.</p>
          <p>Their unmanaged dung and urine can contribute to sanitation problems in public spaces, while their presence on busy roads creates risks for both animals and people.</p>
          <p>But the problem is not the cow.</p>
          <p>The problem is a system that has failed to recognize the value of what she naturally produces.</p>
          <p>We envision a different approach.</p>
          <p>What was once left unattended can become an input for useful products.</p>
          <p>What was once considered a sanitation burden can become a source of livelihood.</p>
          <p>What was once discarded can become part of a sustainable manufacturing ecosystem.</p>
          <p>We do not see cow dung as waste. We see an opportunity waiting to be transformed.</p>
          <p class="story-section__closing">Our aspiration is to support cleaner communities, healthier surroundings, and a more dignified existence for cattle.</p>
        </div>
      </div>
      <figure class="story-section__image">
        ${ecoPic('cow-dung-pile1', [640, 960, 1254], '(min-width: 1024px) 45vw, calc(100vw - 2.5rem)', 1254, 1254, 1254, 'A cow-dung pile in front of a natural waste processing unit — raw material becoming a resource instead of waste', depth, 'loading="eager"')}
        <figcaption>Natural waste processing — cow dung moves from overlooked waste to useful resource.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section section--forest story-section">
  <div class="container">
    <div class="story-section__inner story-section__inner--forest story-section__inner--wide">
      <span class="story-section__num story-section__num--forest">Section 5</span>
      <h2 class="story-section__title story-section__title--forest">From India&rsquo;s Traditions to India&rsquo;s Tomorrow &mdash; Building a Circular Economy</h2>
      <div class="story-section__body story-section__body--forest">
        <p>India has always understood something that the modern world is rediscovering:</p>
        <p>Nature operates in cycles, not in waste. What comes from the earth can often return to the earth or be transformed into something useful.</p>
        <p>Through cow-dung-based products, renewable biomass fuels, eco-friendly paints, biodegradable utility products, and future sustainable technologies, we envision an ecosystem where natural resources are continuously reimagined for productive use.</p>
        <p>An ecosystem that connects:</p>
        <p class="story-section__sequence">
          Animal Welfare &rarr; Farmer Livelihoods &rarr; Resource Recovery &rarr; Sustainable Products &rarr; Environmental Responsibility &rarr; National Growth
        </p>
        <p>This is the circular economy we want to help build...</p>
        <ul class="story-section__list">
          <li>One where farmers become stakeholders in sustainability.</li>
          <li>One where rural resource creates new economic opportunities.</li>
          <li>One where innovation supports resource conservation and responsible energy production.</li>
          <li>One where traditional Indian knowledge becomes the foundation for modern sustainable enterprise.</li>
          <li>And one where India&rsquo;s economic progress can advance alongside environmental stewardship.</li>
        </ul>
        <p>We aspire to contribute to a more self-reliant, resource-efficient, and environmentally responsible India.</p>
        <p class="story-section__closing story-section__closing--plain">Not merely by manufacturing products, but by helping create value from resources that society has overlooked.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper story-closing">
  <div class="container">
    <p class="story-closing__intro">One statement that could define GAURIKRIT&reg; for generations</p>
    <p class="story-closing__statement">
      &ldquo;She Gave Us a Lifetime of Nourishment.<br>
      We Owe Her a Lifetime of Dignity&rdquo;
    </p>
    <div class="story-closing__divider"></div>
    <p style="font-size: 0.875rem; color: var(--fg-muted); letter-spacing: 0.1em; text-transform: uppercase;">
      GAURIKRIT&reg; &mdash; Redefining Resources. Regenerating the Future.
    </p>
  </div>
</section>

<section class="section section--paper company-plate-section" aria-labelledby="company-info-title">
  <div class="container">
    <div class="company-plate__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Company information</span>
      <h2 class="section-heading__title" id="company-info-title">A registered Indian company</h2>
    </div>
    <dl class="company-plate" data-reveal>
      <div class="company-plate__row">
        <dt>Legal name</dt>
        <dd>${e(COMPANY.legalName)}</dd>
      </div>
      <div class="company-plate__row">
        <dt>Brand name</dt>
        <dd>${e(COMPANY.name)} &middot; ${e(COMPANY.devanagari)}</dd>
      </div>
      <div class="company-plate__row">
        <dt>GSTIN</dt>
        <dd>${e(COMPANY.gstin)}</dd>
      </div>
      <div class="company-plate__row">
        <dt>Email</dt>
        <dd><a href="mailto:${e(COMPANY.email)}">${e(COMPANY.email)}</a></dd>
      </div>
      ${COMPANY.phones.map((phone, i) => `      <div class="company-plate__row">
        <dt>${i === 0 ? 'Phone' : 'Phone (alternate)'}</dt>
        <dd><a href="tel:${e(phone.replace(/ /g, ''))}">${e(phone)}</a></dd>
      </div>`).join('\n')}
      <div class="company-plate__row">
        <dt>Registered address</dt>
        <dd class="company-plate__address">${e(addressLine)}</dd>
      </div>
    </dl>
    <div class="company-info__actions" style="margin-top: 2.5rem;">
      <a class="btn btn--primary" href="${relUrl('/contact/', depth)}">Talk to Us</a>
      <a class="btn btn--secondary" href="${relUrl('/contact/', depth)}">Partners</a>
      <a class="btn btn--secondary" href="${relUrl('/products/', depth)}">Explore the Ecosystem</a>
    </div>
  </div>
</section>
`;
}


function forBusinessBody(depth) {
    const phones = COMPANY.phones;

    const audiences = [
        { num: '01', title: 'Distributors & Dealers',
          desc: 'Bring Prakritik Paint — and future Gaurikrit families — to your market.' },
        { num: '02', title: 'Architects & Contractors',
          desc: 'Discuss product and project requirements for residential, commercial, or institutional work.' },
        { num: '03', title: 'Institutions, CSR & NGOs',
          desc: 'Talk to Gaurikrit about institutional or sustainability-led projects.' },
        { num: '04', title: 'Industries & Sustainability Partners',
          desc: 'Explore collaboration around cow-dung-based bio-products and material directions.' },
    ];

    // V20 §58: universal practical details — wall area / paint format are
    // NOT universal; they remain in the FORM as conditional fields shown
    // only for Eco-Paints interest.
    const helpfulInclude = [
        { label: 'Interest',           hint: 'Eco-Paints, Cow-Dung Logs, Bio-Briquettes, Eco Utility Products, distribution or collaboration' },
        { label: 'City / market',      hint: 'Where the requirement is located' },
        { label: 'Use case / requirement', hint: 'What your organisation needs' },
        { label: 'Approximate quantity', hint: 'If known' },
    ];

    const audienceCards = audiences.map((a) => `        <div class="audience-card">
          <span class="audience-card__num">${e(a.num)}</span>
          <h3 class="audience-card__title">${e(a.title)}</h3>
          <p class="audience-card__desc">${e(a.desc)}</p>
        </div>`).join('\n');

    const helpfulItems = helpfulInclude.map((item) => `        <li class="biz-practical__item">
          <span class="biz-practical__item-label">${e(item.label)}</span>
          <span class="biz-practical__item-hint">${e(item.hint)}</span>
        </li>`).join('\n');

    const phoneAsideRows = phones.map((phone, i) => `        <div class="biz-aside-card__row">
          <dt>${i === 0 ? 'Phone' : 'Phone (alternate)'}</dt>
          <dd><a href="tel:${e(phone.replace(/ /g, ''))}">${e(phone)}</a></dd>
        </div>`).join('\n');

    // V23: four s in a 2x2 mat grid —
    // the same official product posters as the hero carousel.
    const bizTiles = [
        { stem: 'eco-paints-pair', w: 1280, h: 800 },
        { stem: 'gocast-material', w: 960, h: 640 },
        { stem: 'gbp-bio-briquettes', w: 1024, h: 1024 },
        { stem: 'showcase-utility', w: 1022, h: 1095 },
    ];
    const bizHeroPic = `<div class="biz-hero__ecosystem" role="img" aria-label="The Gaurikrit material ecosystem — Eco-Paints, Cow-Dung Logs, Bio-Briquettes (Futureline) and Eco Utility Products (Futureline)">
${bizTiles.map((t) => `          <figure class="biz-hero__tile">
            ${ecoPic(t.stem, [640, 960], '(min-width: 1024px) 34vw, calc(100vw - 2.5rem)', 960, t.w, t.h, '', depth)}
          </figure>`).join('\n')}
        </div>`;

    const interestOptions = Object.entries(INTEREST_OPTIONS).map(
        ([value, label]) => `                <option value="${e(value)}">${e(label)}</option>`,
    ).join('\n');

    return `<style>
  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */
  .editorial-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ===== HERO (V23: text left / 2x2 client-artwork tile grid right) ===== */
  .biz-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }
  @media (min-width: 1024px) { .biz-hero { padding-bottom: 2.5rem; } }
  .biz-hero__container { display: grid; gap: 2rem; align-items: center; }
  @media (min-width: 1024px) {
    .biz-hero__container { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }
  }
  .biz-hero__lockup { max-width: 42rem; }
  .biz-hero__art { padding: 0; background: none; border: 0; }
  /* V23: four s in a 2x2 mat grid —
     same reading as the homepage portfolio; nothing cropped (16:9 tiles
     + object-fit:contain keep every label/claim fully visible). */
  .biz-hero__ecosystem {
    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 4px;
  }
  .biz-hero__tile {
    margin: 0; overflow: hidden;
    background: var(--paper-warm);
    border: 1px solid var(--border); border-radius: 0.25rem;
    aspect-ratio: 16 / 9;
  }
  .biz-hero__tile picture { display: block; width: 100%; height: 100%; margin: 0; }
  .biz-hero__tile img {
    display: block; width: 100%; height: 100%;
    object-fit: contain; object-position: center;
  }

  /* ===== AUDIENCES ===== */
  .biz-audiences-section { padding-block: clamp(3.5rem, 6vw, 5rem); }
  .biz-audiences__head { max-width: 48rem; margin-bottom: 2.5rem; }

  /* ===== PRACTICAL SECTION ===== */
  .biz-practical { padding-block: clamp(2.75rem, 5vw, 4.25rem); }
  .biz-practical__grid {
    display: grid; gap: 2rem; align-items: start;
  }
  @media (min-width: 768px) {
    .biz-practical__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }
  }
  .biz-practical__head { max-width: 36rem; }
  .biz-practical__title {
    font-family: var(--font-display); font-size: clamp(1.75rem, 4vw, 2.5rem);
    line-height: 1.1; letter-spacing: -0.02em; text-wrap: balance;
  }
  .biz-practical__body {
    margin-top: 1rem; color: var(--fg-muted); line-height: 1.65;
  }
  .biz-practical__list {
    display: grid; gap: 0;
    border-top: 1px solid var(--border);
  }
  .biz-practical__item {
    display: grid; gap: 0.5rem; padding: 1rem 0;
    border-bottom: 1px solid var(--border);
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 768px) {
    .biz-practical__item { grid-template-columns: 14rem 1fr; gap: 1rem; align-items: baseline; }
  }
  .biz-practical__item-label {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--fg-muted);
  }
  .biz-practical__item-hint { font-size: 0.9375rem; color: var(--fg); }

  /* ===== FORM ===== */
  .biz-form-section { padding-block: clamp(2.5rem, 4vw, 3.5rem) 5rem; }
  .biz-form-layout__aside { display: flex; flex-direction: column; gap: 1.5rem; }
  .biz-form-layout__aside .help-cta { padding: 1.5rem; }
  .biz-form-card {
    background: var(--paper); border: 1px solid var(--border);
    border-radius: var(--r-panel); padding: 2rem;
    box-shadow: 0 8px 24px -8px rgba(34, 36, 27, 0.12);
  }
  @media (min-width: 768px) { .biz-form-card { padding: 2.5rem; } }
  .biz-form-card__intro { font-size: 0.875rem; color: var(--fg-muted); margin-bottom: 2rem; }
  .biz-form-card__intro .req { color: var(--mitti); }
  .form-grid { gap: 1.5rem; }
  .biz-form-card .form-input,
  .biz-form-card .form-select,
  .biz-form-card .form-textarea {
    transition: border-color var(--dur), box-shadow var(--dur);
  }
  .biz-form-card .form-input:focus,
  .biz-form-card .form-select:focus,
  .biz-form-card .form-textarea:focus {
    outline: 0;
    border-color: var(--forest);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 25%, transparent);
  }
  .biz-aside-card {
    border-top: 1px solid var(--border); padding: 0; background: transparent;
  }
  .biz-aside-card__row { padding-block: 1rem; border-bottom: 1px solid var(--border); }
  .biz-aside-card dt { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fg-muted); }
</style>

<!-- ===== HERO (V16 §41: "Build with Gaurikrit." — the whole ecosystem) ===== -->
<section class="biz-hero bg-limewash" aria-labelledby="biz-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Partners</span>
    </nav>
    <div class="biz-hero__container" data-reveal>
      <div class="biz-hero__lockup">
        <span class="biz-hero__eyebrow"><span class="biz-hero__eyebrow-dot" aria-hidden="true"></span>Partners</span>
        <hr class="biz-hero__rule">
        <h1 class="biz-hero__title" id="biz-title">Build with Gaurikrit</h1>
        <p class="biz-hero__sub">
          For distributors, dealers, architects, contractors, institutions,
          industries and sustainability partners. Talk to us about
          Eco-Paints today — and the Cow-Dung Logs, Bio-Briquettes and Eco Utility Products
          directions as they develop. Bio-Briquettes and Eco Utility Products
          are Futureline product directions, not yet in production.
        </p>
        <div class="biz-hero__ctas">
          <a class="btn btn--primary btn--lg" href="#enquire">Discuss a Project</a>
          <a class="btn btn--secondary" href="${relUrl('/products/', depth)}">Explore the Ecosystem</a>
        </div>
      </div>
      <div class="biz-hero__art" aria-hidden="true">
        ${bizHeroPic}
      </div>
    </div>
  </div>
</section>

<!-- ===== AUDIENCES — four audience cards. ===== -->
<section class="section section--paper biz-audiences-section" aria-labelledby="audiences-title">
  <div class="container">
    <div class="biz-audiences__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Who this is for</span>
      <h2 class="section-heading__title" id="audiences-title">Partner with a material ecosystem</h2>
    </div>

    <div class="biz-audiences" data-reveal-stagger>
${audienceCards}
    </div>
  </div>
</section>

<!-- ===== PRACTICAL SECTION — universal enquiry details ===== -->
<section class="section section--limewash biz-practical" aria-labelledby="include-title">
  <div class="container">
    <div class="biz-practical__grid" data-reveal>
      <div class="biz-practical__head">
        <span class="biz-hero__eyebrow"><span class="biz-hero__eyebrow-dot" aria-hidden="true"></span>Practical</span>
        <h2 class="biz-practical__title" id="include-title">Include these details for a faster response</h2>
        <p class="biz-practical__body">
          A few practical details up front let us respond with what we can
          supply — for paint projects, pack sizes and format; for the other
          directions, scale and requirement.
        </p>
      </div>
      <ul class="biz-practical__list">
${helpfulItems}
      </ul>
    </div>
  </div>
</section>

<!-- ===== FORM (12-col) ===== -->
<section class="section section--paper biz-form-section" id="enquire" aria-labelledby="form-title">
  <div class="container">
    <div class="biz-form-layout" data-reveal>
      <!-- LEFT 4 col: heading/help/direct contact -->
      <aside class="biz-form-layout__aside">
        <div>
          <span class="biz-form-card__eyebrow">Project enquiry</span>
          <h2 class="biz-form-card__title" id="form-title">Discuss a Project</h2>
          <p class="biz-form-card__note">
            Tell us about the project or the partnership. We will respond with
            what we can practically supply — for paint projects, pack sizes
            and format; for the other directions, scale and availability.
          </p>
        </div>

        <div class="help-cta">
          <h3 class="help-cta__title">Prefer to talk first?</h3>
          <p class="help-cta__sub">
            Call ${e(phones[0] || '')} or email ${e(COMPANY.email)}.
          </p>
          <div class="help-cta__btn">
            <a class="btn btn--secondary btn--block" href="${relUrl('/contact/', depth)}">Contact Gaurikrit</a>
          </div>
        </div>

        <dl class="biz-aside-card">
${phoneAsideRows}
          <div class="biz-aside-card__row">
            <dt>Email</dt>
            <dd><a href="mailto:${e(COMPANY.email)}">${e(COMPANY.email)}</a></dd>
          </div>
          <div class="biz-aside-card__row">
            <dt>Location</dt>
            <dd>${e(COMPANY.address[3] || '')}, ${e(COMPANY.address[4] || '')}</dd>
          </div>
        </dl>
      </aside>

      <!-- RIGHT 8 col: form fields -->

      <!-- data-static-preview: forms.js opens a pre-filled mailto draft
           instead of POSTing (no PHP endpoint on the static build). -->
      <form class="biz-form-card" action="mailto:seva@gaurikrit.com" method="post"
            data-business-form data-static-preview novalidate>
        <p class="biz-form-card__intro">
          Fields marked <span class="req">*</span> are required.
        </p>

        <div class="form-grid">
          <div class="form-field">
            <label class="form-label" for="biz-name">Name <span class="req">*</span></label>
            <input class="form-input" type="text" id="biz-name" name="name"
                   required maxlength="80" autocomplete="name">
            <div class="form-error" data-error-for="name" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-phone">Phone <span class="req">*</span></label>
            <input class="form-input" type="tel" id="biz-phone" name="phone"
                   required maxlength="20" autocomplete="tel"
                   placeholder="+91 ...">
            <div class="form-error" data-error-for="phone" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-email">Email <span class="req">*</span></label>
            <input class="form-input" type="email" id="biz-email" name="email"
                   required maxlength="254" autocomplete="email">
            <div class="form-error" data-error-for="email" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-organisation">Organisation</label>
            <input class="form-input" type="text" id="biz-organisation"
                   name="organisation" maxlength="120" autocomplete="organization">
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-role">Role</label>
            <input class="form-input" type="text" id="biz-role" name="role"
                   maxlength="80" autocomplete="organization-title">
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-city">City <span class="req">*</span></label>
            <input class="form-input" type="text" id="biz-city" name="city"
                   required maxlength="80" autocomplete="address-level2">
            <div class="form-error" data-error-for="city" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-interest">Interest <span class="req">*</span></label>
            <select class="form-select" id="biz-interest" name="interest" required
                    data-interest-toggle>
              <option value="" disabled selected>Choose…</option>
${interestOptions}
            </select>
            <div class="form-error" data-error-for="interest" role="alert"></div>
          </div>
          <!-- V20 §60: paint-specific fields shown ONLY for Eco-Paints
               interest (progressive enhancement — present in the no-JS
               default markup, hidden by JS for non-paint interests). -->
          <div class="form-field" data-paint-fields>
            <label class="form-label" for="biz-wall-area">Approximate wall area</label>
            <input class="form-input" type="text" id="biz-wall-area"
                   name="wall_area" maxlength="60" inputmode="numeric"
                   placeholder="sq.ft., if you have a number">
          </div>
          <div class="form-field" data-paint-fields>
            <label class="form-label" for="biz-paint-format">Paint format</label>
            <select class="form-select" id="biz-paint-format" name="paint_format">
              <option value="" selected>Not sure yet</option>
              <option value="distemper">Prakritik Distemper</option>
              <option value="emulsion">Prakritik Emulsion</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="biz-requirement">Approximate requirement</label>
            <input class="form-input" type="text" id="biz-requirement"
                   name="approximate_requirement" maxlength="100"
                   placeholder="Quantity or scale, if known.">
          </div>
          <div class="form-field form-field--full">
            <label class="form-label" for="biz-message">About the project <span class="req">*</span></label>
            <textarea class="form-textarea" id="biz-message" name="message" required
                      maxlength="2000" rows="6"
                      placeholder="Tell us what you need, where it is required, and what you would like to discuss."></textarea>
            <div class="form-error" data-error-for="message" role="alert"></div>
          </div>
        </div>

        <div class="calc-actions">
          <button type="submit" class="btn btn--primary btn--lg">
            <span data-submit-label>Discuss a Project</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</section>
`;
}

// ---- Paint Calculator — V4 ----
function paintCalculatorBody(depth) {
    return `<style>
  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */
  .editorial-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ===== HERO ===== */
  .calc-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }
  .calc-hero__grid {
    display: grid; gap: clamp(1.5rem, 3vw, 3rem);
    grid-template-columns: minmax(0, 1fr); align-items: center;
  }
  @media (min-width: 1024px) { .calc-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
  @media (max-width: 1023px) { .calc-hero__plate { order: 5; max-width: 34rem; } }
  .calc-hero__plate { margin: 0; }
  .calc-hero__plate img {
    display: block; width: 100%; height: auto;
    border-radius: 0.1875rem; border: 1px solid var(--border);
  }
  .calc-hero__inner { display: grid; gap: 1rem; max-width: 60rem; }
  .calc-hero__eyebrow {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--primary);
  }
  .calc-hero__eyebrow-dot {
    display: inline-block; width: 0.375rem; height: 0.375rem;
    border-radius: 50%; background: var(--haldi);
  }
  .calc-hero__title {
    margin-top: 0.5rem; font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -0.02em;
    text-wrap: balance; line-height: 1.05;
  }
  .calc-hero__sub {
    margin-top: 1rem; color: var(--fg-muted);
    font-size: clamp(1rem, 2vw, 1.125rem); max-width: 60ch;
  }

  /* ===== CALCULATOR PAGE — V12: the tool IS the page. The decorative
     sticky wall-scene (photo + never-driven SVG) is retired — the UI is
     more important than the picture. Single column, max 60rem. ===== */
  .calculator-page {
    padding-top: clamp(1.5rem, 3vw, 2.5rem);
    padding-bottom: clamp(4rem, 7vw, 6rem);
    display: grid; gap: 2.5rem;
    grid-template-columns: minmax(0, 60rem);
    justify-content: center;
  }

  /* The actual calculator mount — JS builds the UI inside it. */
  .calculator-page__steps { display: grid; gap: 1.5rem; }

  .calc__cards { display: grid; gap: 0.875rem; margin-top: 1rem; }
  @media (min-width: 640px) { .calc__cards { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
  .calc__card {
    padding: 1.25rem 1.5rem;
    border: 2px solid var(--border-strong);
    background: var(--paper); border-radius: var(--r-btn);
    text-align: left; cursor: pointer; min-height: 44px;
    display: flex; flex-direction: column; gap: 0.25rem;
    transition: background var(--dur), border-color var(--dur), color var(--dur), transform var(--dur), box-shadow var(--dur);
  }
  .calc__card:hover {
    border-color: var(--forest); color: var(--forest);
    transform: translateY(-1px);
  }
  .calc__card[aria-pressed="true"] {
    background: color-mix(in srgb, var(--haldi) 22%, var(--paper));
    border-color: var(--forest); color: var(--forest);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 30%, transparent);
    transform: translateY(-1px);
  }
  .calc__card-title { font-weight: 700; font-size: 1.0625rem; }
  .calc__card-desc  { font-size: 0.8125rem; color: var(--fg-muted); }

  /* Progress indicator styling */
  .calc__progress {
    list-style: none; display: flex; gap: 0.75rem; margin: 0 0 2rem;
    padding: 0; flex-wrap: wrap;
  }
  .calc__progress-item { display: flex; align-items: center; gap: 0.5rem; }
  .calc__progress-btn {
    background: transparent; border: 0; padding: 0;
    display: flex; align-items: center; gap: 0.5rem;
    cursor: pointer; color: var(--fg-muted);
    font-size: 0.9375rem; font-weight: 600;
  }
  .calc__progress-btn[disabled] { cursor: not-allowed; opacity: 0.5; }
  .calc__progress-dot {
    display: inline-flex; align-items: center; justify-content: center;
    width: 2rem; height: 2rem; border-radius: 50%;
    border: 2px solid var(--border-strong);
    font-family: var(--font-display); font-weight: 700; font-size: 0.8125rem;
    color: var(--fg-muted);
    transition: background var(--dur), border-color var(--dur), color var(--dur), box-shadow var(--dur), transform var(--dur);
  }
  .calc__progress-item.is-current .calc__progress-dot {
    border-color: var(--forest); color: var(--forest);
    background: color-mix(in srgb, var(--haldi) 22%, var(--paper));
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--haldi) 12%, transparent);
    transform: scale(1.05);
  }
  .calc__progress-item.is-done .calc__progress-dot {
    background: var(--forest); border-color: var(--forest); color: var(--paper);
    transform: scale(1.08);
  }

  .calc__step { padding: 0; background: transparent; border: 0; }
  .calc__step-title {
    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2rem);
    margin-bottom: 0.5rem;
  }
  .calc__step-help { color: var(--fg-muted); margin-bottom: 1rem; font-size: 0.9375rem; }
  .calc__field { margin-bottom: 0.5rem; }
  .calc__result-eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--haldi); }
  .calc__result-list { display: grid; gap: 0; margin-top: 1rem; }
  .calc__result-row {
    display: flex; justify-content: space-between; align-items: baseline;
    gap: 1rem; padding-block: 0.75rem;
    border-bottom: 1px solid rgba(250, 248, 241, 0.18);
  }
  .calc__result-key { color: rgba(250, 248, 241, 0.78); font-size: 0.875rem; }
  .calc__result-val {
    font-family: var(--font-display); font-weight: 700; color: var(--haldi);
    font-size: 1.125rem;
  }
  .calc__result-note {
    margin-top: 1rem; font-size: 0.8125rem;
    color: rgba(250, 248, 241, 0.6); line-height: 1.5;
  }
  .calc__result-cta-copy {
    margin-top: 0.5rem; font-size: 0.9375rem; color: rgba(250, 248, 241, 0.85);
  }
  .calc__result-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }

  /* Helper / contact aside — V7: hidden by default, revealed ONLY after
     the user completes all four calculator steps. */
  .calc-helper {
    display: none;
    margin-top: 2.5rem; padding: 1.5rem;
    background: var(--limewash); border-left: 3px solid var(--haldi);
    border-radius: var(--r-input);
  }
  .calc-helper.is-shown { display: block; }
</style>

<!-- ===== HERO ===== -->
<section class="calc-hero bg-limewash" aria-labelledby="calc-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Calculator</span>
    </nav>
    <div class="calc-hero__grid">
      <div class="calc-hero__inner" data-reveal>

      <span class="calc-hero__eyebrow">
        <span class="calc-hero__eyebrow-dot" aria-hidden="true"></span>
        Estimate your project
      </span>
      <hr class="calc-hero__rule">
      <h1 class="calc-hero__title" id="calc-title">Planning to paint?</h1>
      <p class="calc-hero__sub">
        Walk through four quick choices — what you are painting, where, which
        Prakritik format, and how much wall area. We summarise the project for
        you to send to Gaurikrit.
      </p>
      </div>
      <figure class="calc-hero__plate" data-reveal>
        ${ecoPic('colours-wall', [640, 960, 1280], '(min-width: 1024px) 40vw, calc(100vw - 2.5rem)', 960, 960, 549, 'Limewash wall interior — the surfaces your estimate covers', depth, 'loading="eager" ')}
      </figure>
    </div>
  </div>
</section>

<!-- ===== CALCULATOR PAGE — the tool is the page (V12: decorative
     wall-scene visual retired; single quiet column) ===== -->
<section class="bg-limewash" style="padding-top: 0;">
  <div class="container">
    <div class="calculator-page" data-reveal>
      <!-- V15: print-only estimate sheet header — hidden on screen
           (app.css §41.4), revealed in print (§36.8). calculator.js
           stamps the "Prepared on" date line when a result is computed;
           the result panel below it prints the project values. -->
      <div class="calc-print-sheet">
        <p class="calc-print-sheet__brand">Gaurikrit Bio Products (OPC) Pvt Ltd</p>
        <p class="calc-print-sheet__meta">seva@gaurikrit.com &middot; +91 9999624446 &middot; +91 9837638842</p>
        <p class="calc-print-sheet__meta">Khurja, Bulandshahr, Uttar Pradesh 203131 &middot; GSTIN 09AAMCG8400F1ZK</p>
        <hr class="calc-print-sheet__rule">
        <p class="calc-print-sheet__title">Paint requirement summary</p>
        <p class="calc-print-sheet__meta" data-print-date></p>
        <p class="calc-print-sheet__foot">Generated from the Gaurikrit paint calculator. Coverage per listed product specifications. For an accurate estimate, contact Gaurikrit with these project details.</p>
      </div>

      <!-- 4-step calculator mount -->
      <div class="calculator-page__steps">
        <script type="application/json" id="calculator-config">{"enabled":false}</script>
        <div data-calculator></div>

        <div class="calc-helper" data-calc-helper>
          <h2 class="calc-helper__title">Need a more specific estimate?</h2>
          <p class="calc-helper__body">
            Send the project summary to Gaurikrit and we will respond with what
            we can practically supply for your site.
          </p>
          <div class="calc-helper__actions">
            <a class="btn btn--secondary" href="${relUrl('/contact/', depth)}?interest=bulk-project">Talk to Us</a>
            <a class="btn btn--outline" href="${relUrl('/products/', depth)}">Explore Products</a>
          <a class="btn btn--outline btn--lg" href="${relUrl('/contact/', depth)}">Contact</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- V7: reveal the calc-helper only after the result panel becomes visible. -->
<script>
(function () {
  'use strict';
  var helper = document.querySelector('[data-calc-helper]');
  if (!helper) return;
  var shown = false;
  function check() {
    if (shown) return;
    var result = document.querySelector('[data-calc-result]');
    if (result && !result.hidden) {
      shown = true;
      helper.classList.add('is-shown');
    }
  }
  if (window.MutationObserver) {
    var mo = new MutationObserver(check);
    mo.observe(document.body, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  }
  setInterval(check, 700);
  check();
})();
</script>
`;
}

// ---- Downloads — V4 ----
function downloadsBody(depth) {
    const coverImage = '/assets/documents/prakritik-paint-brochure-cover.jpg';
    const brochureUrl = '/assets/documents/prakritik-paint-brochure.pdf';
    const brochureCover = assetUrl(coverImage, depth);
    const brochurePdf = assetUrl(brochureUrl, depth);

    return `<style>
  /* ===== HERO ===== */
  .dl-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }
  .dl-hero__inner { display: grid; gap: 1rem; max-width: 60rem; }
  .dl-hero__eyebrow {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--primary);
  }
  .dl-hero__eyebrow-dot {
    display: inline-block; width: 0.375rem; height: 0.375rem;
    border-radius: 50%; background: var(--haldi);
  }
  .dl-hero__title {
    margin-top: 0.5rem; font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -0.02em;
    text-wrap: balance; line-height: 1.05;
  }
  .dl-hero__sub {
    margin-top: 1rem; color: var(--fg-muted);
    font-size: clamp(1rem, 2vw, 1.125rem); max-width: 60ch;
  }

  /* ===== DOWNLOADS SPLIT — real brochure cover left, details right ===== */
  .downloads-split {
    padding-block: clamp(2.5rem, 5vw, 4rem);
  }
  /* Real brochure cover — display at its true aspect ratio (848×1200). */
  .dl-cover {
    position: relative;
    aspect-ratio: 848/1200;
    background: var(--paper-warm);
    border: 1px solid var(--border-strong);
    border-radius: var(--r-panel);
    overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .dl-cover .dl-cover__image {
    display: block;
    width: 100%; height: 100%;
    object-fit: contain;
  }
  .dl-cover:has(.dl-cover__image) .dl-cover__fallback { display: none; }
  .dl-cover__fallback {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    width: 100%; height: 100%;
    text-align: center; padding: 2rem;
    color: rgba(32, 30, 25, 0.4);
    font-family: var(--font-display); font-weight: 700;
    font-size: clamp(1.5rem, 4vw, 3rem);
    line-height: 1.15; letter-spacing: 0.02em;
  }

  /* Right column — details + actions */
  .dl-card { gap: 1.25rem; }
  .brochure__detail-eyebrow {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--primary);
  }
  .brochure__detail-title {
    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem);
    margin-top: 0.5rem; line-height: 1.15; letter-spacing: -0.01em;
    text-wrap: balance;
  }
  .brochure__detail-desc { color: var(--fg-muted); line-height: 1.7; max-width: 60ch; }
  .brochure__detail-meta {
    display: flex; justify-content: space-between; gap: 1rem;
    padding-block: 0.75rem; border-bottom: 1px solid var(--border);
    font-size: 0.9375rem;
  }
  .brochure__detail-meta:last-of-type { border-bottom: 0; }
  .brochure__detail-meta dt {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--fg-muted);
  }
  .brochure__detail-meta dd { color: var(--fg); }
  .brochure__detail-actions {
    display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem;
  }
  .brochure__detail-note {
    margin-top: 1.25rem; font-size: 0.8125rem; color: var(--fg-muted);
    line-height: 1.6;
  }

  /* Missing brochure note */
  .dl-missing {
    padding: 1.5rem; background: var(--limewash);
    border: 1px dashed var(--border-strong); border-radius: var(--r-panel);
    font-size: 0.9375rem; color: var(--fg-muted); line-height: 1.6;
  }
  .dl-missing strong { color: var(--fg); }

  /* ===== Brochure detection (V4 static) — JS HEAD-fetches the PDF and
     toggles data-brochure-state on the wrapper. Default (unknown /
     checking / available): show available, hide missing. State="missing":
     swap. Graceful fallback if JS fails: available block stays visible. ===== */
  [data-brochure-detect] [data-brochure-if-missing] { display: none; }
  [data-brochure-detect][data-brochure-state="missing"] [data-brochure-if-available] { display: none; }
  [data-brochure-detect][data-brochure-state="missing"] [data-brochure-if-missing] { display: block; }
</style>

<!-- ===== HERO ===== -->
<section class="dl-hero bg-limewash" aria-labelledby="dl-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Downloads</span>
    </nav>
    <div class="dl-hero__inner" data-reveal>
      <span class="dl-hero__eyebrow">
        <span class="dl-hero__eyebrow-dot" aria-hidden="true"></span>
        Brochure
      </span>
      <hr class="dl-hero__rule">
      <h1 class="dl-hero__title" id="dl-title">Prakritik Paint brochure</h1>
      <p class="dl-hero__sub">
        Browse the supplied Prakritik Paint brochure or download a copy.
      </p>
    </div>
  </div>
</section>

<!-- ===== DOWNLOADS SPLIT ===== -->
<section class="section section--paper">
  <div class="container">
    <div class="downloads-split" data-reveal>
      <!-- LEFT — real brochure cover (848×1200) -->
      <div class="dl-cover">
        <img class="dl-cover__image"
             src="${brochureCover}"
             alt="Prakritik Paint brochure cover"
             width="848" height="1200"
             loading="eager" fetchpriority="high" decoding="async">
        <div class="dl-cover__fallback" aria-hidden="true">
          PRAKRITIK<br>PAINT<br>BROCHURE
        </div>
      </div>

      <!-- RIGHT — title + details + actions.
           V4 static: both data-brochure-if-available and
           data-brochure-if-missing blocks are present. The wrapper has
           data-brochure-state="unknown" initially. app.js's
           initBrochureDetection() HEAD-fetches the PDF and sets state
           to "available" (HEAD 2xx) or "missing" (HEAD 4xx/5xx).
           CSS shows available by default, swaps to missing on demand. -->
      <div class="dl-card" data-brochure-detect="${e(brochurePdf)}" data-brochure-state="unknown">
        <div data-brochure-if-available>
          <span class="brochure__detail-eyebrow">Current edition</span>
          <h2 class="brochure__detail-title">Prakritik Paint — product brochure</h2>
          <p class="brochure__detail-desc">
            The brochure covers both Prakritik Distemper and Prakritik Emulsion:
            pack sizes, listed specifications, finish, drying time, coverage,
            V.O.C. and usage. Suitable for architects, builders, institutions and
            homeowners.
          </p>

          <dl>
            <div class="brochure__detail-meta">
              <dt>Format</dt><dd>PDF</dd>
            </div>
            <div class="brochure__detail-meta">
              <dt>Source</dt><dd>${e(COMPANY.name)}</dd>
            </div>
            <div class="brochure__detail-meta">
              <dt>Use</dt><dd>Read online or print</dd>
            </div>
          </dl>

          <div class="brochure__detail-actions">
            <a class="btn btn--primary btn--lg" href="${brochurePdf}"
               target="_blank" rel="noopener">View Brochure</a>
            <a class="btn btn--outline" href="${brochurePdf}" download>Download PDF</a>
          </div>
          <p class="brochure__detail-note">
            If the file does not open, the PDF may not be reachable from your
            network. Contact Gaurikrit directly for a current copy.
          </p>
        </div>
        <div data-brochure-if-missing>
          <span class="brochure__detail-eyebrow">Brochure pending</span>
          <h2 class="brochure__detail-title">The current brochure is not yet published here</h2>
          <p class="brochure__detail-desc">
            Please contact Gaurikrit for a copy of the product brochure.
          </p>
          <div class="brochure__detail-actions">
            <a class="btn btn--primary btn--lg" href="${relUrl('/contact/', depth)}?interest=general">Contact Gaurikrit for the current product brochure</a>
          </div>
          <p class="brochure__detail-note">
            In the meantime, product specifications for both formats are listed
            on the Distemper and Emulsion detail pages.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
`;
}

// ---- Contact — V4 ----
function contactBody(depth) {
    const address = COMPANY.address;
    const phones = COMPANY.phones;
    const addressLine = address.join('\n');

    // V26: the hero card already shows email + both phones with copy
    // buttons — the lower registered-company panel keeps ONLY the legal
    // facts (matching the PHP template; no on-screen duplication).
    const interestOptions = Object.entries(INTEREST_OPTIONS).map(
        ([key, label]) => `                <option value="${e(key)}">${e(label)}</option>`,
    ).join('\n');

    return `<style>
  /* ===== HERO (V7: 7/5 — copy left, direct-lines plate right) ===== */
  .contact-hero { padding-top: calc(var(--header-h) + clamp(1.25rem, 3vw, 2rem)); padding-bottom: clamp(1.25rem, 3vw, 2rem); }
  .contact-hero__container { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
  @media (min-width: 1024px) {
    .contact-hero__container { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: center; }
  }
  .contact-hero__lockup { max-width: 42rem; }
  .contact-hero__title {
    font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3rem);
    line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance;
    margin-top: 0.5rem;
  }
  .contact-hero__sub {
    margin-top: 1rem; color: var(--fg-muted);
    font-size: clamp(1rem, 2vw, 1.125rem); line-height: 1.65; max-width: 60ch;
  }
  .contact-direct {
    display: flex; flex-direction: column; gap: 0;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: var(--r-panel);
    box-shadow: 0 2px 12px -4px rgba(32, 30, 25, 0.06);
    padding: 1.5rem 1.5rem 1.25rem;
  }
  @media (min-width: 768px) { .contact-direct { padding: 2rem 2rem 1.5rem; } }
  .contact-direct__head {
    display: flex; align-items: center; gap: 0.75rem;
    padding-bottom: 1rem; border-bottom: 1px solid var(--border);
  }
  .contact-direct__mark { width: 44px; height: 44px; flex: none; object-fit: contain; }
  .contact-direct__brand {
    font-family: var(--font-deva); font-size: 1rem; color: var(--haldi-deep);
    line-height: 1.2;
  }
  .contact-direct__brand small {
    display: block; font-family: var(--font-sans); font-size: 0.625rem;
    font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    color: var(--fg-muted); margin-top: 0.125rem;
  }
  .contact-direct__row {
    padding: 0.875rem 0; border-bottom: 1px solid var(--border);
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.125rem;
  }
  .contact-direct__row:last-child { border-bottom: 0; }
  .contact-direct__row dt {
    font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--fg-muted);
  }
  .contact-direct__row dd { font-size: 1rem; color: var(--fg); }
  .contact-direct__row dd a {
    color: var(--primary); text-decoration: none; font-weight: 600;
    min-height: 24px; display: inline-block;
  }
  .contact-direct__row dd a:hover { text-decoration: underline; }

  /* ===== CONTACT SECTION (5 / 7 — info left, form right) ===== */
  .contact-section { padding-top: clamp(1.5rem, 3vw, 2.5rem); }

  /* Contact info as a modern plate / ledger (ruled rows, no card chrome). */
  .contact-info {
    padding: 0; background: transparent; border: 0;
    border-top: 1px solid var(--border); border-radius: 0; box-shadow: none;
  }
  .contact-info__row {
    padding-block: 1.125rem; border-bottom: 1px solid var(--border);
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.25rem;
    align-items: baseline;
  }
  @media (min-width: 640px) {
    .contact-info__row { grid-template-columns: 11rem 1fr; gap: 1rem; }
  }
  .contact-info__row dt {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--fg-muted);
  }
  .contact-info__row dd { font-size: 1rem; color: var(--fg); }
  .contact-info__row dd a { color: var(--primary); text-decoration: none; }
  .contact-info__row dd a:hover { text-decoration: underline; }
  .contact-info__address { white-space: pre-line; }
  /* V7: subtle links instead of redundant CTA buttons. */
  .contact-info__links {
    margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border);
    display: flex; flex-wrap: wrap; gap: 0.625rem; align-items: center;
    font-size: 0.875rem; color: var(--fg-muted);
  }
  .contact-info__links a { color: var(--primary); text-decoration: none; font-weight: 600; }
  .contact-info__links a:hover { text-decoration: underline; }
  .contact-info__links span { color: var(--border-strong); }

  /* Form (right). */
  .contact-form {
    background: var(--paper); border: 1px solid var(--border);
    border-radius: var(--r-panel); padding: 2rem;
    box-shadow: 0 8px 24px -8px rgba(34, 36, 27, 0.12);
  }
  @media (min-width: 768px) { .contact-form { padding: 2.5rem; } }
  .contact-form .form-input,
  .contact-form .form-select,
  .contact-form .form-textarea {
    transition: border-color var(--dur), box-shadow var(--dur);
  }
  .contact-form .form-input:focus,
  .contact-form .form-select:focus,
  .contact-form .form-textarea:focus {
    outline: 0;
    border-color: var(--forest);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 25%, transparent);
  }
  .contact-form-card__intro {
    font-size: 0.875rem; color: var(--fg-muted); margin-bottom: 1.5rem;
  }
  .contact-form-card__intro .req { color: var(--mitti); }
  .form-grid { gap: 1.5rem; }
  .contact-form__foot-links {
    margin-top: 1.5rem; padding-top: 1.25rem;
    border-top: 1px solid var(--border);
    display: flex; flex-wrap: wrap; gap: 0.625rem; align-items: center;
    font-size: 0.875rem; color: var(--fg-muted);
  }
  .contact-form__foot-links a {
    color: var(--primary); text-decoration: none; font-weight: 600;
  }
  .contact-form__foot-links a:hover { text-decoration: underline; }
  .contact-form__foot-links span { color: var(--border-strong); }
</style>

<!-- ===== HERO (V7: 7/5 — copy left, direct-lines plate right) ===== -->
<section class="contact-hero bg-limewash" aria-labelledby="contact-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Contact</span>
    </nav>
    <div class="contact-hero__container" data-reveal>
      <div class="contact-hero__lockup">
        <span class="contact-hero__eyebrow">
          <span class="contact-hero__eyebrow-dot" aria-hidden="true"></span>
          Get in touch
        </span>
        <hr class="contact-hero__rule">
        <h1 class="contact-hero__title" id="contact-title">Talk to Gaurikrit</h1>
        <p class="contact-hero__sub">
          For product questions, project requirements or partnership enquiries,
          contact Gaurikrit directly or send a message below.
        </p>
      </div>
      <dl class="contact-direct" data-reveal>
        <div class="contact-direct__head">
          <img class="contact-direct__mark"
               src="${assetUrl('/assets/brand/gaurikrit-logo-mark.png', depth)}"
               alt="Gaurikrit brand mark"
               width="44" height="44"
               loading="eager" decoding="async">
          <div class="contact-direct__brand">
            गौरीकृत
            <small>Gaurikrit Bio Products</small>
          </div>
        </div>
        <div class="contact-direct__row">
          <dt>Email</dt>
          <dd>
            <a href="mailto:${e(COMPANY.email)}">${e(COMPANY.email)}</a>
            <button type="button" class="copy-btn" data-copy="${e(COMPANY.email)}" aria-label="Copy email address">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span class="copy-btn__label">Copy</span>
            </button>
          </dd>
        </div>
        <div class="contact-direct__row">
          <dt>Phone</dt>
          <dd>
            <a href="tel:${e(phones[0].replace(/ /g, ''))}">${e(phones[0])}</a>
            <button type="button" class="copy-btn" data-copy="${e(phones[0].replace(/ /g, ''))}" aria-label="Copy phone number">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span class="copy-btn__label">Copy</span>
            </button>
          </dd>
        </div>
        <div class="contact-direct__row">
          <dt>Phone (alternate)</dt>
          <dd>
            <a href="tel:${e(phones[1].replace(/ /g, ''))}">${e(phones[1])}</a>
            <button type="button" class="copy-btn" data-copy="${e(phones[1].replace(/ /g, ''))}" aria-label="Copy phone number">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span class="copy-btn__label">Copy</span>
            </button>
          </dd>
        </div>
        <div class="contact-direct__row">
          <dt>Location</dt>
          <dd>Khurja, District Bulandshahr<br>Uttar Pradesh</dd>
        </div>
      </dl>
    </div>
  </div>
</section>

<!-- ===== CONTACT SECTION — 5 / 7 (info left / form right) ===== -->
<section class="section section--paper" style="padding-top: clamp(2rem, 4vw, 3rem);">
  <div class="container">
    <div class="contact-section" data-reveal>
      <!-- LEFT — company info / contact plate -->
      <aside>
        <span class="contact-hero__eyebrow">Direct lines</span>
        <h2 class="spec-sheet__title" style="margin-top: 0.5rem;">Company &amp; contact</h2>

        <dl class="contact-info">
          <div class="contact-info__row">
            <dt>Legal name</dt>
            <dd>${e(COMPANY.legalName)}</dd>
          </div>
          <div class="contact-info__row">
            <dt>Brand name</dt>
            <dd>${e(COMPANY.name)}</dd>
          </div>
          <div class="contact-info__row">
            <dt>GSTIN</dt>
            <dd>${e(COMPANY.gstin)}</dd>
          </div>
          <div class="contact-info__row">
            <dt>Registered address</dt>
            <dd class="contact-info__address">${e(addressLine)}</dd>
          </div>
        </dl>

        <!-- V7: one subtle link row instead of competing CTA buttons. -->
        <p class="contact-info__links">
          <a href="${relUrl('/contact/', depth)}">For Business</a>
          <span aria-hidden="true">·</span>
          <a href="${relUrl('/paint-calculator/', depth)}">Painting Calculator</a>
        </p>
      </aside>

      <!-- RIGHT — enquiry form. Static demo uses a safe email fallback
           (data-static-preview: forms.js opens a pre-filled mailto draft
           instead of POSTing — no PHP endpoint on the static build). -->
      <form class="contact-form" action="mailto:seva@gaurikrit.com" method="post"
            data-contact-form data-static-preview novalidate>
        <p class="contact-form-card__intro">
          Fields marked <span class="req">*</span> are required.
        </p>

        <div class="form-grid">
          <div class="form-field">
            <label class="form-label" for="contact-name">Name <span class="req">*</span></label>
            <input class="form-input" type="text" id="contact-name" name="name"
                   required maxlength="80" autocomplete="name">
            <div class="form-error" data-error-for="name" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="contact-phone">Phone</label>
            <input class="form-input" type="tel" id="contact-phone" name="phone"
                   maxlength="20" autocomplete="tel" placeholder="+91 ...">
            <div class="form-error" data-error-for="phone" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="contact-email">Email <span class="req">*</span></label>
            <input class="form-input" type="email" id="contact-email" name="email"
                   required maxlength="254" autocomplete="email">
            <div class="form-error" data-error-for="email" role="alert"></div>
          </div>
          <div class="form-field">
            <label class="form-label" for="contact-interest">Enquiry is about <span class="req">*</span></label>
            <select class="form-select" id="contact-interest" name="interest" required>
              <option value="" disabled selected>Choose…</option>
${interestOptions}
            </select>
            <div class="form-error" data-error-for="interest" role="alert"></div>
          </div>
          <div class="form-field form-field--full">
            <label class="form-label" for="contact-message">Message <span class="req">*</span></label>
            <textarea class="form-textarea" id="contact-message" name="message" required
                      maxlength="2000" rows="6"
                      placeholder="Tell us a bit about what you are painting."></textarea>
            <div class="form-error" data-error-for="message" role="alert"></div>
          </div>
        </div>

        <div class="calc-actions">
          <button type="submit" class="btn btn--primary btn--lg">
            <span data-submit-label>Send Enquiry</span>
          </button>
        </div>

        <!-- V5: supporting CTAs as small text links below the form — no
             longer competing as buttons with the form's submit. -->
        <p class="contact-form__foot-links">
          <a href="${relUrl('/contact/', depth)}">For Business</a>
          <span aria-hidden="true">·</span>
          <a href="${relUrl('/paint-calculator/', depth)}">Estimate Your Project</a>
        </p>
      </form>
    </div>
  </div>
</section>
`;
}

// ---- 404 ----
function error404Body(depth) {
    return `<style>
  .error-page {
    min-height: 80vh; min-height: 80dvh; display: flex; align-items: center; justify-content: flex-start;
    text-align: left; padding-block: clamp(3rem, 8vw, 6rem);
    padding-top: calc(var(--header-h) + 3rem);
    position: relative; overflow: hidden;
  }
  /* V4: field-botanicals SVG kept as small decorative accent at low opacity. */
  .error-page__bg {
    position: absolute; right: -2rem; top: 50%; transform: translateY(-50%);
    width: 22rem; height: 22rem; opacity: 0.08; z-index: 0;
    pointer-events: none; color: var(--forest);
  }
  @media (max-width: 768px) {
    .error-page__bg { width: 14rem; height: 14rem; right: -3rem; opacity: 0.06; }
  }
  .error-page__inner {
    position: relative; z-index: 1; max-width: 40rem;
  }
  /* V4: use the real official logo mark (696×700) for the brand seal.
     Falls back to the gaurikrit-cow-mark SVG if the PNG is missing. */
  .error-page__seal {
    position: relative;
    width: 4rem; height: 4rem; margin: 0 0 1.5rem;
    display: flex; align-items: center; justify-content: center;
    background: transparent; /* V26: the official mark carries genuine alpha — no plate */
    border-radius: var(--r-card);
    overflow: hidden;
  }
  .error-page__seal .error-page__seal-img {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: contain;
    padding: 0.375rem;
    z-index: 2;
  }
  .error-page__seal .error-page__seal-fallback {
    position: absolute; inset: 0; z-index: 1;
    display: flex; align-items: center; justify-content: center;
    color: var(--forest);
  }
  .error-page__seal .error-page__seal-fallback svg { width: 70%; height: 70%; }
  .error-page__code {
    font-family: var(--font-display); font-size: clamp(3rem, 10vw, 5.5rem);
    font-weight: 700; color: var(--primary); line-height: 1;
    letter-spacing: -0.02em;
  }
  .error-page__deva {
    font-family: var(--font-deva); font-size: clamp(1.25rem, 2.5vw, 1.625rem);
    color: var(--haldi-deep); margin-top: 0.75rem;
  }
  .error-page__msg {
    font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.25rem);
    margin-top: 1.25rem; color: var(--fg); line-height: 1.2;
    text-wrap: balance;
  }
  .error-page__sub {
    margin-top: 1.25rem; font-size: 1rem; color: var(--fg-muted);
    line-height: 1.7; max-width: 50ch;
  }
  .error-page__actions {
    margin-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem;
  }
  @media (min-width: 480px) {
    .error-page__actions { flex-direction: row; align-items: center; }
  }
</style>

<section class="error-page bg-limewash" aria-labelledby="error-title">
  <div class="error-page__bg" aria-hidden="true">
    ${loadSvg('field-botanicals')}
  </div>
  <div class="container">
    <div class="error-page__inner" data-reveal>
      <div class="error-page__seal" aria-hidden="true">
        <img class="error-page__seal-img"
             src="${assetUrl('/assets/brand/gaurikrit-logo-mark.png', depth)}"
             alt=""
             width="696" height="700"
             loading="eager" decoding="async"
             onerror="this.style.visibility='hidden';">
        <span class="error-page__seal-fallback">
          ${loadSvg('gaurikrit-cow-mark')}
        </span>
      </div>
      <p class="error-page__code">404</p>
      <p class="error-page__deva">${e(COMPANY.devanagari)}</p>
      <h1 class="error-page__msg" id="error-title">This Wall Hasn't Been Painted Yet</h1>
      <p class="error-page__sub">
        The page you were looking for is not here. The wall it would have
        painted hasn't been finished — or the URL has moved. Head back to the
        Gaurikrit homepage, or explore Prakritik Paint directly.
      </p>
      <div class="error-page__actions">
        <a class="btn btn--primary btn--lg" href="${relUrl('/', depth)}">Back to Home</a>
        <a class="btn btn--outline btn--lg" href="${relUrl('/products/', depth)}">Explore Products</a>
      </div>
    </div>
  </div>
</section>
`;
}

// ---- Sustainability (V16 NEW route /sustainability/) ----
function sustainabilityBody(depth) {
    const circularStages = CIRCULAR_STAGES.map((stage) => `          <li class="stage">
            <span class="stage__num">${e(stage.num)}</span>
            <h3 class="stage__name">${e(stage.name)}</h3>
            <p class="stage__desc">${e(stage.desc)}</p>
          </li>`).join('\n');

    const appGroups = APPLICATION_GROUPS.map((group) => {
        const items = group.items.map((item) => {
            const cls = item.live ? ' app-group__item--live' : ' app-group__item--direction';
            const name = item.href
                ? `<a href="${relUrl(item.href, depth)}">${e(item.name)}</a>`
                : `<span>${e(item.name)}</span>`;
            return `            <li class="app-group__item${cls}">
              ${name}
              <span class="app-group__item-tag">${item.live ? 'Family' : 'Direction'}</span>
            </li>`;
        }).join('\n');
        return `        <div class="app-group">
          <h3 class="app-group__title">${e(group.title)}</h3>
          <ul class="app-group__list">
${items}
          </ul>
        </div>`;
    }).join('\n');

    const impactRows = IMPACT_AREAS.map((area) => `        <div class="impact-row">
          <span class="impact-row__label">${e(area.label)}</span>
          <span class="impact-row__area">${e(area.area)}</span>
          <p class="impact-row__desc">${e(area.desc)}</p>
        </div>`).join('\n');

    const measurementItems = [
        ['Trees / Resource conservation', 'Trees saved through Cow-Dung Logs and material directions — measured when verified project data is available.'],
        ['Waste / Material reuse', 'Natural and agricultural material streams carried into products.'],
        ['Energy / Fossil fuel replaced', 'Biomass fuel applications replacing conventional fuel use.'],
        ['Carbon / Reduction', 'Emissions reduction from verified lifecycle analysis.'],
        ['Rural livelihoods', 'Additional value created around agricultural ecosystems.'],
    ].map(([name, desc]) => `        <div class="measure-item">
          <span class="measure-item__name">${e(name)}</span>
          <p class="measure-item__desc">${e(desc)}</p>
        </div>`).join('\n');

    return `<style>
  /* ===== PAGE HERO — story-hero (shared §42.11) + material plate ===== */
  .sustain-hero__grid {
    display: grid; gap: clamp(2rem, 4vw, 4rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) { .sustain-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
  .sustain-hero__plate {
    position: relative; aspect-ratio: 4 / 3;
    border: 1px solid var(--border); border-radius: var(--r-panel);
    overflow: hidden; background: var(--paper);
  }
  .sustain-hero__plate img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  }
  .sustain-hero__plate::after {
    content: ""; position: absolute; left: 0; top: 0; width: 2.5rem; height: 0.25rem;
    background: var(--haldi);
  }
  .sustain-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
  /* V18 §47B: white-ground client imagery in a deliberate plate. */
  .resource-step__figure--plate { background: #fff; display: flex; align-items: center; justify-content: center; padding: clamp(0.5rem, 1vw, 0.75rem); }
  .resource-step__figure--plate img { position: static; inset: auto; width: auto; max-width: 100%; max-height: 100%; height: auto; object-fit: contain; }
  .journey-infographic {
    margin: 0; border: 1px solid var(--border); border-radius: var(--r-panel);
    overflow: hidden; background: var(--paper-warm);
  }
  .journey-infographic picture { display: block; }
  .journey-infographic img { width: 100%; height: auto; display: block; }
  .journey-infographic figcaption {
    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em; font-style: italic;
  }
  /* ===== V81 client corrections (WhatsApp review, batch 1) ===== */
  @media (min-width: 1024px) {
    .section-heading__title--one-line { white-space: nowrap; width: max-content; max-width: none; }
  }
  #replacing .section-heading__desc,
  #measurement .section-heading__desc,
  #campus-concept .section-heading__desc { text-align: left; hyphens: none; }
  /* V83: client — "don't zoom this image" (bio-briquettes-clean): contain shows the full briquette photo, no zoom. */
  .resource-step__figure--contain img { object-fit: contain; }
  /* V85: client — "justify the content here": resource-step card descs explicitly justified. */
  #resource-utilisation .resource-step__desc { text-align: justify; hyphens: auto; }
</style>

<!-- ============================================================
     HERO — One Resource. A Wider Material Cycle.
     ============================================================ -->
<section class="story-hero bg-limewash" aria-labelledby="sustain-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Sustainability</span>
    </nav>
    <div class="sustain-hero__grid" data-reveal>
      <div>
        <span class="eyebrow">Sustainability &amp; Circular Economy</span>
        <h1 class="story-hero__title" id="sustain-title">One Resource — A Wider Material Cycle</h1>
        <p class="story-hero__lead">
          Gaurikrit's sustainability approach is a material system, not a
          marketing dashboard: one natural resource, developed into useful
          products, within a circular material direction.
        </p>
        <div style="margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 0.75rem;">
          <a class="btn btn--primary" href="#impact-areas">Impact Areas</a>
          <a class="btn btn--secondary" href="${relUrl('/about/', depth)}">Our Story</a>
        </div>
      </div>
      <figure class="sustain-hero__plate">
        ${ecoPic('cow-dung-pile1', [640, 960, 1254], '(min-width: 1024px) 44vw, calc(100vw - 2.5rem)', 1254, 1254, 1254, 'Cow dung piled before a natural waste processing unit — the raw material at the start of the circular cycle', depth, 'loading="eager" fetchpriority="high" ')}
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     S1. CIRCULAR ECONOMY — the seven-stage loop (§38)
     ============================================================ -->
<section class="section section--paper" id="circular-economy" aria-labelledby="circ-title">
  <div class="container">
    <div class="sustain-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Section 01 — Circular Economy</span>
      <h2 class="section-heading__title" id="circ-title">Nothing Goes to Waste</h2>
      <p class="section-heading__desc">
        Gaurikrit's circular model describes how the resource enters, is
        developed, becomes useful products &mdash; and how the material cycle
        continues. A conceptual process description, not an audited
        life-cycle assessment.
      </p>
    </div>
    <div class="circular" data-circular data-reveal>
      <ol class="circular__track">
${circularStages}
      </ol>
      <svg class="circular__loop-path" viewBox="0 0 1000 28" preserveAspectRatio="none" aria-hidden="true">
        <path d="M8,2 L8,20 C8,26 16,26 26,26 L974,26 C984,26 992,26 992,20 L992,10" />
      </svg>
      <span class="circular__loop-label" aria-hidden="true">Resource regeneration</span>
    </div>
  </div>
</section>

<!-- ============================================================
     S1b. LIFECYCLE INFOGRAPHIC — From Cow Dung to a Greener Future
     ============================================================ -->
<section class="section section--paper" aria-labelledby="journey-infographic-title">
  <div class="container">
    <div class="section-heading section-heading--left" data-reveal style="max-width: 48rem; margin-bottom: 2rem;">
      <span class="section-heading__eyebrow">Material Journey</span>
      <h2 class="section-heading__title section-heading__title--one-line" id="journey-infographic-title">From Cow Dung to a Greener Future</h2>
    </div>
    <figure class="journey-infographic" data-reveal>
      ${ecoPic('journey-greener', [640, 960, 1280, 1672], '(min-width: 1024px) 80vw, calc(100vw - 2.5rem)', 1280, 1672, 941, 'Infographic: From Cow Dung to a Greener Future — the material journey from raw cow dung to eco-friendly products. Illustrative direction, not a verified production process.', depth)}
      <figcaption>Illustrative material journey &mdash; not a verified production process or measured environmental outcome.</figcaption>
    </figure>
  </div>
</section>

<!-- ============================================================
     S2. RESOURCE UTILISATION
     ============================================================ -->
<section class="section section--haldi-wash" id="resource-utilisation" aria-labelledby="util-title">
  <div class="container">
    <div class="sustain-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Section 02 — Resource Utilisation</span>
      <h2 class="section-heading__title" id="util-title">One resource, used many ways</h2>
      <p class="section-heading__desc">
        The same natural material base is developed into wall coatings, fuel
        directions and utility directions &mdash; value multiplied by application,
        not extraction.
      </p>
    </div>
    <!-- V81: client — four product-line cards, product photography only. -->
    <div class="resource-steps" data-reveal-stagger>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--plate">
          ${ecoPic('prakritik-distemper', [640, 960, 1280], '(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)', 960, 960, 720, 'Prakritik Distemper paint pack — the Eco-Paints product', depth)}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Outcome — Wall Coatings</span>
          <h3 class="resource-step__title">Eco-Paints</h3>
          <p class="resource-step__desc">The documented family — real wall coatings in Distemper and Emulsion formats.</p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--plate">
          ${ecoPic('gocast-material', [640, 960, 1280], '(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)', 960, 960, 640, 'Cow-Dung Logs — the fuel and log application direction', depth)}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Direction — Fuel &amp; Log Application</span>
          <h3 class="resource-step__title">Cow-Dung Logs</h3>
          <p class="resource-step__desc">Log material for fuel and traditional applications, in development.</p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          ${ecoPic('bio-briquettes-clean', [640, 960, 1024], '(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)', 960, 635, 389, 'Bio-Briquettes — biomass fuel briquettes. Futureline product, not yet in production.', depth)}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Futureline — Fuel Briquettes</span>
          <h3 class="resource-step__title">Bio-Briquettes</h3>
          <p class="resource-step__desc">Biomass fuel briquettes — a Futureline product, not yet in production.</p>
        </div>
      </article>
      <article class="resource-step">
        <!-- V88: client — use the official Eco Utility Products artwork
             (carousel-eco-utility-products stem); contained in the 4/3
             plate, no zoom/crop (same treatment as Bio-Briquettes, V83). -->
        <figure class="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          ${ecoPic('carousel-eco-utility-products', [640, 960, 1280], '(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)', 960, 1280, 720, 'Gaurikrit Eco Utility Products — official product artwork. Futureline product, not yet in production.', depth)}
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Futureline — Everyday Utility</span>
          <h3 class="resource-step__title">Eco Utility Products</h3>
          <p class="resource-step__desc">Practical daily-use products from naturally derived materials — not yet in production.</p>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- ============================================================
     S3. IMPACT AREAS — qualitative, NO counters (§38 S3 / §24)
     ============================================================ -->
<section class="section section--paper" id="impact-areas" aria-labelledby="imp-title">
  <div class="container">
    <div class="sustain-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Section 03 — Impact Areas</span>
      <h2 class="section-heading__title" id="imp-title">Impact areas to evaluate</h2>
      <p class="section-heading__desc">
        Five areas, described qualitatively &mdash; no numbers until verified data
        exists.
      </p>
    </div>
    <div class="impact-list" data-reveal-stagger>
${impactRows}
    </div>
    <p class="impact-note" data-reveal>
      Verified figures will be published as project data becomes available &mdash;
      see the measurement framework below.
    </p>
  </div>
</section>

<!-- ============================================================
     S4. APPLICATION DIRECTIONS
     ============================================================ -->
<section class="section section--limewash" id="replacing" aria-labelledby="rep-title">
  <div class="container">
    <div class="sustain-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Section 04 — Applications</span>
      <h2 class="section-heading__title" id="rep-title">Application directions</h2>
      <p class="section-heading__desc">
        Each ecosystem direction explores a practical alternative to
        conventional, resource-intensive materials.
      </p>
    </div>
    <div class="app-matrix" data-reveal-stagger>
${appGroups}
    </div>
  </div>
</section>

<!-- ============================================================
     S5. RURAL VALUE CREATION
     ============================================================ -->
<section class="section section--haldi-wash" id="rural-value" aria-labelledby="rural-title">
  <div class="container">
    <article class="story-chapter" data-reveal>
      <div>
        <span class="story-chapter__num" aria-hidden="true">05</span>
        <span class="story-chapter__kicker">Rural Value Creation</span>
      </div>
      <div>
        <h2 class="story-chapter__title" id="rural-title">Value created where the resource already is</h2>
        <div class="story-chapter__body">
          <p>
            Cow dung is gathered in rural and agricultural ecosystems. Developing
            it into products could create additional value around those
            ecosystems &mdash;
            for households, gaushalas and agricultural communities.
          </p>
          <p class="muted">
            Gaurikrit works with Gaushalas and institutions exploring
            cow-dung-based bio-products &mdash; see <a href="${relUrl('/contact/', depth)}">Partners</a>.
          </p>
        </div>
        <!-- V20 §49: the generated rural-landscape illustration is retired —
             no fake rural/project photography; the section is typographic. -->
      </div>
    </article>
  </div>
</section>

<!-- ============================================================
     S6. MEASUREMENT FRAMEWORK — numbers only when verified (§38)
     ============================================================ -->
<section class="section section--paper" id="measurement" aria-labelledby="meas-title">
  <div class="container">
    <div class="sustain-section__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Section 06 — Measurement Framework</span>
      <h2 class="section-heading__title section-heading__title--one-line" id="meas-title">How progress can be measured</h2>
      <p class="section-heading__desc">
        Quantified impact is published only when verified project data exists.
        Nothing on this page is a projected, estimated or aspirational number.
      </p>
    </div>
    <div class="measure-list" data-reveal-stagger>
${measurementItems}
    </div>
    <div style="margin-top: 2.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem;" data-reveal>
      <a class="btn btn--primary" href="${relUrl('/sustainability/', depth)}">Research &amp; Innovation</a>
      <a class="btn btn--outline" href="${relUrl('/contact/', depth)}">Discuss a Collaboration</a>
    </div>
  </div>
</section>

<!-- ============================================================
     CLIENT CAMPUS CONCEPT — illustrative visual
     ============================================================ -->
<section class="section section--paper" id="campus-concept" aria-labelledby="campus-concept-title">
  <div class="container">
    <div class="section-heading section-heading--left" data-reveal style="max-width: 48rem; margin-bottom: 2rem;">
      <span class="section-heading__eyebrow">Future Vision</span>
      <h2 class="section-heading__title section-heading__title--one-line" id="campus-concept-title">A Direction for a Circular Campus</h2>
      <p class="section-heading__desc">
        An illustrative concept of how a future Gaurikrit campus could integrate
        cattle care, resource recovery and sustainable production.
      </p>
    </div>
    <figure class="journey-infographic" data-reveal>
      ${ecoPic('campus-sunrise', [640, 960, 1280, 1672], '(min-width: 1024px) 80vw, calc(100vw - 2.5rem)', 1280, 1672, 941, "A future Gaurikrit bioproducts campus at sunrise — showing bio-digesters, cattle shelters and green spaces.", depth)}
      <figcaption>A direction for a circular campus — integrating cattle care, resource recovery and sustainable production.</figcaption>
    </figure>
  </div>
</section>
`;
}

// ---- Innovation (V16 NEW route /sustainability/) ----
function innovationBody(depth) {
    const methodItems = [
        { num: '01', name: 'Material-first',  desc: 'Each direction begins with a natural material and its properties, not a market template.' },
        { num: '02', name: 'Application-led', desc: 'Research is guided by real applications \u2014 walls, fuel, ritual and daily use.' },
        { num: '03', name: 'Tradition-aware', desc: 'Indian material traditions inform where technologies should serve, not erase.' },
        { num: '04', name: 'Verified before published', desc: 'Directions are shared as directions. Results are shared only once verified.' },
    ];

    const focusItems = INNOVATION_AREAS.map((focus) => `        <div class="innov-focus__item">
          <span class="innov-focus__num" aria-hidden="true">${e(focus.num)}</span>
          <h3 class="innov-focus__name">${e(focus.name)}</h3>
          <p class="innov-focus__desc">${e(focus.desc)}</p>
        </div>`).join('\n');

    const methodGrid = methodItems.map((item) => `        <div class="innov-method__item">
          <span class="innov-method__num" aria-hidden="true">${e(item.num)}</span>
          <h3 class="innov-method__name">${e(item.name)}</h3>
          <p class="innov-method__desc">${e(item.desc)}</p>
        </div>`).join('\n');

    return `<style>
  .innov-hero { background: var(--forest); color: var(--paper); padding-top: calc(var(--header-h) + 2rem); padding-bottom: clamp(3rem, 6vw, 5rem); }
  .innov-hero__grid { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) { .innov-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
  .innov-hero__eyebrow { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--haldi); margin-bottom: 0.5rem; }
  .innov-hero__eyebrow::before { content: ""; width: 2rem; height: 1px; background: var(--haldi); }
  .innov-hero__title { font-family: var(--font-display); font-size: clamp(2.25rem, 6vw, 4.5rem); font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; text-wrap: balance; margin-bottom: 1.5rem; color: var(--paper); }
  .innov-hero__lead { font-size: clamp(1.0625rem, 1.5vw, 1.25rem); line-height: 1.6; color: var(--paper); opacity: 0.85; max-width: 36rem; margin-bottom: 2rem; }
  .innov-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .innov-hero__composition { margin: 0; position: relative; overflow: hidden; border-radius: 0.25rem; aspect-ratio: 8 / 5; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3); }
  .innov-hero__composition img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .innov-hero__caption { margin-top: 0.875rem; font-size: 0.6875rem; color: var(--paper); opacity: 0.6; letter-spacing: 0.02em; line-height: 1.5; font-style: italic; }
  .innov-focus { padding-block: clamp(3rem, 6vw, 5rem); }
  .innov-focus__head { max-width: 48rem; margin-bottom: 3rem; }
  .innov-focus__grid { display: grid; gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 0.25rem; overflow: hidden; }
  @media (min-width: 768px) { .innov-focus__grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .innov-focus__grid { grid-template-columns: repeat(6, 1fr); } .innov-focus__item:nth-child(-n+3) { grid-column: span 2; } .innov-focus__item:nth-child(4) { grid-column: 2 / span 2; } .innov-focus__item:nth-child(5) { grid-column: span 2; } }
  .innov-focus__item { background: var(--paper); padding: clamp(1.75rem, 3vw, 2.5rem); display: flex; flex-direction: column; gap: 0.75rem; transition: background-color var(--dur) var(--ease); }
  .innov-focus__item:hover { background: var(--paper-warm); }
  .innov-focus__num { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 3.75rem); font-weight: 700; color: var(--haldi); line-height: 1; letter-spacing: -0.03em; }
  .innov-focus__name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.5rem); font-weight: 700; color: var(--primary); letter-spacing: -0.01em; line-height: 1.2; }
  .innov-focus__desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }
  .innov-focus__disclaimer { margin-top: 2rem; padding: 1rem 1.25rem; background: color-mix(in srgb, var(--haldi) 8%, transparent); border-left: 3px solid var(--haldi); border-radius: 0 0.1875rem 0.1875rem 0; font-size: 0.8125rem; color: var(--fg-muted); line-height: 1.5; }
  .innov-method { background: var(--limewash); padding-block: clamp(3rem, 6vw, 5rem); }
  .innov-method__head { max-width: 48rem; margin-bottom: 3rem; }
  .innov-method__grid { display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 768px) { .innov-method__grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .innov-method__grid { grid-template-columns: repeat(4, 1fr); } }
  .innov-method__item { position: relative; padding-top: 2rem; border-top: 2px solid var(--haldi); }
  .innov-method__num { position: absolute; top: -0.75rem; left: 0; font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em; color: var(--haldi); background: var(--limewash); padding-right: 0.5rem; }
  .innov-method__name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.375rem); font-weight: 700; color: var(--primary); margin-bottom: 0.5rem; letter-spacing: -0.01em; line-height: 1.2; }
  .innov-method__desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }
  .innov-documented { padding-block: clamp(3rem, 6vw, 5rem); }
  .innov-documented__grid { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) { .innov-documented__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }
  .innov-documented__label { display: inline-block; font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--forest); background: color-mix(in srgb, var(--forest) 8%, transparent); padding: 0.3125rem 0.75rem; border-radius: 0.1875rem; margin-bottom: 1rem; }
  .innov-documented__title { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 700; letter-spacing: -0.01em; line-height: 1.2; margin-bottom: 1rem; text-wrap: balance; }
  .innov-documented__body { font-size: 1rem; line-height: 1.7; color: var(--fg); max-width: 36rem; margin-bottom: 1.5rem; }
  .innov-documented__links { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .innov-documented__image { position: relative; overflow: hidden; border-radius: 0.25rem; box-shadow: 0 4px 20px rgba(16, 47, 32, 0.1); }
  .innov-documented__image img { width: 100%; height: auto; display: block; }
  .innov-exploratory { background: var(--paper-warm); padding-block: clamp(3rem, 6vw, 5rem); }
  .innov-exploratory__head { max-width: 48rem; margin-bottom: 2.5rem; }
  .innov-exploratory__cards { display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 768px) { .innov-exploratory__cards { grid-template-columns: repeat(2, 1fr); } }
  .innov-exploratory__card { background: var(--paper); border-radius: 0.25rem; overflow: hidden; box-shadow: 0 2px 12px rgba(16, 47, 32, 0.06); display: flex; flex-direction: column; }
  .innov-exploratory__card-figure { aspect-ratio: 16 / 9; overflow: hidden; background: var(--paper-warm); }
  .innov-exploratory__card-figure img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .innov-exploratory__card-body { padding: clamp(1.25rem, 2vw, 1.75rem); display: flex; flex-direction: column; gap: 0.75rem; }
  .innov-exploratory__card-name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.375rem); font-weight: 700; color: var(--primary); letter-spacing: -0.01em; }
  .innov-exploratory__card-desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }
  .innov-exploratory__card-status { font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--forest); background: color-mix(in srgb, var(--haldi) 10%, transparent); padding: 0.25rem 0.625rem; border-radius: 0.1875rem; width: fit-content; border: 1px solid color-mix(in srgb, var(--haldi) 30%, transparent); }
  .innov-cta { background: var(--forest-deep); color: var(--paper); padding-block: clamp(3rem, 6vw, 5rem); text-align: center; }
  .innov-cta__eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--haldi); margin-bottom: 1rem; }
  .innov-cta__title { font-family: var(--font-display); font-size: clamp(1.75rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.15; margin-bottom: 1rem; text-wrap: balance; color: var(--paper); }
  .innov-cta__sub { font-size: 1.0625rem; line-height: 1.6; color: var(--paper); opacity: 0.8; max-width: 36rem; margin: 0 auto 2rem; }
  .innov-cta__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
</style>

<section class="innov-hero" aria-labelledby="innov-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb" style="margin-bottom: 1.5rem;">
      <a href="${relUrl('/', depth)}" style="color: var(--paper); opacity: 0.6;">Home</a>
      <span style="color: var(--paper); opacity: 0.4;">&rsaquo;</span>
      <span style="color: var(--paper);">Innovation</span>
    </nav>
    <div class="innov-hero__grid" data-reveal>
      <div>
        <span class="innov-hero__eyebrow">Research &amp; Innovation</span>
        <h1 class="innov-hero__title" id="innov-title">Where Tradition Meets Technology</h1>
        <p class="innov-hero__lead">
          Gaurikrit&rsquo;s research direction explores how a natural material
          understood by tradition can be developed with contemporary methods &mdash;
          into coatings, fuels, composites and building materials.
        </p>
        <div class="innov-hero__ctas">
          <a class="btn btn--primary" href="#focus-areas">The Five Focus Areas</a>
          <a class="btn btn--secondary" href="${relUrl('/sustainability/', depth)}">Sustainability</a>
        </div>
      </div>
      <figure class="innov-hero__composition">
        <picture>
          <source type="image/webp" srcset="${assetUrl('/assets/images/ecosystem/innovation-material-study-640.webp', depth)} 640w, ${assetUrl('/assets/images/ecosystem/innovation-material-study-960.webp', depth)} 960w, ${assetUrl('/assets/images/ecosystem/innovation-material-study-1280.webp', depth)} 1280w, ${assetUrl('/assets/images/ecosystem/innovation-material-study-1536.webp', depth)} 1536w"
                  sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)">
          <img src="${assetUrl('/assets/images/ecosystem/innovation-material-study-1280.jpg', depth)}"
               alt="Illustrative still-life of straw, compressed organic-fibre forms and a mineral-textured surface, exploring natural materials and contemporary applications"
               width="1536" height="960"
               loading="eager" fetchpriority="high" decoding="async">
        </picture>
      </figure>
    </div>
    <p class="innov-hero__caption">
      Illustrative material study &mdash; an editorial visual, not a photograph of Gaurikrit products, a production line or an operational facility.
    </p>
  </div>
</section>

<section class="section section--paper innov-focus" id="focus-areas" aria-labelledby="focus-title">
  <div class="container">
    <div class="innov-focus__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Focus Areas</span>
      <h2 class="section-heading__title" id="focus-title">Five directions under exploration</h2>
      <p class="section-heading__desc">
        These are research directions &mdash; not proven accomplishments, patents or facilities.
        Each explores how a natural material could serve a contemporary application.
      </p>
    </div>
    <div class="innov-focus__grid" data-reveal-stagger>
${focusItems}
    </div>
    <p class="innov-focus__disclaimer" data-reveal>
      These focus areas represent research directions only. They are not presented as
      proven accomplishments, completed research, operational capabilities or
      commercially available products unless separately documented.
    </p>
  </div>
</section>

<section class="innov-method" id="method" aria-labelledby="method-title">
  <div class="container">
    <div class="innov-method__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">How we explore</span>
      <h2 class="section-heading__title" id="method-title">Material-first, application-led</h2>
      <p class="section-heading__desc">
        Four principles guide how Gaurikrit approaches each research direction.
      </p>
    </div>
    <div class="innov-method__grid" data-reveal-stagger>
${methodGrid}
    </div>
  </div>
</section>

<section class="section section--paper innov-documented" id="documented" aria-labelledby="doc-title">
  <div class="container">
    <div class="innov-documented__grid" data-reveal>
      <div>
        <span class="innov-documented__label">Documented product family</span>
        <h2 class="innov-documented__title" id="doc-title">Eco-Paints &mdash; where the direction became products</h2>
        <p class="innov-documented__body">
          The natural-coatings focus is the most developed: Prakritik Distemper
          and Prakritik Emulsion are documented, specified products with real
          client photography &mdash; the reference point for how a research
          direction becomes a Gaurikrit family.
        </p>
        <div class="innov-documented__links">
          <a class="btn btn--primary" href="${relUrl('/products/prakritik-distemper/', depth)}">Prakritik Distemper</a>
          <a class="btn btn--secondary" href="${relUrl('/products/prakritik-emulsion/', depth)}">Prakritik Emulsion</a>
          <a class="btn btn--outline" href="${relUrl('/products/', depth)}#eco-paints">Explore Eco-Paints</a>
        </div>
      </div>
      <figure class="innov-documented__image">
        ${ecoPic('eco-paints-pair', [640, 960, 1280, 1920], '(min-width: 1024px) 55vw, calc(100vw - 2.5rem)', 1280, 1280, 800, 'Prakritik Distemper and Emulsion paint packs — the documented Eco-Paints product family', depth)}
        <figcaption style="padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted); border-top: 1px solid var(--border); font-style: italic;">
          Prakritik Distemper and Emulsion &mdash; the documented Eco-Paints family.
        </figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="innov-exploratory" id="exploratory" aria-labelledby="expl-title">
  <div class="container">
    <div class="innov-exploratory__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Futureline</span>
      <h2 class="section-heading__title" id="expl-title">Futureline directions &mdash; not yet in production</h2>
      <p class="section-heading__desc">
        Beyond the documented Eco-Paints family, Gaurikrit explores additional
        product directions. These are Futureline directions &mdash; not yet in production.
      </p>
    </div>
    <div class="innov-exploratory__cards" data-reveal-stagger>
      <article class="innov-exploratory__card">
        <figure class="innov-exploratory__card-figure">
          ${ecoPic('carousel-bio-briquettes', [640, 960, 1280], '(min-width: 768px) 45vw, calc(100vw - 2.5rem)', 1280, 1920, 1080, 'Gaurikrit Bio-Briquettes —  for a Futureline biomass fuel direction, not yet in production', depth)}
        </figure>
        <div class="innov-exploratory__card-body">
          <span class="innov-exploratory__card-status">Futureline · Not yet in production</span>
          <h3 class="innov-exploratory__card-name">Bio-Briquettes</h3>
          <p class="innov-exploratory__card-desc">
            A biomass-based fuel direction exploring how natural material streams
            could serve fuel applications. Not yet in production.
          </p>
          <a class="btn btn--outline" href="${relUrl('/products/', depth)}#bio-briquettes">Explore the direction</a>
        </div>
      </article>
      <article class="innov-exploratory__card">
        <figure class="innov-exploratory__card-figure">
          ${ecoPic('carousel-eco-utility-products', [640, 960, 1280], '(min-width: 768px) 45vw, calc(100vw - 2.5rem)', 1280, 1920, 1080, 'Gaurikrit Eco Utility Products —  for a Futureline utility products direction, not yet in production', depth)}
        </figure>
        <div class="innov-exploratory__card-body">
          <span class="innov-exploratory__card-status">Futureline · Not yet in production</span>
          <h3 class="innov-exploratory__card-name">Eco Utility Products</h3>
          <p class="innov-exploratory__card-desc">
            Practical daily-use products from naturally derived materials &mdash;
            a plastic-reducing direction for homes, gardens and everyday routines.
            Not yet in production.
          </p>
          <a class="btn btn--outline" href="${relUrl('/products/', depth)}#utility-products">Explore the direction</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="innov-cta" aria-labelledby="collab-title">
  <div class="container">
    <div data-reveal>
      <span class="innov-cta__eyebrow">Collaboration</span>
      <h2 class="innov-cta__title" id="collab-title">Discuss a Collaboration</h2>
      <p class="innov-cta__sub">
        Research programmes, institutions and sustainability partners &mdash;
        talk to Gaurikrit about material directions and collaboration.
      </p>
      <div class="innov-cta__actions">
        <a class="btn btn--primary" href="${relUrl("/contact/", depth)}">Become a Partner</a>
        <a class="btn btn--secondary" href="${relUrl('/contact/', depth)}">Contact Gaurikrit</a>
      </div>
    </div>
  </div>
</section>
`;
}


// ============================================================
// 5. BUILD ORCHESTRATION
// ============================================================

// Each entry defines:
//   - route: file path under docs/ to write the generated HTML to.
//   - depth: number of directory levels below docs/ (used for rel-path prefix).
//   - pageMeta: {title, description, canonical, pageClass} — mirrors PHP pages
//   - body: function (depth) => string
// ============================================================
// V18 — COLOURS PAGE (/colours/): the client-backed colour experience.
// Wall-only visualizer (SVG evenodd mask + multiply blend), 12 Signature
// + 24 Premium client-supplied shades, tabs, #shade=GK-xxx deep links.
// ============================================================

function coloursBody(depth) {
    const wallPic = ecoPic('colours-wall', [960, 1280, 1600],
        '(min-width: 1024px) 56vw, calc(100vw - 2.5rem)', 1280, 1280, 720,
        'A plain freshly painted pearl cream wall — the base surface for shade previews', depth,
        'class="colours-wall__art" loading="eager" ');

    const shadeBtn = (shade) => `          <button type="button" class="shade" role="radio" aria-checked="false"
                  style="--shade: ${shade.hex};"
                  data-shade="${shade.hex}"
                  data-shade-name="${e(shade.name)}"
                  data-shade-code="${e(shade.code)}"
                  aria-label="${e(shade.name)} — ${e(shade.code)}">
            <span class="shade__chip" aria-hidden="true"></span>
            <span class="shade__name">${e(shade.name)}</span>
            <span class="shade__code">${e(shade.code)}</span>
          </button>`;

    const signatureShades = SHADE_SIGNATURE.map(shadeBtn).join('\n');

    const premiumGroups = SHADE_PREMIUM_GROUPS.map((group) => `          <div class="premium-group" id="${e(group.id)}">
            <div class="premium-group__head">
              <h3 class="premium-group__name">${e(group.name)}</h3>
              <span class="premium-group__range">
                ${e(group.shades[0].code)} – ${e(group.shades[group.shades.length - 1].code)}
              </span>
            </div>
            <div class="shade-grid" role="radiogroup" aria-label="${e(group.name)} shades">
${group.shades.map(shadeBtn).join('\n')}
            </div>
          </div>`).join('\n');

    const premiumIndex = SHADE_PREMIUM_GROUPS.map(
        (group) => `          <a href="#${e(group.id)}">${e(group.name)}</a>`,
    ).join('\n');

    const heroStrokes = [0, 3, 4, 6, 8, 10].map(
        (i) => `        <span class="colours-hero__stroke" style="background: ${SHADE_SIGNATURE[i].hex}"></span>`,
    ).join('\n');

    return `<style>
  /* ===== V18 §43-45 — Colours page (page-local structures only). ===== */
  .colours-hero__grid {
    display: grid; gap: clamp(1.5rem, 3vw, 3rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) { .colours-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
  .story-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  .colours-hero__ribbon { display: flex; gap: 0.5rem; margin-top: 0; }
  .colours-hero__stroke {
    flex: 1 1 0; min-width: 0; aspect-ratio: 5 / 2.2;
    border-radius: 999px 999px 40% 30% / 70% 60% 30% 25%;
    border: 1px solid rgba(23, 63, 43, 0.10);
  }
  .colours-hero__stroke:nth-child(odd) { transform: translateY(0.45rem) rotate(-0.4deg); }
  .colours-hero__stroke:nth-child(even) { transform: translateY(-0.2rem) rotate(0.5deg); }

  .colour-experience { position: relative; }
  .colour-unit { display: grid; gap: clamp(1.5rem, 3vw, 3rem); grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 1024px) { .colour-unit { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: start; } }
  .colour-unit .colours-wall { border: 1px solid var(--border); border-radius: var(--r-panel); }

  .colour-readout { display: flex; flex-direction: column; gap: 1.25rem; }
  .colour-readout__label {
    font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--fg-muted); font-weight: 600;
  }
  .colour-readout__name {
    font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem);
    line-height: 1.05; color: var(--charcoal); min-height: 2.6rem;
  }
  .colour-readout__code {
    font-size: 0.9375rem; font-weight: 600; color: var(--haldi-deep, #8A6A1F);
    letter-spacing: 0.06em; font-variant-numeric: tabular-nums;
  }
  .colour-readout__hint { font-size: 0.9375rem; color: var(--fg-muted); max-width: 26rem; }

  /* ===== V81 client corrections (WhatsApp review, batch 1) ===== */
  #wall-preview .section-heading__desc { text-align: left; hyphens: none; }
  /* Client (Hindi): "wall color choose karne ka option samne hi hona chahiye,
     otherwise interaction to site will be missed" — inline chooser under
     the wall, inside the wall-preview section. */
  .wall-inline-chooser { margin-top: clamp(1.5rem, 3vw, 2.5rem); }
  .wall-inline-chooser__head {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5rem 1rem;
    margin-bottom: 0.875rem;
  }
  .wall-inline-chooser__title {
    font-family: var(--font-display); font-weight: 700;
    font-size: clamp(1.125rem, 2vw, 1.375rem); color: var(--charcoal);
  }
  .wall-inline-chooser__note { font-size: 0.8125rem; color: var(--fg-muted); }
  .wall-inline-chooser .shade-grid { grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr)); }
  .wall-inline-chooser__more { margin-top: 0.875rem; }

  .colour-tabs {
    display: inline-flex; border: 1px solid var(--border); border-radius: var(--r-pill);
    overflow: hidden; background: var(--paper);
  }
  .colour-tabs__tab {
    min-height: 44px; padding: 0.5rem 1.25rem; border: 0; background: transparent;
    font: inherit; font-weight: 600; font-size: 0.9375rem; color: var(--fg-muted);
    cursor: pointer; display: inline-flex; align-items: center; gap: 0.5rem;
  }
  .colour-tabs__tab + .colour-tabs__tab { border-left: 1px solid var(--border); }
  .colour-tabs__tab[aria-pressed="true"] { background: var(--forest); color: var(--primary-fg); }
  .colour-tabs__count { font-size: 0.75rem; opacity: 0.75; font-variant-numeric: tabular-nums; }

  .shade-grid { display: grid; gap: clamp(1rem, 2vw, 1.5rem); grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 640px)  { .shade-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (min-width: 1024px) { .shade-grid { grid-template-columns: repeat(4, 1fr); } }
  @media (min-width: 1280px) { .shade-grid { grid-template-columns: repeat(6, 1fr); } }

  .shade {
    border: 0; background: none; padding: 0; text-align: left; cursor: pointer;
    display: flex; flex-direction: column; gap: 0.5rem; min-width: 0;
    border-radius: 8px; font: inherit; color: inherit;
  }
  .shade:focus-visible { outline: 2px solid var(--forest); outline-offset: 3px; }
  .shade__chip {
    aspect-ratio: 4 / 3; width: 100%; display: block; position: relative;
    background: var(--shade);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 90'%3E%3Cpath d='M8,11 C30,6.5 90,5.5 112,9.5 C116,26 115,63 113,81.5 C88,85.5 31,86.5 10.5,81.5 C5.5,60 5,30 8,11 Z' fill='%23000'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 90'%3E%3Cpath d='M8,11 C30,6.5 90,5.5 112,9.5 C116,26 115,63 113,81.5 C88,85.5 31,86.5 10.5,81.5 C5.5,60 5,30 8,11 Z' fill='%23000'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%; mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
    transition: transform 0.2s var(--ease);
  }
  .shade:hover .shade__chip { transform: translateY(-2px); }
  .shade[data-active="true"] .shade__chip { outline: 2px solid var(--forest); outline-offset: 3px; }
  .shade__name { font-weight: 600; font-size: 0.9375rem; color: var(--charcoal); line-height: 1.25; }
  .shade__code {
    font-size: 0.8125rem; color: var(--fg-muted); letter-spacing: 0.05em;
    font-variant-numeric: tabular-nums;
  }

  .premium-groups { display: flex; flex-direction: column; gap: clamp(2rem, 4vw, 3.25rem); }
  .premium-group__head {
    border-top: 1px solid var(--border); padding-top: 1rem; margin-bottom: 0.5rem;
    display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
  }
  .premium-group__name {
    font-family: var(--font-display); font-size: clamp(1.25rem, 2vw, 1.5rem);
    color: var(--charcoal);
  }
  .premium-group__range { font-size: 0.8125rem; color: var(--fg-muted); font-variant-numeric: tabular-nums; }
  .premium-index { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; margin-bottom: 1.5rem; }
  .premium-index a { color: var(--forest); text-decoration-color: rgba(23, 63, 43, 0.35); font-size: 0.875rem; }
  .premium-index a:hover, .premium-index a:focus-visible { text-decoration-thickness: 2px; }

  .shade-sticky {
    position: sticky; top: calc(4.75rem + 0.5rem); z-index: 30;
    display: none; align-items: center; gap: 0.625rem;
    background: var(--paper); border: 1px solid var(--border); border-radius: var(--r-pill);
    padding: 0.4rem 0.9rem; margin: 0 auto 1.25rem; width: fit-content;
    box-shadow: 0 6px 18px rgba(23, 63, 43, 0.10);
    visibility: hidden; opacity: 0; transform: translateY(-6px);
    transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);
  }
  @media (max-width: 767px) { .shade-sticky { display: flex; } }
  .shade-sticky[data-has-selection="true"] { visibility: visible; opacity: 1; transform: none; }
  .shade-sticky__dot { width: 0.875rem; height: 0.875rem; border-radius: 50%; border: 1px solid var(--border); background: var(--limewash); }
  .shade-sticky__name { font-weight: 600; font-size: 0.875rem; }
  .shade-sticky__code { font-size: 0.75rem; color: var(--fg-muted); font-variant-numeric: tabular-nums; }

  .colour-note {
    max-width: 46rem; border-top: 1px solid var(--border);
    padding-top: 1.25rem; font-size: 0.9375rem; color: var(--fg-muted);
    display: flex; flex-direction: column; gap: 0.75rem;
  }
  .colour-note strong { color: var(--charcoal); font-weight: 600; }

  .colours-cta__grid {
    display: grid; gap: clamp(1.5rem, 3vw, 3rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) { .colours-cta__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
  .colours-cta__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .colours-cta__actions .btn { min-width: 12rem; }

  @media (prefers-reduced-motion: reduce) {
    .shade__chip, .shade-sticky { transition: none; }
    .shade:hover .shade__chip { transform: none; }
  }
</style>

<!-- ============================================================
     01. HERO — Colours Inspired by Nature.
     ============================================================ -->
<section class="story-hero bg-limewash" aria-labelledby="colours-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="${relUrl('/', depth)}">Home</a><span>›</span>
      <span>Colours</span>
    </nav>
    <div class="colours-hero__grid" data-reveal>
      <div>
        <span class="eyebrow">Prakritik Paint</span>
        <h1 class="story-hero__title" id="colours-title">Colours Inspired by Nature</h1>
        <p class="story-hero__lead">
          Explore the Signature and Premium shade collections supplied for
          Gaurikrit Prakritik Paint — every shade name and code exactly as
          printed on the client shade card, previewed live on the wall.
        </p>
        <div class="story-hero__ctas">
          <a class="btn btn--primary" href="#wall-preview">Preview Shades on the Wall</a>
          <a class="btn btn--secondary" href="${relUrl('/products/#eco-paints', depth)}">Eco-Paints Family</a>
        </div>
      </div>
      <div class="colours-hero__ribbon" aria-hidden="true">
${heroStrokes}
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     02-05. THE COLOUR EXPERIENCE — one shared visualizer state.
     ============================================================ -->
<div class="colour-experience" data-colour-study>

  <div class="shade-sticky" data-shade-sticky data-has-selection="false" aria-live="polite">
    <span class="shade-sticky__dot" data-shade-sticky-dot aria-hidden="true"></span>
    <span class="shade-sticky__name" data-shade-sticky-name>—</span>
    <span class="shade-sticky__code" data-shade-sticky-code>—</span>
  </div>

  <section class="section section--paper" id="wall-preview" aria-labelledby="wall-preview-title">
    <div class="container">
      <div class="section-heading section-heading--left" data-reveal>
        <span class="section-heading__eyebrow">Wall Preview</span>
        <h2 class="section-heading__title" id="wall-preview-title">See a shade on the wall</h2>
        <p class="section-heading__desc">
          Select any shade below — the whole wall repaints instantly. The
          floor and surroundings stay exactly as they are.
        </p>
      </div>

      <div class="colour-unit" data-reveal>
        <div class="colours-wall" data-colour-wall>
          ${wallPic}
          <!-- V88: full-bleed wall plane — paint rect ends at viewBox y=740,
               right on the wall/floor junction of the base photo. -->
          <svg class="colours-wall__tint" viewBox="0 0 1344 768"
               preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <path class="colours-wall__paint"
                  d="M0,0 H1344 V740 H0 Z" />
          </svg>
          <span class="colours-wall__label">
            <span data-colour-label>Natural limewash</span>
          </span>
        </div>

        <div class="colour-readout">
          <div>
            <p class="colour-readout__label">Selected shade</p>
            <p class="colour-readout__name" data-shade-name-el>—</p>
            <p class="colour-readout__code" data-shade-code-el>—</p>
          </div>
          <div role="group" aria-label="Shade collections">
            <div class="colour-tabs">
              <button type="button" class="colour-tabs__tab" data-collection-tab="signature" aria-pressed="true">
                Signature <span class="colour-tabs__count">12</span>
              </button>
              <button type="button" class="colour-tabs__tab" data-collection-tab="premium" aria-pressed="false">
                Premium <span class="colour-tabs__count">GK-201-230</span>
              </button>
            </div>
          </div>
          <p class="colour-readout__hint">
            Signature and Premium are two separate shade collections.
            Every swatch shows the shade name and its card code.
          </p>
          <p class="colours-share">
            <button type="button" class="copy-btn" data-colour-copy data-copy="" hidden
                    aria-label="Copy a link to this shade">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span class="copy-btn__label">Copy link to this shade</span>
            </button>
          </p>
        </div>

        <!-- V81: shade chooser placed right in front (client instruction) —
             the twelve Signature swatches render directly under the wall;
             selecting here drives the same wall preview and readout. -->
        <div class="wall-inline-chooser" role="group" aria-label="Choose a shade for the wall preview">
          <div class="wall-inline-chooser__head">
            <h3 class="wall-inline-chooser__title">Choose a shade</h3>
            <span class="wall-inline-chooser__note">Tap a swatch — the wall changes instantly.</span>
          </div>
          <div class="shade-grid" role="radiogroup" aria-label="Signature Collection shades (inline chooser)">
${signatureShades}
          </div>
          <p class="wall-inline-chooser__more">
            <a class="btn btn--outline" href="#premium">Premium collection GK-201&ndash;230 below</a>
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--limewash" id="signature" aria-labelledby="signature-title" data-collection-panel="signature">
    <div class="container">
      <div class="section-heading section-heading--left" data-reveal>
        <span class="section-heading__eyebrow">Signature Collection</span>
        <h2 class="section-heading__title" id="signature-title">Twelve signature shades</h2>
        <p class="section-heading__desc">
          The Signature Collection as printed on the client shade card —
          codes GK-101 to GK-112.
        </p>
      </div>
      <div class="shade-grid" data-reveal-stagger role="radiogroup" aria-label="Signature Collection shades">
${signatureShades}
      </div>
    </div>
  </section>

  <section class="section section--paper" id="premium" aria-labelledby="premium-title" data-collection-panel="premium" hidden>
    <div class="container">
      <div class="section-heading section-heading--left" data-reveal>
        <span class="section-heading__eyebrow">Premium Collection</span>
        <h2 class="section-heading__title" id="premium-title">The Premium Collection, in five groups</h2>
        <p class="section-heading__desc">
          As printed on the client shade card — Natural Neutrals, Sunshine,
          Nature Greens, Sky &amp; Water and Earth &amp; Heritage, codes
          GK-201 to GK-230.
        </p>
      </div>

      <nav class="premium-index" data-reveal aria-label="Premium Collection groups">
${premiumIndex}
      </nav>

      <div class="premium-groups">
${premiumGroups}
      </div>
    </div>
  </section>

  <section class="section section--haldi-wash" id="shade-note" aria-labelledby="shade-note-title">
    <div class="container">
      <div class="colour-note" data-reveal>
        <h2 class="section-heading__eyebrow" id="shade-note-title">About these previews</h2>
        <p>
          <strong>Digital previews are indicative.</strong> Actual colour may
          vary with surface, application, lighting and display.
        </p>
        <p>
          Signature and Premium are two separate shade collections supplied by
          Gaurikrit. Shade names and codes are shown exactly as printed on the
          shade card — confirm physical shade cards, availability across the
          Distemper and Emulsion formats, and current stock with Gaurikrit
          before specifying. <a href="${relUrl('/contact/', depth)}">Ask about shade availability →</a>
        </p>
      </div>
    </div>
  </section>

</div>

<!-- ============================================================
     06. ECO-PAINT CTA
     ============================================================ -->
<section class="section section--forest" aria-labelledby="colours-cta-title">
  <div class="container">
    <div class="colours-cta__grid" data-reveal>
      <div>
        <span class="section-heading__eyebrow">The Documented Family</span>
        <h2 class="vision-mission__title" id="colours-cta-title">Colours for the Eco-Paints Family</h2>
        <p class="vision-mission__text">
          These collections belong to Gaurikrit's documented Eco-Paints
          direction — Prakritik Distemper and Prakritik Emulsion, finished in
          a natural matt.
        </p>
      </div>
      <div class="colours-cta__actions">
        <a class="btn btn--primary" href="${relUrl('/products/#eco-paints', depth)}">Explore Eco-Paints</a>
        <a class="btn btn--secondary" href="${relUrl('/paint-calculator/', depth)}">Plan Your Quantity</a>
      </div>
    </div>
  </div>
</section>
`;
}

const PAGES = [
    {
        route: 'index.html',
        depth: 0,
        pageMeta: {
            title: 'Gaurikrit — Circular Material Solutions from Natural Resources',
            description:
                'Gaurikrit builds a material ecosystem around one natural resource — cow dung — from Prakritik Eco-Paints to Cow-Dung Logs and Bio-Briquettes fuel directions and Eco Utility Products. Circular economy from Khurja, Uttar Pradesh.',
            canonical: '/',
            pageClass: 'home',
        },
        body: homeBody,
    },
    {
        route: 'products/index.html',
        depth: 1,
        pageMeta: {
            title: 'Products — Eco-Paints, Biomass & Sustainable Material Solutions | Gaurikrit',
            description:
                'The Gaurikrit product ecosystem: Eco-Paints (Prakritik Distemper and Emulsion, fully documented) plus Cow-Dung Logs (development direction) and Bio-Briquettes and Eco Utility Products (Futureline product directions, not yet in production) — one natural resource, multiple applications.',
            canonical: '/products/',
            pageClass: 'products',
        },
        body: productsBody,
    },
    {
        route: 'products/prakritik-distemper/index.html',
        depth: 2,
        pageMeta: {
            title: 'Prakritik Distemper Paint — Cow Dung-Based | Gaurikrit',
            description:
                'Prakritik Distemper Paint: cow dung-based, matt finish, 1-20 kg packs, 200 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.',
            canonical: '/products/prakritik-distemper/',
            pageClass: 'product-distemper',
        },
        body: distemperBody,
    },
    {
        route: 'products/prakritik-emulsion/index.html',
        depth: 2,
        pageMeta: {
            title: 'Prakritik Emulsion Paint — Cow Dung-Based | Gaurikrit',
            description:
                'Prakritik Emulsion Paint: cow dung-based, matt finish, 1-20 litre packs, 300 sq.ft.** coverage, Interior & Exterior usage. From Gaurikrit Bio Products, Khurja, Uttar Pradesh.',
            canonical: '/products/prakritik-emulsion/',
            pageClass: 'product-emulsion',
        },
        body: emulsionBody,
    },
    {
        route: 'why-prakritik/index.html',
        depth: 1,
        pageMeta: {
            title: 'Why Prakritik Paint — An Old Material, Reconsidered | Gaurikrit',
            description:
                'Cow dung has been used on Indian walls for generations. Prakritik Paint carries that material into a contemporary paint format. The material, the tradition, the wall.',
            canonical: '/why-prakritik/',
            pageClass: 'why-prakritik',
        },
        body: whyPrakritikBody,
    },
    {
        route: 'colours/index.html',
        depth: 1,
        pageMeta: {
            title: 'Prakritik Paint Colours — Gaurikrit',
            description:
                'Explore Gaurikrit Prakritik Paint Signature and Premium shade collections, with interactive wall colour previews.',
            canonical: '/colours/',
            pageClass: 'colours',
        },
        body: coloursBody,
    },
    {
        route: 'about/index.html',
        depth: 1,
        pageMeta: {
            title: 'Our Story — Gaurikrit Bio Products',
            description:
                'The Gaurikrit story: one natural resource — cow dung — recognised by traditional India, carried into practical contemporary applications: Eco-Paints, fuel directions and utility products. Khurja, District Bulandshahr, Uttar Pradesh.',
            canonical: '/about/',
            pageClass: 'about',
        },
        body: aboutBody,
    },
    {
        route: 'sustainability/index.html',
        depth: 1,
        pageMeta: {
            title: 'Sustainability & Circular Economy — Gaurikrit',
            description:
                "Gaurikrit's sustainability framework: circular economy, resource utilisation, qualitative impact areas, applications that replace less sustainable alternatives, rural value creation and the measurement framework.",
            canonical: '/sustainability/',
            pageClass: 'sustainability',
        },
        body: sustainabilityBody,
    },
    {
        route: 'innovation/index.html',
        depth: 1,
        pageMeta: {
            title: 'Research & Innovation — Gaurikrit',
            description:
                "Gaurikrit's research focus areas: natural coatings, biomass energy, bio-composites, carbon reduction technologies and sustainable building materials — where tradition meets technology.",
            canonical: '/sustainability/',
            pageClass: 'innovation',
        },
        body: innovationBody,
    },
    {
        route: 'for-business/index.html',
        depth: 1,
        pageMeta: {
            title: 'Partners & Business Enquiries — Gaurikrit',
            description:
                'Build with Gaurikrit: distribution, dealership, architecture, contracting, institutional, industrial and sustainability partnerships around the Gaurikrit material ecosystem — Eco-Paints, Cow-Dung Logs, Bio-Briquettes and Eco Utility Products directions.',
            canonical: '/contact/',
            pageClass: 'for-business',
        },
        body: forBusinessBody,
    },
    {
        route: 'paint-calculator/index.html',
        depth: 1,
        pageMeta: {
            title: 'Paint Calculator — Estimate Your Project | Gaurikrit',
            description:
                'Walk through four quick choices to estimate your Prakritik Paint project. What you are painting, where, which format, and how much wall area. Send the summary to Gaurikrit.',
            canonical: '/paint-calculator/',
            pageClass: 'paint-calculator',
        },
        body: paintCalculatorBody,
    },
    {
        route: 'downloads/index.html',
        depth: 1,
        pageMeta: {
            title: 'Downloads — Prakritik Paint Brochure | Gaurikrit',
            description:
                'View or download the Prakritik Paint brochure for Distemper and Emulsion.',
            canonical: '/downloads/',
            pageClass: 'downloads',
        },
        body: downloadsBody,
    },
    {
        route: 'contact/index.html',
        depth: 1,
        pageMeta: {
            title: 'Talk to Gaurikrit — Contact | Gaurikrit Bio Products',
            description:
                'Email, phones, address and GSTIN for Gaurikrit Bio Products (OPC) Private Limited. Send an enquiry about Prakritik Distemper, Emulsion, bulk projects, partnerships or Gaushala collaboration.',
            canonical: '/contact/',
            pageClass: 'contact',
        },
        body: contactBody,
    },
];

function build() {
    console.log('STATIC-BUILD (V4): starting static site generation for GitHub Pages.');
    console.log('STATIC-BUILD (V4): source = ' + SRC);
    console.log('STATIC-BUILD (V4): output = ' + OUT);

    // Clean & recreate the output directory.
    if (existsSync(OUT)) {
        rmSync(OUT, { recursive: true, force: true });
    }
    mkdirSync(OUT, { recursive: true });

    // Generate the 10 main pages.
    let generated = 0;
    for (const page of PAGES) {
        const body = page.body(page.depth);
        const html = generatePage(page.pageMeta, page.depth, body);
        const fullPath = join(OUT, page.route);
        mkdirSync(dirname(fullPath), { recursive: true });
        writeFileSync(fullPath, html, 'utf8');
        console.log('STATIC-BUILD (V4): wrote ' + page.route + ' (' + html.length + ' bytes)');
        generated++;
    }

    // Generate 404.html at the docs root.
    const err404Body = error404Body(0);
    const err404Meta = {
        title: "404 — This wall hasn't been painted yet | Gaurikrit",
        description: "The page you were looking for has not been painted yet. Return to the Gaurikrit homepage.",
        canonical: '/',
        pageClass: 'error-404',
    };
    const err404Html = generatePage(err404Meta, 0, err404Body);
    writeFileSync(join(OUT, '404.html'), err404Html, 'utf8');
    console.log('STATIC-BUILD (V4): wrote 404.html (' + err404Html.length + ' bytes)');
    generated++;

    // Copy static assets: CSS + JS (the kept SVG illustrations — ashta-laabh-
    // seal, calculator-wall-scene, gaurikrit-cow-mark, field-botanicals —
    // are inlined directly into the HTML, so the PHP partials need not be
    // copied. The V4 picture tags reference real images in editorial/ etc.)
    const cssSrc = join(SRC, 'assets/css/app.css');
    const cssDestDir = join(OUT, 'assets/css');
    mkdirSync(cssDestDir, { recursive: true });
    copyFileSync(cssSrc, join(cssDestDir, 'app.css'));
    console.log('STATIC-BUILD (V4): copied assets/css/app.css');

    const jsSrcDir = join(SRC, 'assets/js');
    const jsDestDir = join(OUT, 'assets/js');
    mkdirSync(jsDestDir, { recursive: true });
    const jsFiles = readdirSync(jsSrcDir).filter((f) => f.endsWith('.js'));
    for (const f of jsFiles) {
        copyFileSync(join(jsSrcDir, f), join(jsDestDir, f));
        console.log('STATIC-BUILD (V4): copied assets/js/' + f);
    }

    // Copy ALL V4 asset directories to docs/assets/.
    // brand/ — gaurikrit-logo-full.png + gaurikrit-logo-mark.png
    // products/ — prakritik-group.jpg, prakritik-distemper.jpg, prakritik-emulsion.jpg
    // editorial/ — 12 files (6 editorial images × 2 formats: webp + jpg)
    // documents/ — prakritik-paint-brochure.pdf + prakritik-paint-brochure-cover.jpg
    // illustrations/ — legacy SVG fallbacks (zebu-study.png, courtyard-study.png + webp)
    // social/ — 10 OG images (og-home.jpg, og-products.jpg, etc.)
    // fonts/ — 3 woff2 files (noto-serif-devanagari, manrope-latin, newsreader-latin)
    for (const dir of ['brand', 'products', 'editorial', 'documents', 'social', 'fonts', 'images']) {
        cpSync(join(SRC, 'assets', dir), join(OUT, 'assets', dir), { recursive: true });
        console.log('STATIC-BUILD (V4): copied assets/' + dir + '/');
    }

    // Favicon + manifest files (root-level static assets).
    for (const file of ['favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'favicon-48x48.png',
        'apple-touch-icon.png', 'android-chrome-192x192.png', 'android-chrome-512x512.png', 'site.webmanifest']) {
        copyFileSync(join(SRC, file), join(OUT, file));
    }
    console.log('STATIC-BUILD (V4): copied favicon + manifest files');

    // .nojekyll — tells GitHub Pages NOT to process the site with Jekyll
    // (Jekyll ignores folders starting with `_` and would skip assets).
    writeFileSync(join(OUT, '.nojekyll'), '', 'utf8');
    console.log('STATIC-BUILD (V4): wrote .nojekyll');

    // The GitHub Pages copy is a noindex demonstration, not a second site.
    writeFileSync(
        join(OUT, 'robots.txt'),
        `User-agent: *\nDisallow: /\n`,
        'utf8',
    );
    console.log('STATIC-BUILD (V4): wrote robots.txt');

    console.log('STATIC-BUILD (V4): done — ' + generated + ' HTML files generated.');
}

build();
