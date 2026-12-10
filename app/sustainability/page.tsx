/**
 * /sustainability/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.sustainability} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== PAGE HERO — story-hero (shared §42.11) + material plate ===== */\n  .sustain-hero__grid {\n    display: grid; gap: clamp(2rem, 4vw, 4rem); align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) { .sustain-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }\n  .sustain-hero__plate {\n    position: relative; aspect-ratio: 4 / 3;\n    border: 1px solid var(--border); border-radius: var(--r-panel);\n    overflow: hidden; background: var(--paper);\n  }\n  .sustain-hero__plate img {\n    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;\n  }\n  .sustain-hero__plate::after {\n    content: \"\"; position: absolute; left: 0; top: 0; width: 2.5rem; height: 0.25rem;\n    background: var(--haldi);\n  }\n  .sustain-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n  /* V18 §47B: white-ground client imagery in a deliberate plate. */\n  .resource-step__figure--plate { background: #fff; display: flex; align-items: center; justify-content: center; padding: clamp(0.5rem, 1vw, 0.75rem); }\n  .resource-step__figure--plate img { position: static; inset: auto; width: auto; max-width: 100%; max-height: 100%; height: auto; object-fit: contain; }\n  .journey-infographic {\n    margin: 0; border: 1px solid var(--border); border-radius: var(--r-panel);\n    overflow: hidden; background: var(--paper-warm);\n  }\n  .journey-infographic picture { display: block; }\n  .journey-infographic img { width: 100%; height: auto; display: block; }\n  .journey-infographic figcaption {\n    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);\n    border-top: 1px solid var(--border); letter-spacing: 0.02em; font-style: italic;\n  }\n  /* ===== V81 client corrections (WhatsApp review, batch 1) ===== */\n  @media (min-width: 1024px) {\n    .section-heading__title--one-line { white-space: nowrap; width: max-content; max-width: none; }\n  }\n  #replacing .section-heading__desc,\n  #measurement .section-heading__desc,\n  #campus-concept .section-heading__desc { text-align: left; hyphens: none; }\n  /* V83: client — \"don't zoom this image\" (bio-briquettes-clean): contain shows the full briquette photo, no zoom. */\n  .resource-step__figure--contain img { object-fit: contain; }\n  /* V85: client — \"justify the content here\": resource-step card descs explicitly justified. */\n  #resource-utilisation .resource-step__desc { text-align: justify; hyphens: auto; }\n" }} />
{"\n\n"}
{/* ============================================================
     HERO — One Resource. A Wider Material Cycle.
     ============================================================ */}
{"\n"}
<section className="story-hero bg-limewash" aria-labelledby="sustain-title">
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
        Sustainability
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="sustain-hero__grid" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="eyebrow">
          Sustainability & Circular Economy
        </span>
        {"\n        "}
        <h1 className="story-hero__title" id="sustain-title">
          One Resource — A Wider Material Cycle
        </h1>
        {"\n        "}
        <p className="story-hero__lead">
          {"\n          Gaurikrit's sustainability approach is a material system, not a\n          marketing dashboard: one natural resource, developed into useful\n          products, within a circular material direction.\n        "}
        </p>
        {"\n        "}
        <div style={{"marginTop": "2rem", "display": "flex", "flexWrap": "wrap", "gap": "0.75rem"} as React.CSSProperties}>
          {"\n          "}
          <a className="btn btn--primary" href="#impact-areas">
            Impact Areas
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/about/">
            Our Story
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="sustain-hero__plate">
        {"\n        "}
        <picture>
          <source type="image/avif" srcSet="/assets/images/ecosystem/cow-dung-pile1-640.avif 640w, /assets/images/ecosystem/cow-dung-pile1-960.avif 960w, /assets/images/ecosystem/cow-dung-pile1-1254.avif 1254w" sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" />
          <source type="image/webp" srcSet="/assets/images/ecosystem/cow-dung-pile1-640.webp 640w, /assets/images/ecosystem/cow-dung-pile1-960.webp 960w, /assets/images/ecosystem/cow-dung-pile1-1254.webp 1254w" sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" />
          <img loading="eager" fetchPriority="high" src="/assets/images/ecosystem/cow-dung-pile1-1254.jpg" alt="Cow dung piled before a natural waste processing unit — the raw material at the start of the circular cycle" width="1254" height="1254" decoding="async" />
        </picture>
        {"\n      "}
      </figure>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S1. CIRCULAR ECONOMY — the seven-stage loop (§38)
     ============================================================ */}
{"\n"}
<section className="section section--paper" id="circular-economy" aria-labelledby="circ-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="sustain-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Section 01 — Circular Economy
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="circ-title">
        Nothing Goes to Waste
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Gaurikrit's circular model describes how the resource enters, is\n        developed, becomes useful products — and how the material cycle\n        continues. A conceptual process description, not an audited\n        life-cycle assessment.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="circular" data-circular="" data-reveal="">
      {"\n      "}
      <ol className="circular__track">
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            01
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Collection
          </h3>
          {"\n            "}
          <p className="stage__desc">
            Natural and agricultural material streams are gathered.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            02
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Processing
          </h3>
          {"\n            "}
          <p className="stage__desc">
            The raw material is prepared and stabilised.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            03
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Material Enhancement
          </h3>
          {"\n            "}
          <p className="stage__desc">
            It is developed into useful working materials.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            04
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Manufacturing
          </h3>
          {"\n            "}
          <p className="stage__desc">
            Materials are formed into product families.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            05
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Products
          </h3>
          {"\n            "}
          <p className="stage__desc">
            Walls, energy and everyday-use applications.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            06
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Environmental Impact
          </h3>
          {"\n            "}
          <p className="stage__desc">
            Each use replaces a less sustainable alternative.
          </p>
          {"\n          "}
        </li>
        {"\n          "}
        <li className="stage">
          {"\n            "}
          <span className="stage__num">
            07
          </span>
          {"\n            "}
          <h3 className="stage__name">
            Resource Regeneration
          </h3>
          {"\n            "}
          <p className="stage__desc">
            The cycle renews — nothing goes to waste.
          </p>
          {"\n          "}
        </li>
        {"\n      "}
      </ol>
      {"\n      "}
      <svg className="circular__loop-path" viewBox="0 0 1000 28" preserveAspectRatio="none" aria-hidden="true">
        {"\n        "}
        <path d="M8,2 L8,20 C8,26 16,26 26,26 L974,26 C984,26 992,26 992,20 L992,10" />
        {"\n      "}
      </svg>
      {"\n      "}
      <span className="circular__loop-label" aria-hidden="true">
        Resource regeneration
      </span>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S1b. LIFECYCLE INFOGRAPHIC — From Cow Dung to a Greener Future
     ============================================================ */}
{"\n"}
<section className="section section--paper" aria-labelledby="journey-infographic-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="section-heading section-heading--left" data-reveal="" style={{"maxWidth": "48rem", "marginBottom": "2rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="section-heading__eyebrow">
        Material Journey
      </span>
      {"\n      "}
      <h2 className="section-heading__title section-heading__title--one-line" id="journey-infographic-title">
        From Cow Dung to a Greener Future
      </h2>
      {"\n    "}
    </div>
    {"\n    "}
    <figure className="journey-infographic" data-reveal="">
      {"\n      "}
      <picture>
        <source type="image/avif" srcSet="/assets/images/ecosystem/journey-greener-640.avif 640w, /assets/images/ecosystem/journey-greener-960.avif 960w, /assets/images/ecosystem/journey-greener-1280.avif 1280w, /assets/images/ecosystem/journey-greener-1672.avif 1672w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        <source type="image/webp" srcSet="/assets/images/ecosystem/journey-greener-640.webp 640w, /assets/images/ecosystem/journey-greener-960.webp 960w, /assets/images/ecosystem/journey-greener-1280.webp 1280w, /assets/images/ecosystem/journey-greener-1672.webp 1672w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        <img src="/assets/images/ecosystem/journey-greener-1280.jpg" alt="Infographic: From Cow Dung to a Greener Future — the material journey from raw cow dung to eco-friendly products. Illustrative direction, not a verified production process." width="1672" height="941" loading="lazy" decoding="async" />
      </picture>
      {"\n      "}
      <figcaption>
        Illustrative material journey — not a verified production process or measured environmental outcome.
      </figcaption>
      {"\n    "}
    </figure>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S2. RESOURCE UTILISATION
     ============================================================ */}
{"\n"}
<section className="section section--haldi-wash" id="resource-utilisation" aria-labelledby="util-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="sustain-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Section 02 — Resource Utilisation
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="util-title">
        One resource, used many ways
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        The same natural material base is developed into wall coatings, fuel\n        directions and utility directions — value multiplied by application,\n        not extraction.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    {/* V81: client — four product-line cards, product photography only. */}
    {"\n    "}
    <div className="resource-steps" data-reveal-stagger="">
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure resource-step__figure--plate">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/prakritik-distemper-640.avif 640w, /assets/images/ecosystem/prakritik-distemper-960.avif 960w, /assets/images/ecosystem/prakritik-distemper-1280.avif 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/prakritik-distemper-640.webp 640w, /assets/images/ecosystem/prakritik-distemper-960.webp 960w, /assets/images/ecosystem/prakritik-distemper-1280.webp 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/prakritik-distemper-960.jpg" alt="Prakritik Distemper paint pack — the Eco-Paints product" width="960" height="720" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Outcome — Wall Coatings
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Eco-Paints
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            The documented family — real wall coatings in Distemper and Emulsion formats.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure resource-step__figure--plate">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/gocast-material-640.avif 640w, /assets/images/ecosystem/gocast-material-960.avif 960w, /assets/images/ecosystem/gocast-material-1280.avif 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/gocast-material-640.webp 640w, /assets/images/ecosystem/gocast-material-960.webp 960w, /assets/images/ecosystem/gocast-material-1280.webp 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/gocast-material-960.jpg" alt="Cow-Dung Logs — the fuel and log application direction" width="960" height="640" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Direction — Fuel & Log Application
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Cow-Dung Logs
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            Log material for fuel and traditional applications, in development.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/bio-briquettes-clean-640.avif 640w, /assets/images/ecosystem/bio-briquettes-clean-960.avif 960w, /assets/images/ecosystem/bio-briquettes-clean-1024.avif 1024w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/bio-briquettes-clean-640.webp 640w, /assets/images/ecosystem/bio-briquettes-clean-960.webp 960w, /assets/images/ecosystem/bio-briquettes-clean-1024.webp 1024w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/bio-briquettes-clean-960.jpg" alt="Bio-Briquettes — biomass fuel briquettes. Futureline product, not yet in production." width="635" height="389" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Futureline — Fuel Briquettes
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Bio-Briquettes
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            Biomass fuel briquettes — a Futureline product, not yet in production.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        {/* V88: client — use the official Eco Utility Products artwork
             (carousel-eco-utility-products stem); contained in the 4/3
             plate, no zoom/crop (same treatment as Bio-Briquettes, V83). */}
        {"\n        "}
        <figure className="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.avif 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.avif 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.avif 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.webp 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.webp 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.webp 1280w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/carousel-eco-utility-products-960.jpg" alt="Gaurikrit Eco Utility Products — official product artwork. Futureline product, not yet in production." width="1280" height="720" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Futureline — Everyday Utility
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Eco Utility Products
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            Practical daily-use products from naturally derived materials — not yet in production.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S3. IMPACT AREAS — qualitative, NO counters (§38 S3 / §24)
     ============================================================ */}
{"\n"}
<section className="section section--paper" id="impact-areas" aria-labelledby="imp-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="sustain-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Section 03 — Impact Areas
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="imp-title">
        Impact areas to evaluate
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Five areas, described qualitatively — no numbers until verified data\n        exists.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="impact-list" data-reveal-stagger="">
      {"\n        "}
      <div className="impact-row">
        {"\n          "}
        <span className="impact-row__label">
          Trees
        </span>
        {"\n          "}
        <span className="impact-row__area">
          Resource conservation
        </span>
        {"\n          "}
        <p className="impact-row__desc">
          Reducing dependence on conventional resource-intensive alternatives.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="impact-row">
        {"\n          "}
        <span className="impact-row__label">
          Waste
        </span>
        {"\n          "}
        <span className="impact-row__area">
          Material reuse
        </span>
        {"\n          "}
        <p className="impact-row__desc">
          Creating useful applications for natural and agricultural material streams.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="impact-row">
        {"\n          "}
        <span className="impact-row__label">
          Energy
        </span>
        {"\n          "}
        <span className="impact-row__area">
          Alternative fuel
        </span>
        {"\n          "}
        <p className="impact-row__desc">
          Exploring renewable biomass-based fuel applications.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="impact-row">
        {"\n          "}
        <span className="impact-row__label">
          Carbon
        </span>
        {"\n          "}
        <span className="impact-row__area">
          Reduction direction
        </span>
        {"\n          "}
        <p className="impact-row__desc">
          Directional reduction of reliance on fossil-based materials.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="impact-row">
        {"\n          "}
        <span className="impact-row__label">
          Rural
        </span>
        {"\n          "}
        <span className="impact-row__area">
          Value creation
        </span>
        {"\n          "}
        <p className="impact-row__desc">
          Creating additional value around agricultural ecosystems.
        </p>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <p className="impact-note" data-reveal="">
      {"\n      Verified figures will be published as project data becomes available —\n      see the measurement framework below.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S4. APPLICATION DIRECTIONS
     ============================================================ */}
{"\n"}
<section className="section section--limewash" id="replacing" aria-labelledby="rep-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="sustain-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Section 04 — Applications
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="rep-title">
        Application directions
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Each ecosystem direction explores a practical alternative to\n        conventional, resource-intensive materials.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="app-matrix" data-reveal-stagger="">
      {"\n        "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Buildings & Construction
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n            "}
          <li className="app-group__item app-group__item--live">
            {"\n              "}
            <a href="/products/#eco-paints">
              Eco-Paints
            </a>
            {"\n              "}
            <span className="app-group__item-tag">
              Family
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Protective Coatings
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Decorative Finishes
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n          "}
        </ul>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Energy & Fuel
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <a href="/products/#bio-coal-logs">
              Bio-Briquettes
            </a>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Biomass Fuel Solutions
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n          "}
        </ul>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Traditional & Ritual Applications
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <a href="/products/#gocast-logs">
              Cow-Dung Logs
            </a>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Eco Cremation Solutions
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n          "}
        </ul>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="app-group">
        {"\n          "}
        <h3 className="app-group__title">
          Everyday Sustainable Living
        </h3>
        {"\n          "}
        <ul className="app-group__list">
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <a href="/products/#utility-products">
              Eco Utility Products
            </a>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Home & Garden Products
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n            "}
          <li className="app-group__item app-group__item--direction">
            {"\n              "}
            <span>
              Eco Lifestyle Solutions
            </span>
            {"\n              "}
            <span className="app-group__item-tag">
              Direction
            </span>
            {"\n            "}
          </li>
          {"\n          "}
        </ul>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S5. RURAL VALUE CREATION
     ============================================================ */}
{"\n"}
<section className="section section--haldi-wash" id="rural-value" aria-labelledby="rural-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <article className="story-chapter" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="story-chapter__num" aria-hidden="true">
          05
        </span>
        {"\n        "}
        <span className="story-chapter__kicker">
          Rural Value Creation
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div>
        {"\n        "}
        <h2 className="story-chapter__title" id="rural-title">
          Value created where the resource already is
        </h2>
        {"\n        "}
        <div className="story-chapter__body">
          {"\n          "}
          <p>
            {"\n            Cow dung is gathered in rural and agricultural ecosystems. Developing\n            it into products could create additional value around those\n            ecosystems —\n            for households, gaushalas and agricultural communities.\n          "}
          </p>
          {"\n          "}
          <p className="muted">
            {"\n            Gaurikrit works with Gaushalas and institutions exploring\n            cow-dung-based bio-products — see "}
            <a href="/contact/">
              Partners
            </a>
            {".\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        {/* V20 §49: the generated rural-landscape illustration is retired —
             no fake rural/project photography; the section is typographic. */}
        {"\n      "}
      </div>
      {"\n    "}
    </article>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     S6. MEASUREMENT FRAMEWORK — numbers only when verified (§38)
     ============================================================ */}
{"\n"}
<section className="section section--paper" id="measurement" aria-labelledby="meas-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="sustain-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Section 06 — Measurement Framework
      </span>
      {"\n      "}
      <h2 className="section-heading__title section-heading__title--one-line" id="meas-title">
        How progress can be measured
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Quantified impact is published only when verified project data exists.\n        Nothing on this page is a projected, estimated or aspirational number.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="measure-list" data-reveal-stagger="">
      {"\n        "}
      <div className="measure-item">
        {"\n          "}
        <span className="measure-item__name">
          Trees / Resource conservation
        </span>
        {"\n          "}
        <p className="measure-item__desc">
          Trees saved through Cow-Dung Logs and material directions — measured when verified project data is available.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="measure-item">
        {"\n          "}
        <span className="measure-item__name">
          Waste / Material reuse
        </span>
        {"\n          "}
        <p className="measure-item__desc">
          Natural and agricultural material streams carried into products.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="measure-item">
        {"\n          "}
        <span className="measure-item__name">
          Energy / Fossil fuel replaced
        </span>
        {"\n          "}
        <p className="measure-item__desc">
          Biomass fuel applications replacing conventional fuel use.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="measure-item">
        {"\n          "}
        <span className="measure-item__name">
          Carbon / Reduction
        </span>
        {"\n          "}
        <p className="measure-item__desc">
          Emissions reduction from verified lifecycle analysis.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="measure-item">
        {"\n          "}
        <span className="measure-item__name">
          Rural livelihoods
        </span>
        {"\n          "}
        <p className="measure-item__desc">
          Additional value created around agricultural ecosystems.
        </p>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <div style={{"marginTop": "2.5rem", "display": "flex", "flexWrap": "wrap", "gap": "0.75rem"} as React.CSSProperties} data-reveal="">
      {"\n      "}
      <a className="btn btn--primary" href="/sustainability/">
        Research & Innovation
      </a>
      {"\n      "}
      <a className="btn btn--outline" href="/contact/">
        Discuss a Collaboration
      </a>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     CLIENT CAMPUS CONCEPT — illustrative visual
     ============================================================ */}
{"\n"}
<section className="section section--paper" id="campus-concept" aria-labelledby="campus-concept-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="section-heading section-heading--left" data-reveal="" style={{"maxWidth": "48rem", "marginBottom": "2rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="section-heading__eyebrow">
        Future Vision
      </span>
      {"\n      "}
      <h2 className="section-heading__title section-heading__title--one-line" id="campus-concept-title">
        A Direction for a Circular Campus
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        An illustrative concept of how a future Gaurikrit campus could integrate\n        cattle care, resource recovery and sustainable production.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <figure className="journey-infographic" data-reveal="">
      {"\n      "}
      <picture>
        <source type="image/avif" srcSet="/assets/images/ecosystem/campus-sunrise-640.avif 640w, /assets/images/ecosystem/campus-sunrise-960.avif 960w, /assets/images/ecosystem/campus-sunrise-1280.avif 1280w, /assets/images/ecosystem/campus-sunrise-1672.avif 1672w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        <source type="image/webp" srcSet="/assets/images/ecosystem/campus-sunrise-640.webp 640w, /assets/images/ecosystem/campus-sunrise-960.webp 960w, /assets/images/ecosystem/campus-sunrise-1280.webp 1280w, /assets/images/ecosystem/campus-sunrise-1672.webp 1672w" sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)" />
        <img src="/assets/images/ecosystem/campus-sunrise-1280.jpg" alt="A future Gaurikrit bioproducts campus at sunrise — showing bio-digesters, cattle shelters and green spaces." width="1672" height="941" loading="lazy" decoding="async" />
      </picture>
      {"\n      "}
      <figcaption>
        A direction for a circular campus — integrating cattle care, resource recovery and sustainable production.
      </figcaption>
      {"\n    "}
    </figure>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n    "}
    </>
  );
}
