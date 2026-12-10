/**
 * /products/prakritik-emulsion/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.emulsion} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */\n  .editorial-image {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n\n  /* ===== HERO — REVERSED (product left, copy right — warm env) ===== */\n  .product-detail { padding-bottom: clamp(3rem, 6vw, 5rem); }\n  .product-detail__hero {\n    display: grid; gap: 2rem; padding-top: calc(var(--header-h) + 2rem);\n    padding-bottom: 2rem; align-items: center;\n  }\n  @media (min-width: 1024px) {\n    .product-detail__hero {\n      grid-template-columns: 11fr 9fr; gap: clamp(2.5rem, 5vw, 4rem);\n    }\n    /* Reversed: product is the first child, on the left. */\n    .product-detail--warm .product-detail__hero > :first-child { order: 1; }\n    .product-detail--warm .product-detail__hero > :last-child  { order: 2; }\n  }\n  /* V12: media is ONE designed catalogue panel (same language as the home\n     product chapters, app.css §14) — soft neutral wall plate tinted with\n     the format wash, complete pack anchored toward the base, slim\n     wall-finish strip. Hairline border only: no 3px accent stripe,\n     no shadow. */\n  .product-detail__media {\n    display: flex; flex-direction: column;\n    /* V81: limewash page ground — cutout bucket floats without a backdrop\n       box (client: bucket only, background same as home page). */\n    background: var(--limewash);\n    border: 1px solid var(--border);\n    border-radius: var(--r-panel); overflow: hidden;\n  }\n  /* V19 §38: the catalogue master carries its own sweep — a large\n     cover-fit panel replaces the fixed-height cutout stage. */\n  /* V20 §37: landscape catalogue presentation — the new 3200x2400\n     master IS the composition (product at native-scale with negative\n     space), so contain-fit shows the whole designed plate. Product is\n     never cropped: lid, body and base always visible. */\n  .product-detail__panel { position: relative; aspect-ratio: 4 / 3; }\n  .product-detail__panel img {\n    position: absolute; inset: 0; width: 100%; height: 100%;\n    object-fit: contain;\n  }\n  .product-detail__strip {\n    height: clamp(6rem, 13vw, 9rem);\n    border-top: 1px solid var(--border);\n    overflow: hidden;\n    background: var(--limewash);\n  }\n  .product-detail__strip .media-strip {\n    display: block; width: 100%; height: 100%;\n    object-fit: cover;\n  }\n  .product-detail__info { display: flex; flex-direction: column; gap: 0.75rem; }\n  .product-detail__name { margin-top: 0.5rem; }\n  .product-detail__descriptor { color: var(--leaf); }\n\n  /* ===== SPEC SHEET ===== */\n  .emulsion-specs-section { padding-block: clamp(3rem, 6vw, 5rem); }\n  .spec-sheet__head { margin-bottom: 1.5rem; }\n  .spec-sheet__list { grid-template-columns: 1fr; }\n\n  /* ===== COVERAGE DISCLAIMER ===== */\n  .coverage-disclaimer { margin-top: 2rem; border-left-color: var(--leaf); }\n\n  /* ===== ASHTA LAABH — the shared typographic grid (app.css §18) ===== */\n  .emulsion-ashta-section { padding-block: clamp(3rem, 6vw, 5rem); }\n  .emulsion-ashta-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n" }} />
{"\n\n"}
{/* ===== HERO — REVERSED (warm env) ===== */}
{"\n"}
<section className="product-detail product-detail--warm" aria-labelledby="emulsion-title">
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
      <a href="/products/">
        Products
      </a>
      <span>
        ›
      </span>
      {"\n      "}
      <span>
        Prakritik Emulsion
      </span>
      {"\n    "}
    </nav>
    {"\n\n    "}
    <div className="product-detail__hero" data-reveal="">
      {"\n      "}
      <figure className="product-detail__media">
        {"\n        "}
        <div className="product-detail__panel">
          {"\n          "}
          <picture>
            {"\n            "}
            {/* V81: transparent bucket cutout on the limewash ground
                 (presentation parity with the Distemper detail hero). */}
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/client/prakritik-emulsion-single-cut.webp" />
            {"\n            "}
            <img className="media-product" src="/assets/images/client/prakritik-emulsion-single-cut.png" alt="Prakritik Emulsion paint pack — a clean single Emulsion bucket from the Prakritik Paint range" width="1122" height="1402" loading="eager" fetchPriority="high" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="product-detail__strip" aria-hidden="true">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/webp" srcSet="/assets/editorial/exterior-finish-study.webp" />
            {"\n            "}
            <img className="media-strip" src="/assets/editorial/exterior-finish-study.jpg" alt="" width="1344" height="768" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </div>
        {"\n      "}
      </figure>
      {"\n\n      "}
      <div className="product-detail__info">
        {"\n        "}
        <span className="emulsion-hero__eyebrow">
          Format 02 — Emulsion
        </span>
        {"\n        "}
        <h1 className="product-detail__name" id="emulsion-title">
          Prakritik Emulsion Paint
        </h1>
        {"\n        "}
        <p className="product-detail__descriptor">
          Eco-Friendly Cow Dung Paint
        </p>
        {"\n        "}
        <p className="emulsion-hero__body">
          {"\n          The emulsion format of the Prakritik Paint family — supplied in\n          1, 4, 10 & 20 litre packs, with a listed coverage of\n          300 sq.ft..\n        "}
        </p>
        {"\n        "}
        <div className="emulsion-hero__cta-row">
          {"\n          "}
          <a className="btn btn--primary btn--lg" href="/contact/?interest=prakritik-emulsion">
            Enquire About Emulsion
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/products/">
            View All Products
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
{/* ===== SPEC SHEET (numbered 01-07 ruled rows) ===== */}
{"\n"}
<section className="section section--paper emulsion-specs-section" aria-labelledby="specs-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="spec-sheet__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="spec-sheet__eyebrow">
        Specifications
      </span>
      {"\n      "}
      <h2 className="spec-sheet__title" id="specs-title">
        Product specifications
      </h2>
      {"\n      "}
      {/* V9: print affordance — window.print() + the app.css §36 print
           stylesheet turns this page into a printable spec sheet. */}
      {"\n      "}
      <button type="button" className="spec-sheet__print" data-print-spec="">
        {"\n        "}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9V2h12v7" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <rect x="6" y="14" width="12" height="8" rx="1" />
        </svg>
        {"\n        "}
        <span>
          Print spec sheet
        </span>
        {"\n      "}
      </button>
      {"\n    "}
    </div>
    {"\n\n    "}
    <dl className="spec-sheet__list" data-reveal="">
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          01
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Packaging
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              1, 4, 10 & 20 litre                              "}
            <small>
              1 litre / 4 litre / 10 litre / 20 litre packs
            </small>
            {"\n                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          02
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Colour
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              White                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          03
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Finish
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              Matt                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          04
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Drying time
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              4 hrs                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          05
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Coverage
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              300 sq.ft.**                              "}
            <small>
              ** Actual coverage may vary from mentioned coverage due to factors such as method, condition of application surface, roughness and porosity.
            </small>
            {"\n                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          06
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            V.O.C.
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              Negligible                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="spec-sheet__item">
        {"\n          "}
        <span className="spec-sheet__num">
          07
        </span>
        {"\n          "}
        <div>
          {"\n            "}
          <dt className="spec-sheet__label">
            Usage
          </dt>
          {"\n            "}
          <dd className="spec-sheet__value">
            {"\n              Interior & Exterior                          "}
          </dd>
          {"\n          "}
        </div>
        {"\n        "}
      </div>
      {"\n          "}
    </dl>
    {"\n\n    "}
    <p className="coverage-disclaimer" data-reveal="">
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
    {"\n\n    "}
    {/* V15: calculator partial-prefill deep link (?paint=emulsion) —
         opens the tool with step 3 already chosen. */}
    {"\n    "}
    <p className="spec-plan" data-reveal="">
      {"\n      "}
      <span className="spec-plan__label">
        Plan your quantity
      </span>
      {"\n      "}
      <a className="spec-plan__link" href="/paint-calculator/?paint=emulsion">
        {"\n        Open the paint calculator, pre-set for Prakritik Emulsion\n        "}
        <span className="spec-plan__arrow" aria-hidden="true">
          →
        </span>
        {"\n      "}
      </a>
      {"\n    "}
    </p>
    {"\n    "}
    {/* V20 §39: contextual colour route — supplied shade references,
         never implying every shade exists in this format. */}
    {"\n    "}
    <p className="spec-plan" data-reveal="" style={{"marginTop": "0.5rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="spec-plan__label">
        Explore colours
      </span>
      {"\n      "}
      <a className="spec-plan__link" href="/colours/">
        {"\n        Explore the shade collections\n        "}
        <span className="spec-plan__arrow" aria-hidden="true">
          →
        </span>
        {"\n      "}
      </a>
      {"\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ===== ASHTA LAABH — the shared typographic eight-benefit grid ===== */}
{"\n"}
<section className="section section--haldi-wash emulsion-ashta-section" aria-labelledby="emulsion-ashta-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="emulsion-ashta-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        {"Ashta Laabh — अष्ट लाभ"}
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="emulsion-ashta-title">
        Eight benefits of Prakritik Paint
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Benefits as listed in the Prakritik Paint brochure.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n\n    "}
    <ol className="benefits-grid" data-reveal-stagger="">
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          01
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Antibacterial
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"जीवाणुरोधी"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          02
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Antifungal
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"कवकरोधी"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          03
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Eco-Friendly
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"पर्यावरण-मित्र"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          04
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Natural Thermal Insulator
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"प्राकृतिक ऊष्मीय इन्सुलेटर"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          05
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Cost-Effective
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"किफ़ायती"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          06
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Free from Heavy Metals
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"भारी धातुओं से मुक्त"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          07
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Non-Toxic
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"गैर-विषाक्त"}
        </span>
        {"\n        "}
      </li>
      {"\n              "}
      <li className="benefits-grid__item">
        {"\n          "}
        <span className="benefits-grid__num" aria-hidden="true">
          08
        </span>
        {"\n          "}
        <span className="benefits-grid__name">
          Odourless
        </span>
        {"\n          "}
        <span className="benefits-grid__deva">
          {"गंधरहित"}
        </span>
        {"\n        "}
      </li>
      {"\n          "}
    </ol>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ===== CROSS-LINK ===== */}
{"\n"}
<section className="section section--paper" aria-labelledby="cross-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="emulsion-cta" data-reveal="">
      {"\n      "}
      <div className="emulsion-cta__inner">
        {"\n        "}
        <div>
          {"\n          "}
          <span className="emulsion-hero__eyebrow">
            Looking at the other format?
          </span>
          {"\n          "}
          <h2 className="emulsion-cta__title" id="cross-title">
            Prakritik Distemper
          </h2>
          {"\n          "}
          <p className="emulsion-cta__body">
            {"\n            Cow dung-based Distemper Paint. Coverage 200 sq.ft.**.\n            Supplied in 1, 5, 10 & 20 kg packs.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="emulsion-cta__actions">
          {"\n          "}
          <a className="btn btn--secondary" href="/products/prakritik-distemper/">
            View Distemper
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
{"\n\n    "}
    </>
  );
}
