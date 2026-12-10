/**
 * /products/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.products} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */\n  .editorial-image {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n\n  /* ===== 1. ECOSYSTEM HERO (45 / 55) — the official pair photo on a quiet\n     catalogue plate: hairline border, paper ground, natural 1420/618\n     aspect. No min-height dead zones, no accent stripe, no shadow. ===== */\n  .products-hero {\n    padding-top: calc(var(--header-h) + 2rem);\n    padding-bottom: 1.5rem;\n  }\n  .products-hero__grid {\n    display: grid; gap: 2.5rem; align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) {\n    .products-hero__grid { grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); gap: clamp(2rem, 4vw, 4rem); }\n  }\n  .products-hero__lockup { max-width: 42rem; }\n  /* V19: the pair master carries its own sweep — full-bleed, no box. */\n  .products-hero__visual {\n    position: relative; width: 100%;\n    overflow: hidden;\n  }\n  .products-hero__visual .hero-group-photo {\n    display: block;\n    width: 100%; height: auto;\n    border-radius: 0.1875rem;\n  }\n\n  /* V19 §36: representative category photos for Bio-Coal + Utility —\n     same 4:3 frame treatment, honest caption. Retires the type plate. */\n  .family-section__photo {\n    border: 1px solid var(--border); border-radius: var(--r-panel);\n    overflow: hidden; background: var(--paper); margin: 0;\n  }\n  /* V81: the cutout utility box floats on the page ground (limewash),\n     matching the client's \"only product\" reference. */\n  .family-section__photo--cutout { background: var(--limewash); }\n  .family-section__photo img {\n    display: block; width: 100%; height: auto;\n    transition: transform var(--dur) var(--ease);\n  }\n  .family-section__photo:hover img { transform: scale(1.015); }\n  .family-section__photo figcaption {\n    padding: 0.625rem 1rem; font-size: 0.75rem; color: var(--fg-muted);\n    border-top: 1px solid var(--border); letter-spacing: 0.02em;\n  }\n  .family-section__poster {\n    margin-top: 2rem; max-width: 28rem; margin-left: auto; margin-right: auto;\n  }\n  @media (min-width: 768px) {\n    .family-section__poster { margin-left: 0; margin-right: 0; }\n  }\n  .family-section__poster-figure {\n    margin: 0; background: var(--paper-warm); border: 1px solid var(--border);\n    border-radius: var(--r-card); overflow: hidden;\n  }\n  .family-section__poster-figure picture {\n    display: block; aspect-ratio: 1 / 1; width: 100%;\n  }\n  .family-section__poster-figure img {\n    width: 100%; height: 100%; object-fit: contain; display: block;\n  }\n  .family-section__poster-figure figcaption {\n    padding: 0.625rem 1rem; font-size: 0.75rem; color: var(--fg-muted);\n    border-top: 1px solid var(--border); letter-spacing: 0.02em;\n  }\n\n  /* ===== 2. ECO-PAINTS FAMILY SECTION — documented family: intro copy,\n     the pair photo as the family's real product photography, and the\n     four contextual links (§31). ===== */\n  .eco-family { padding-block: clamp(3rem, 6vw, 5rem); }\n  .eco-family__grid {\n    display: grid; gap: 2.5rem; align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) {\n    .eco-family__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(2rem, 4vw, 4rem); }\n  }\n  .eco-family__plate {\n    background: none;\n    border: 0;\n    border-radius: 0;\n    padding: 0;\n  }\n  .eco-family__plate img {\n    display: block; width: 100%; height: auto;\n  }\n  .eco-family__head { display: flex; align-items: baseline; gap: 0.875rem; }\n  .eco-family__num {\n    font-family: var(--font-display); font-size: clamp(2rem, 3vw, 2.75rem);\n    font-weight: 700; color: var(--haldi-deep); line-height: 1;\n    font-variant-numeric: tabular-nums;\n  }\n  .eco-family__name {\n    font-family: var(--font-display); font-size: clamp(1.875rem, 3.5vw, 3rem);\n    font-weight: 700; letter-spacing: -0.02em; line-height: 1.05;\n  }\n  .eco-family__line {\n    font-family: var(--font-display); font-style: italic;\n    font-size: 1.125rem; color: var(--primary); margin-top: 0.75rem;\n  }\n  .eco-family__sub { margin-top: 1rem; max-width: 40rem; line-height: 1.65; }\n  .eco-family__links {\n    margin-top: 1.75rem; display: flex; flex-wrap: wrap; gap: 0.75rem;\n  }\n\n  /* ===== 7/8/9. UNDOCUMENTED FAMILY SECTIONS (§32–34) — editorial split:\n     copy left, quiet material plate right. Honest, never fabricated. ===== */\n  .family-section { padding-block: clamp(3rem, 6vw, 5rem); }\n  .family-section__grid {\n    display: grid; gap: 2.5rem; align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) {\n    .family-section__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2.5rem, 5vw, 4.5rem); }\n    .family-section--reverse .family-section__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }\n    .family-section--reverse .family-section__copy { order: 2; }\n  }\n  .family-section__num {\n    font-family: var(--font-display); font-size: clamp(2rem, 3vw, 2.75rem);\n    font-weight: 700; color: var(--haldi-deep); line-height: 1;\n    font-variant-numeric: tabular-nums;\n  }\n  .family-section__name {\n    font-family: var(--font-display); font-size: clamp(1.75rem, 3.5vw, 2.75rem);\n    font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; margin-top: 0.5rem;\n  }\n  .family-section__line {\n    font-family: var(--font-display); font-style: italic;\n    font-size: 1.125rem; color: var(--primary); margin-top: 0.625rem;\n  }\n  .family-section__desc { margin-top: 1rem; max-width: 40rem; line-height: 1.7; }\n  .family-section__themes {\n    list-style: none; margin-top: 1.25rem;\n    display: flex; flex-direction: column; gap: 0.5rem;\n    border-top: 1px solid var(--border); padding-top: 1.125rem;\n  }\n  .family-section__themes li {\n    font-size: 0.875rem; color: var(--fg-muted);\n    padding-left: 1.125rem; position: relative; line-height: 1.5;\n  }\n  .family-section__themes li::before {\n    content: \"\"; position: absolute; left: 0; top: 0.5em;\n    width: 0.4375rem; height: 1px; background: var(--primary);\n  }\n  .family-section__note {\n    margin-top: 1.5rem; font-size: 0.8125rem; color: var(--fg-muted);\n    line-height: 1.55; border-left: 2px solid var(--haldi);\n    padding-left: 1rem; max-width: 40rem;\n  }\n  .family-section__plate {\n    position: relative; aspect-ratio: 4 / 5; max-height: 28rem;\n    border: 1px solid var(--border); border-radius: var(--r-panel);\n    overflow: hidden; background: var(--paper);\n  }\n  .family-section__plate-texture {\n    position: absolute; inset: 0; opacity: 0.15;\n  }\n  .family-section__plate-texture img { width: 100%; height: 100%; object-fit: cover; }\n  .family-section__plate-word {\n    position: absolute; inset: 0; display: flex; align-items: center;\n    justify-content: center; text-align: center; padding: 2rem;\n    font-family: var(--font-display); font-weight: 700;\n    font-size: clamp(1.5rem, 2.5vw, 2.25rem); color: var(--primary);\n    line-height: 1.15;\n  }\n  .family-section__plate-tag {\n    position: absolute; left: 1rem; bottom: 0.875rem;\n    font-size: 0.5625rem; font-weight: 700; letter-spacing: 0.16em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .family-section__cta { margin-top: 1.75rem; }\n\n  /* ===== SPEC MATRIX (V5: header row + zebra striping + taller rows) ===== */\n  .spec-matrix-section { padding-block: clamp(3rem, 6vw, 5rem); }\n  .spec-matrix-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n  .spec-matrix {\n    border: 1px solid var(--border);\n    border-radius: var(--r-panel);\n    overflow: hidden;\n    background: var(--paper);\n  }\n  .spec-matrix__row {\n    grid-template-columns: minmax(0, 1fr); gap: 0.75rem;\n    padding: 1.75rem 1.25rem;\n    border-bottom: 1px solid var(--border);\n  }\n  @media (min-width: 768px) {\n    .spec-matrix__row {\n      grid-template-columns: 12rem 1fr 1fr; gap: 1.5rem; padding: 1.75rem 1.5rem;\n    }\n  }\n  .spec-matrix__row:nth-child(even) {\n    background: color-mix(in srgb, var(--haldi) 3%, transparent);\n  }\n  .spec-matrix__row:first-child {\n    border-bottom: 2px solid var(--forest);\n    background: color-mix(in srgb, var(--limewash) 80%, var(--paper));\n  }\n  .spec-matrix__row:last-child { border-bottom: 0; }\n  .spec-matrix__col-head {\n    font-size: 0.8125rem; font-weight: 700; letter-spacing: 0.14em;\n    text-transform: uppercase; color: var(--forest);\n  }\n  .spec-matrix__col-head--distemper { color: var(--indigo); }\n  .spec-matrix__col-head--emulsion { color: var(--leaf); }\n  .spec-matrix__label {\n    font-weight: 700 !important;\n    font-size: 0.875rem !important;\n    color: var(--fg) !important;\n    letter-spacing: 0.02em;\n  }\n  .spec-matrix__value {\n    font-weight: 600 !important;\n    color: var(--fg) !important;\n  }\n  .spec-matrix-mobile { display: none; }\n  @media (max-width: 639px) {\n    .spec-matrix { display: none; }\n    .spec-matrix-mobile { display: grid; gap: 1.5rem; }\n  }\n  .spec-matrix-mobile__block {\n    border: 1px solid var(--border);\n    border-top: 3px solid var(--forest);\n    border-radius: var(--r-panel);\n    background: var(--paper);\n    overflow: hidden;\n  }\n  .spec-matrix-mobile__block--emulsion { border-top-color: var(--leaf); }\n  .spec-matrix-mobile__name {\n    padding: 1rem 1.25rem;\n    font-size: 0.8125rem; font-weight: 700; letter-spacing: 0.14em;\n    text-transform: uppercase; color: var(--forest);\n    background: color-mix(in srgb, var(--limewash) 80%, var(--paper));\n    border-bottom: 1px solid var(--border);\n  }\n  .spec-matrix-mobile__block--emulsion .spec-matrix-mobile__name { color: var(--leaf); }\n  .spec-matrix-mobile__row {\n    display: flex; justify-content: space-between; align-items: baseline; gap: 1rem;\n    padding: 0.75rem 1.25rem;\n    border-bottom: 1px solid var(--border);\n  }\n  .spec-matrix-mobile__row:last-child { border-bottom: 0; }\n  .spec-matrix-mobile__row .k {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .spec-matrix-mobile__row .v { font-weight: 600; color: var(--fg); text-align: right; }\n\n  /* ===== BENEFITS — the shared typographic grid (app.css §18) ===== */\n  .benefits-strip { padding-block: clamp(3rem, 6vw, 5rem); }\n  .benefits-strip__head { max-width: 48rem; margin-bottom: 2rem; }\n\n  /* ===== APPLICATION MAP (§35) ===== */\n  .appmap-section { padding-block: clamp(3rem, 6vw, 5rem); }\n  .appmap-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n\n  /* ===== COLOUR COLLECTIONS CALLOUT (§20 / §48.5) ===== */\n  .colour-cta-section { padding-block: clamp(2.75rem, 5vw, 4rem); }\n\n  /* ===== GOCAST EDITORIAL FEATURE (§16 / §48.6) — copy numbering echo ===== */\n  .gocast-feature__copy .family-section__num { display: block; margin-bottom: 0.75rem; }\n  .gocast-feature__copy .family-section__name { margin-bottom: 0.5rem; }\n  .gocast-feature__copy .family-section__line { margin-bottom: 1.125rem; }\n  .gocast-feature__copy .family-section__themes { margin-top: 1.25rem; }\n  .gocast-feature__copy .family-section__cta { margin-top: 1.75rem; }\n" }} />
{"\n\n"}
{/* ============================================================
     1. HERO — THE GAURIKRIT PRODUCT ECOSYSTEM (§30)
     ============================================================ */}
{"\n"}
<section className="products-hero bg-limewash" aria-labelledby="products-hero-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {"\n      "}
      <a href="/">
        Home
      </a>
      <span>
        ›
      </span>
      {"\n      "}
      <span>
        Products
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="products-hero__grid">
      {"\n      "}
      <div className="products-hero__lockup" data-reveal="">
        {"\n        "}
        <span className="eyebrow">
          <span className="products-hero__eyebrow-dot" aria-hidden="true">
          </span>
          The Gaurikrit Product Ecosystem
        </span>
        {"\n        "}
        <hr className="products-hero__rule" />
        {"\n        "}
        <h1 className="products-hero__title" id="products-hero-title">
          One Natural Resource, Multiple Useful Applications
        </h1>
        {"\n        "}
        <p className="products-hero__sub">
          {"\n          Cow dung is the shared material beginning. Gaurikrit develops it in\n          four directions — Eco-Paints is the documented family; Cow-Dung Logs\n          is a development direction; Bio-Briquettes and Eco Utility Products\n          are Futureline product directions, not yet in production.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="products-hero__visual" data-reveal="">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-paint-bucket-640.avif 640w, /assets/images/ecosystem/gbp-paint-bucket-960.avif 960w, /assets/images/ecosystem/gbp-paint-bucket-1280.avif 1280w, /assets/images/ecosystem/gbp-paint-bucket-1536.avif 1536w" sizes="(min-width: 1200px) 52vw, (min-width: 900px) 48vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-paint-bucket-640.webp 640w, /assets/images/ecosystem/gbp-paint-bucket-960.webp 960w, /assets/images/ecosystem/gbp-paint-bucket-1280.webp 1280w, /assets/images/ecosystem/gbp-paint-bucket-1536.webp 1536w" sizes="(min-width: 1200px) 52vw, (min-width: 900px) 48vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img className="hero-group-photo" src="/assets/images/ecosystem/gbp-paint-bucket-1536.jpg" alt="Distemper and Emulsion paint packs — the actual Eco-Paints product from the client asset pack" width="1536" height="1024" loading="eager" fetchPriority="high" decoding="async" />
          {"\n        "}
        </picture>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     1b. CLIENT ECOSYSTEM BANNER — GBP Products Banner
     Client-supplied wide banner showing the product range. The banner
     uses present-tense marketing language; Bio-Briquettes and Eco Utility
     Products shown in it are Futureline products, not yet in production.
     ============================================================ */}
{"\n"}
<section className="section section--paper" aria-labelledby="ecosystem-banner-title" style={{"paddingBlock": "clamp(2rem, 4vw, 3rem)"} as React.CSSProperties}>
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="section-heading section-heading--left" data-reveal="" style={{"maxWidth": "48rem", "marginBottom": "1.5rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="section-heading__eyebrow">
        Product Directions
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="ecosystem-banner-title" style={{"fontSize": "clamp(1.5rem, 3vw, 2rem)"} as React.CSSProperties}>
        The Gaurikrit product range
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        All four Gaurikrit product directions in one view — from the\n        documented Eco-Paints family to the Futureline directions still\n        in development.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <figure className="journey-infographic" data-reveal="">
      {"\n      "}
      <picture>
        {"\n        "}
        <source type="image/avif" srcSet="/assets/images/ecosystem/products-banner-640.avif 640w, /assets/images/ecosystem/products-banner-960.avif 960w, /assets/images/ecosystem/products-banner-1280.avif 1280w, /assets/images/ecosystem/products-banner-1536.avif 1536w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        {"\n        "}
        <source type="image/webp" srcSet="/assets/images/ecosystem/products-banner-640.webp 640w, /assets/images/ecosystem/products-banner-960.webp 960w, /assets/images/ecosystem/products-banner-1280.webp 1280w, /assets/images/ecosystem/products-banner-1536.webp 1536w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        {"\n        "}
        <img src="/assets/images/ecosystem/products-banner-1280.jpg" alt="Official Gaurikrit product range banner — Eco-Paints, Cow-Dung Logs, Bio-Briquettes (Futureline) and Eco Utility Products (Futureline). The Futureline products are not yet in production." width="1536" height="1024" loading="lazy" decoding="async" />
        {"\n      "}
      </picture>
      {"\n      "}
      <figcaption>
        The official Gaurikrit product range — Bio-Briquettes and Eco Utility Products are Futureline products, not yet in production.
      </figcaption>
      {"\n    "}
    </figure>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     2. ECO-PAINTS — the documented family (§31)
     Deepest section: real product photography + contextual links.
     ============================================================ */}
{"\n"}
<section className="section section--paper eco-family" id="eco-paints" aria-labelledby="eco-family-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="eco-family__grid" data-reveal="" style={{"display": "block"} as React.CSSProperties}>
      {"\n      "}
      <div className="eco-family__copy">
        {"\n        "}
        <div className="eco-family__head">
          {"\n          "}
          <span className="eco-family__num" aria-hidden="true">
            01
          </span>
          {"\n          "}
          <h2 className="eco-family__name" id="eco-family-title">
            Eco-Paints
          </h2>
          {"\n        "}
        </div>
        {"\n        "}
        <p className="eco-family__line">
          Healthy walls inspired by nature.
        </p>
        {"\n        "}
        <p className="eco-family__sub">
          {"\n          Cow dung-based wall coatings in Distemper and Emulsion formats — the\n          most developed family in the Gaurikrit ecosystem, documented with\n          full product specifications.\n        "}
        </p>
        {"\n        "}
        <div className="eco-family__links">
          {"\n          "}
          <a className="btn btn--primary" href="/products/prakritik-distemper/">
            View Distemper
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/products/prakritik-emulsion/">
            View Emulsion
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/paint-calculator/">
            Painting Calculator
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/why-prakritik/">
            Why Prakritik?
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      {/* V42: eco-family plate image removed — the hero above now carries the Eco-Paints
           group photo (gbp-paint-bucket), and the Distemper/Emulsion chapters below carry
           the individual product photographs. Removes the cross-section image repetition. */}
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     3. DISTEMPER PRODUCT CHAPTER — catalogue plate
     (complete pack photo + interior-finish strip; structure in app.css §14)
     ============================================================ */}
{"\n"}
<section className="product-chapter product-chapter--distemper" aria-labelledby="distemper-chapter-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="product-chapter__inner" data-reveal="">
      {"\n      "}
      <figure className="product-chapter__visual">
        {"\n        "}
        <div className="product-chapter__stage">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/client/prakritik-distemper-single-cut.webp" />
            {"\n            "}
            <img className="chapter-product chapter-product--distemper" src="/assets/images/client/prakritik-distemper-single-cut.png" alt="Distemper Paint paint pack" width="1269" height="1240" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </div>
        {"\n        "}
        {/* V42: removed editorial interior-finish-study strip (invented wall image, not
             client-supplied wall photography). The product photograph above is the sole
             visual, per the premium-catalogue art direction. */}
        {"\n      "}
      </figure>
      {"\n      "}
      <div className="product-chapter__copy">
        {"\n        "}
        <span className="product-chapter__eyebrow">
          Eco-Paints — Distemper
        </span>
        {"\n        "}
        <h2 className="product-chapter__name" id="distemper-chapter-title">
          {"\n          Distemper Paint\n        "}
        </h2>
        {"\n        "}
        <p className="product-chapter__desc">
          {"\n          Eco-Friendly Cow Dung Paint. A paint listed for\n          interior and exterior walls. Supplied in 1, 5, 10 & 20 kg packs.\n        "}
        </p>
        {"\n        "}
        <dl className="product-chapter__specs">
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Finish
            </dt>
            <dd>
              Matt
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Drying time
            </dt>
            <dd>
              4 hrs
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Coverage
            </dt>
            <dd>
              200 sq.ft.**
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              V.O.C.
            </dt>
            <dd>
              Negligible
            </dd>
          </div>
          {"\n        "}
        </dl>
        {"\n        "}
        <div className="product-chapter__cta">
          {"\n          "}
          <a className="btn btn--secondary" href="/products/prakritik-distemper/">
            View Distemper
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/contact/?interest=prakritik-distemper">
            Enquire About Distemper
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     4. EMULSION PRODUCT CHAPTER (reversed) — catalogue plate
     ============================================================ */}
{"\n"}
<section className="product-chapter product-chapter--emulsion" aria-labelledby="emulsion-chapter-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="product-chapter__inner" data-reveal="">
      {"\n      "}
      <figure className="product-chapter__visual">
        {"\n        "}
        <div className="product-chapter__stage">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/client/prakritik-emulsion-single-cut.webp" />
            {"\n            "}
            <img className="chapter-product chapter-product--emulsion" src="/assets/images/client/prakritik-emulsion-single-cut.png" alt="Emulsion Paint paint pack" width="1122" height="1402" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </div>
        {"\n        "}
        {/* V42: removed editorial exterior-finish-study strip (invented wall image, not
             client-supplied wall photography). The product photograph above is the sole
             visual, per the premium-catalogue art direction. */}
        {"\n      "}
      </figure>
      {"\n      "}
      <div className="product-chapter__copy">
        {"\n        "}
        <span className="product-chapter__eyebrow">
          Eco-Paints — Emulsion
        </span>
        {"\n        "}
        <h2 className="product-chapter__name" id="emulsion-chapter-title">
          {"\n          Emulsion Paint\n        "}
        </h2>
        {"\n        "}
        <p className="product-chapter__desc">
          {"\n          Eco-Friendly Cow Dung Paint. A paint listed for\n          interior and exterior walls. Supplied in 1, 4, 10 & 20 litre packs.\n        "}
        </p>
        {"\n        "}
        <dl className="product-chapter__specs">
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Finish
            </dt>
            <dd>
              Matt
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Drying time
            </dt>
            <dd>
              4 hrs
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              Coverage
            </dt>
            <dd>
              300 sq.ft.**
            </dd>
          </div>
          {"\n          "}
          <div className="duo-panel__row">
            <dt>
              V.O.C.
            </dt>
            <dd>
              Negligible
            </dd>
          </div>
          {"\n        "}
        </dl>
        {"\n        "}
        <div className="product-chapter__cta">
          {"\n          "}
          <a className="btn btn--secondary" href="/products/prakritik-emulsion/">
            View Emulsion
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/contact/?interest=prakritik-emulsion">
            Enquire About Emulsion
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     5. SPEC MATRIX — factual comparison of the two documented formats
     ============================================================ */}
{"\n"}
<section className="section section--paper spec-matrix-section" aria-labelledby="compare-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="spec-matrix-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Eco-Paints — side by side
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="compare-title">
        Compare the two formats
      </h2>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="spec-matrix" data-reveal="">
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__col-head">
          Specification
        </span>
        {"\n        "}
        <span className="spec-matrix__col-head spec-matrix__col-head--distemper">
          Distemper
        </span>
        {"\n        "}
        <span className="spec-matrix__col-head spec-matrix__col-head--emulsion">
          Emulsion
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Pack sizes
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          1, 5, 10 & 20 kg
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          1, 4, 10 & 20 litre
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Colour
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          White
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          White
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Finish
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Matt
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Matt
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Drying time
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          4 hrs
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          4 hrs
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Coverage
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          200 sq.ft.**
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          300 sq.ft.**
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          V.O.C.
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Negligible
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Negligible
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix__row">
        {"\n        "}
        <span className="spec-matrix__label">
          Usage
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Interior & Exterior
        </span>
        {"\n        "}
        <span className="spec-matrix__value">
          Interior & Exterior
        </span>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="spec-matrix-mobile" data-reveal="">
      {"\n      "}
      <div className="spec-matrix-mobile__block">
        {"\n        "}
        <div className="spec-matrix-mobile__name">
          Distemper Paint
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Pack sizes
          </span>
          <span className="v">
            1, 5, 10 & 20 kg
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Colour
          </span>
          <span className="v">
            White
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Finish
          </span>
          <span className="v">
            Matt
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Drying time
          </span>
          <span className="v">
            4 hrs
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Coverage
          </span>
          <span className="v">
            200 sq.ft.**
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            V.O.C.
          </span>
          <span className="v">
            Negligible
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Usage
          </span>
          <span className="v">
            Interior & Exterior
          </span>
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="spec-matrix-mobile__block spec-matrix-mobile__block--emulsion">
        {"\n        "}
        <div className="spec-matrix-mobile__name">
          Emulsion Paint
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Pack sizes
          </span>
          <span className="v">
            1, 4, 10 & 20 litre
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Colour
          </span>
          <span className="v">
            White
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Finish
          </span>
          <span className="v">
            Matt
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Drying time
          </span>
          <span className="v">
            4 hrs
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Coverage
          </span>
          <span className="v">
            300 sq.ft.**
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            V.O.C.
          </span>
          <span className="v">
            Negligible
          </span>
        </div>
        {"\n        "}
        <div className="spec-matrix-mobile__row">
          <span className="k">
            Usage
          </span>
          <span className="v">
            Interior & Exterior
          </span>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n\n    "}
    <p className="coverage-disclaimer" style={{"marginTop": "2rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="coverage-disclaimer__label">
        Coverage note
      </span>
      {"\n      "}
      <span className="coverage-disclaimer__text">
        Actual coverage may vary from mentioned coverage due to factors such as method, condition of application surface, roughness and porosity.
      </span>
      {"\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     06. COLOUR COLLECTIONS — unmissable shade banner after the
     format comparison (V18 §20; V88 promotion). TWO separate
     collections — never "36 unique colours". V88: brush-stroke
     chips (the /colours/ swatch device) each DEEP-LINK to their
     shade on the wall preview (#shade=GK-xxx), so the collection
     is impossible to miss and one tap lands on a painted wall.
     ============================================================ */}
{"\n"}
<section className="section section--haldi-wash colour-cta-section" aria-labelledby="colour-cta-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="colour-cta" data-reveal="">
      {"\n      "}
      <div className="colour-cta__intro">
        {"\n        "}
        <span className="colour-cta__eyebrow">
          Colour Collections
        </span>
        {"\n        "}
        <h3 className="colour-cta__title" id="colour-cta-title">
          Two Shade Collections, Inspired by Nature
        </h3>
        {"\n        "}
        <p className="colour-cta__body">
          {"\n          "}
          <strong>
            12 Signature shades
          </strong>
          {" and a "}
          <strong>
            {"Premium\n          collection in five groups"}
          </strong>
          {" — names and codes exactly as\n          printed on the Gaurikrit shade card, previewed live on the wall.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="colour-cta__panel">
        {"\n        "}
        <div className="colour-cta__swatch-strip" role="group" aria-label="Preview a Signature shade on the wall">
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#F5EDE0"} as React.CSSProperties} href="/colours/#shade=GK-101" aria-label="Preview Ivory White (GK-101) on the wall" title="Ivory White · GK-101">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#E0CDA5"} as React.CSSProperties} href="/colours/#shade=GK-103" aria-label="Preview Sand Beige (GK-103) on the wall" title="Sand Beige · GK-103">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#F8AE03"} as React.CSSProperties} href="/colours/#shade=GK-104" aria-label="Preview Mango Yellow (GK-104) on the wall" title="Mango Yellow · GK-104">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#D58F18"} as React.CSSProperties} href="/colours/#shade=GK-105" aria-label="Preview Turmeric Glow (GK-105) on the wall" title="Turmeric Glow · GK-105">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#1E4825"} as React.CSSProperties} href="/colours/#shade=GK-107" aria-label="Preview Forest Green (GK-107) on the wall" title="Forest Green · GK-107">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#8BC3E7"} as React.CSSProperties} href="/colours/#shade=GK-109" aria-label="Preview Sky Blue (GK-109) on the wall" title="Sky Blue · GK-109">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#D14B1D"} as React.CSSProperties} href="/colours/#shade=GK-111" aria-label="Preview Terracotta Sunset (GK-111) on the wall" title="Terracotta Sunset · GK-111">
          </a>
          {"\n                    "}
          <a className="colour-cta__swatch" style={{"--shade": "#A3301E"} as React.CSSProperties} href="/colours/#shade=GK-112" aria-label="Preview Brick Red (GK-112) on the wall" title="Brick Red · GK-112">
          </a>
          {"\n                  "}
        </div>
        {"\n        "}
        <a className="btn btn--primary colour-cta__btn" href="/colours/">
          Explore Colours
        </a>
        {"\n        "}
        <span className="colour-cta__hint">
          Tap a shade — see it painted on the wall instantly.
        </span>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     07. COW-DUNG LOGS — development direction (V18 §16–17, V22 rename)
     V22: renamed from "GoCast Logs" to the client's current wording
     (the name printed on the supplied product artwork). The official
     client artwork (2026-10-29 batch) replaces the reference photo.
     NO burn time, density, price, size or wood-equivalent claims.
     Legacy anchor #gocast-logs preserved as an invisible alias.
     ============================================================ */}
{"\n"}
<span id="gocast-logs" aria-hidden="true">
</span>
{"\n"}
<section className="section section--paper family-section" id="cow-dung-logs" aria-labelledby="cowdunglogs-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="gocast-feature" data-reveal="">
      {"\n      "}
      <figure className="gocast-feature__figure">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-cow-dung-logs-640.avif 640w, /assets/images/ecosystem/gbp-cow-dung-logs-960.avif 960w, /assets/images/ecosystem/gbp-cow-dung-logs-1024.avif 1024w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-cow-dung-logs-640.webp 640w, /assets/images/ecosystem/gbp-cow-dung-logs-960.webp 960w, /assets/images/ecosystem/gbp-cow-dung-logs-1024.webp 1024w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/gbp-cow-dung-logs-1024.jpg" alt="Gaurikrit Cow-Dung Logs — premium biomass fuel. Development direction." width="1024" height="1024" loading="lazy" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Cow-Dung Logs — premium biomass fuel. Development direction.
        </figcaption>
        {"\n      "}
      </figure>
      {"\n      "}
      <div className="gocast-feature__copy">
        {"\n        "}
        <span className="family-section__num" aria-hidden="true">
          02
        </span>
        {"\n        "}
        <h2 className="family-section__name" id="cowdunglogs-title">
          Cow-Dung Logs
        </h2>
        {"\n        "}
        <p className="family-section__line">
          A cow-dung log direction.
        </p>
        {"\n        "}
        <p>
          {"\n          A dense log format shaped from cow dung — a development direction\n          exploring material uses where wood has traditionally been used.\n        "}
        </p>
        {"\n        "}
        <ul className="family-section__themes">
          {"\n          "}
          <li>
            Natural material format
          </li>
          {"\n          "}
          <li>
            Traditional-use direction
          </li>
          {"\n          "}
          <li>
            Resource-conscious direction
          </li>
          {"\n        "}
        </ul>
        {"\n        "}
        <p className="muted">
          {"\n          Cow-Dung Logs is a development direction — the artwork shows the\n          client's supplied product visual, not a documented specification.\n          Dimensions, composition and availability will be published when the\n          client supplies verified information.\n        "}
        </p>
        {"\n        "}
        <div className="family-section__cta">
          {"\n          "}
          <a className="btn btn--outline" href="/contact/?interest=gocast-logs">
            Enquire About Cow-Dung Logs
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    {/* V58: secondary poster removed — only the GBP Cow-Dung Logs image above is used */}
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     08. BIO-BRIQUETTES — development direction (§33, V22 rename)
     V22: renamed from "Bio-Coal Logs" to the client's current wording
     (the name printed on the supplied product artwork). No calorific
     values, emissions percentages, "smokeless" or "carbon neutral" claims.
     Legacy anchor #bio-coal-logs preserved as an invisible alias.
     ============================================================ */}
{"\n"}
<span id="bio-coal-logs" aria-hidden="true">
</span>
{"\n"}
<section className="section section--limewash family-section family-section--reverse" id="bio-briquettes" aria-labelledby="biobriquettes-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="family-section__grid" data-reveal="">
      {"\n      "}
      <div className="family-section__copy">
        {"\n        "}
        <span className="family-section__num" aria-hidden="true">
          03
        </span>
        {"\n        "}
        <h2 className="family-section__name" id="biobriquettes-title">
          Bio-Briquettes
        </h2>
        {"\n        "}
        <p className="family-section__line">
          A bio-based fuel material direction.
        </p>
        {"\n        "}
        <p className="family-section__status">
          <span className="status-badge status-badge--futureline" title="Futureline · Not yet in production">
            Futureline · Not yet in production
          </span>
        </p>
        {"\n        "}
        <p className="family-section__desc">
          {"\n          Biomass-based fuel briquettes — a Futureline product direction exploring how\n          natural material streams could serve fuel applications. Not yet in production.\n        "}
        </p>
        {"\n        "}
        <ul className="family-section__themes">
          {"\n          "}
          <li>
            Bio-based fuel material
          </li>
          {"\n          "}
          <li>
            Biomass applications
          </li>
          {"\n          "}
          <li>
            Fuel-material direction
          </li>
          {"\n          "}
          <li>
            Circular material use
          </li>
          {"\n        "}
        </ul>
        {"\n        "}
        <p className="family-section__note">
          {"\n          Bio-Briquettes is a Futureline product — not yet in production. Composition, calorific value\n          and test data will be published when the client supplies verified\n          information.\n        "}
        </p>
        {"\n        "}
        <div className="family-section__cta">
          {"\n          "}
          <a className="btn btn--outline" href="/contact/?interest=bio-coal-logs">
            Enquire About Bio-Briquettes
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="family-section__photo" aria-label="Bio-Briquettes — official product artwork">
        {"\n        "}
        <picture>
          {"\n          "}
          {/* V81: client — "why one image is full and another one is zoomed in?
               it has to be same for both. Either Zoomed in or full image":
               Bio-Briquettes now shows the FULL official artwork, matching
               the Cow-Dung Logs presentation above. */}
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/bio-briquettes-full-640.avif 640w, /assets/images/ecosystem/bio-briquettes-full-960.avif 960w, /assets/images/ecosystem/bio-briquettes-full-1024.avif 1024w" sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/bio-briquettes-full-640.webp 640w, /assets/images/ecosystem/bio-briquettes-full-960.webp 960w, /assets/images/ecosystem/bio-briquettes-full-1024.webp 1024w" sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/bio-briquettes-full-1024.jpg" alt="Gaurikrit Bio-Briquettes — official client product artwork. Futureline product, not yet in production." width="1024" height="1024" loading="lazy" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Bio-Briquettes — official product artwork. Futureline, not yet in production; the artwork is the client's supplied visual, not a documented specification.
        </figcaption>
        {"\n      "}
      </figure>
      {"\n    "}
    </div>
    {"\n    "}
    {/* V42: removed Bio-Briquettes promotional poster (gbp-bio-briquettes).
         V81: client asked for presentation parity with Cow-Dung Logs — the
         full official artwork above is the sole visual, and Futureline
         status stays stated in the copy and caption. */}
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     9. UTILITY PRODUCTS — development direction (§34)
     No individual products listed; no AI-generated 4-panel image.
     ============================================================ */}
{"\n"}
<section className="section section--paper family-section" id="utility-products" aria-labelledby="utility-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="family-section__grid" data-reveal="">
      {"\n      "}
      <div className="family-section__copy">
        {"\n        "}
        <span className="family-section__num" aria-hidden="true">
          04
        </span>
        {"\n        "}
        <h2 className="family-section__name" id="utility-title">
          Eco Utility Products
        </h2>
        {"\n        "}
        <p className="family-section__line">
          A natural-material utility direction.
        </p>
        {"\n        "}
        <p className="family-section__status">
          <span className="status-badge status-badge--futureline" title="Futureline · Not yet in production">
            Futureline · Not yet in production
          </span>
        </p>
        {"\n        "}
        <p className="family-section__desc">
          {"\n          Practical daily-use products from naturally derived materials — a\n          Futureline product direction for homes, gardens and everyday routines. Not yet in production.\n        "}
        </p>
        {"\n        "}
        <ul className="family-section__themes">
          {"\n          "}
          <li>
            Natural-material utility direction
          </li>
          {"\n          "}
          <li>
            Moulded material forms
          </li>
          {"\n          "}
          <li>
            Home / garden / lifestyle direction
          </li>
          {"\n          "}
          <li>
            Circular-economy direction
          </li>
          {"\n        "}
        </ul>
        {"\n        "}
        <p className="family-section__note">
          {"\n          Eco Utility Products is a Futureline product — not yet in production. A confirmed product\n          list will be published when the client supplies verified information.\n        "}
        </p>
        {"\n        "}
        <div className="family-section__cta">
          {"\n          "}
          <a className="btn btn--outline" href="/contact/?interest=utility-products">
            Enquire About Eco Utility Products
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="family-section__photo" aria-label="Eco Utility Products — official product artwork">
        {"\n        "}
        <picture>
          {"\n          "}
          {/* V88: client — "use this image ... Gaurikrit_Eco_Utility_Products_1920x1080 (1)".
               The official four-product artwork (client original:
               source-assets/client-originals/2026-10-29-update/
               Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Eco_Utility_Products_1920x1080.webp,
               deployed as the carousel-eco-utility-products derivative stem)
               replaces the V81 kraft-box cutout. The full 16:9 artwork renders
               at its natural ratio in the paper plate — no crop, no zoom. */}
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.avif 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.avif 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.avif 1280w" sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.webp 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.webp 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.webp 1280w" sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/carousel-eco-utility-products-1280.jpg" alt="Gaurikrit Eco Utility Products — official client product artwork. Futureline product direction, not yet in production." width="1280" height="720" loading="lazy" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Eco Utility Products — official product artwork. Futureline, not yet in production.
        </figcaption>
        {"\n      "}
      </figure>
      {"\n    "}
    </div>
    {"\n    "}
    {/* V42: removed Eco Utility promotional poster (showcase-utility).
         V88: the sole visual is now the official four-product artwork above
         (carousel-eco-utility-products stem), per the client's instruction.
         Futureline status is stated in the copy and caption. */}
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     10. APPLICATION MAP — where the ecosystem works (§35)
     ============================================================ */}
{"\n"}
<section className="section section--haldi-wash appmap-section" aria-labelledby="appmap-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="appmap-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Application map
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="appmap-title">
        Where the Ecosystem Works
      </h2>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="app-matrix" data-reveal-stagger="">
      {"\n              "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Buildings & Construction
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n                          "}
          <li className="app-group__item app-group__item--live">
            {"\n                                  "}
            <a href="/products/#eco-paints">
              Eco-Paints
            </a>
            {"\n                                "}
            <span className="app-group__item-tag">
              Family
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Protective Coatings
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Decorative Finishes
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                      "}
        </ul>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Energy & Fuel
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <a href="/products/#bio-briquettes">
              Bio-Briquettes
            </a>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Biomass Fuel Solutions
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                      "}
        </ul>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Traditional & Ritual Applications
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <a href="/products/#cow-dung-logs">
              Cow-Dung Logs
            </a>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Eco Cremation Solutions
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                      "}
        </ul>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Everyday Sustainable Living
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <a href="/products/#utility-products">
              Eco Utility Products
            </a>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Home & Garden Products
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                          "}
          <li className="app-group__item app-group__item--direction">
            {"\n                                  "}
            <span>
              Eco Lifestyle Solutions
            </span>
            {"\n                                "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n              "}
          </li>
          {"\n                      "}
        </ul>
        {"\n        "}
      </div>
      {"\n          "}
    </div>
    {"\n    "}
    <p className="app-matrix-note" data-reveal="">
      {"\n      Entries marked "}
      <strong>
        Direction
      </strong>
      {" are application areas under exploration —\n      not products currently for sale.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     11. NEED HELP CHOOSING — CTA (V18 §41: FAQ retired to the detail
     pages' context; products stays the ecosystem catalogue)
     ============================================================ */}
{"\n"}
<section className="section section--forest" aria-labelledby="choose-cta-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="why-cta" data-reveal="">
      {"\n      "}
      <span className="why-cta__eyebrow">
        Still deciding?
      </span>
      {"\n      "}
      <h2 className="why-cta__title" id="choose-cta-title">
        Need help choosing? Talk to Gaurikrit
      </h2>
      {"\n      "}
      <p className="why-cta__sub">
        {"\n        We can walk through your project — interior or exterior, fresh walls or\n        repainting — and help you pick the right format.\n      "}
      </p>
      {"\n      "}
      <div className="why-cta__actions">
        {"\n        "}
        <a className="btn btn--primary" href="/contact/">
          Talk to Us
        </a>
        {"\n        "}
        <a className="btn btn--secondary" href="/paint-calculator/">
          Painting Calculator
        </a>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n    "}
    </>
  );
}
