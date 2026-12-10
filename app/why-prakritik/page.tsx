/**
 * /why-prakritik/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.whyPrakritik} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */\n  .editorial-image {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n  .editorial-image--contain { object-fit: contain; }\n\n  /* ===== HERO (V10: single quiet finished-wall study — where the\n     material lands; the zebu crop layering is retired) ===== */\n  .why-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 1.5rem; }\n  .why-hero__container { display: grid; gap: 2rem; align-items: center; }\n  @media (min-width: 1024px) {\n    .why-hero__container { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }\n  }\n  .why-hero__lockup { max-width: 42rem; }\n  .why-hero__art {\n    position: relative; aspect-ratio: 1344/768;\n    background: var(--paper); border-radius: var(--r-panel);\n    overflow: hidden;\n    border: 1px solid var(--border);\n  }\n  .why-hero__art .why-hero__img {\n    position: absolute; inset: 0; width: 100%; height: 100%;\n    object-fit: cover; display: block;\n  }\n  /* ===== 07 COLOURS OF INDIA (V16 move from home — wall-plane colour\n     preview; structure in app.css §19; page-local: share row only) ===== */\n  .colours-share {\n    min-height: 2rem;\n    margin: 3.5rem 0 0;\n    display: flex;\n    align-items: center;\n  }\n  .colours-share .copy-btn { margin-left: 0; }\n\n  /* Legacy single-picture .editorial-image positioner (kept for\n     why-material-sample / why-tradition-art / etc.) */\n  .why-material-sample .editorial-image,\n  .why-tradition-art .editorial-image { display: block; }\n  .why-hero__title { line-height: 1.1; letter-spacing: -0.02em; } /* V48: font-size standardized in app.css */\n\n  /* ===== NUMBERED CHAPTERS ===== */\n  .why-chapter {\n    display: grid; gap: 2rem; padding-block: clamp(3.5rem, 6vw, 5rem);\n  }\n  @media (min-width: 1024px) {\n    .why-chapter { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 3rem; align-items: start; }\n  }\n  /* V12: Section 02 TRADITION — the courtyard elevation is the chapter's\n     dominant visual: copy ~45 / image ~55 on desktop (image large enough\n     to matter); copy first, image second at every breakpoint. */\n  @media (min-width: 1024px) {\n    .why-chapter--wide-art { grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); gap: 3rem; align-items: center; }\n  }\n  .why-chapter__num {\n    font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4rem);\n    font-weight: 700; color: var(--haldi-deep); line-height: 1;\n  }\n  .why-chapter__eyebrow {\n    display: block; margin-top: 0.875rem; font-size: 0.75rem;\n    font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;\n    color: var(--primary);\n  }\n  .why-chapter__title {\n    margin-top: 1rem; font-family: var(--font-display); /* V26 hallmark 71: nearer what it heads */\n    font-size: clamp(1.75rem, 4vw, 2.75rem); line-height: 1.1;\n    letter-spacing: -0.02em; text-wrap: balance;\n  }\n  .why-chapter__body {\n    margin-top: 0.75rem; color: var(--fg-muted);\n    font-size: 1.0625rem; line-height: 1.75; max-width: 60ch;\n  }\n  .why-chapter__body p + p { margin-top: 1.25rem; }\n  .why-chapter__pull {\n    margin-top: 1.5rem; font-family: var(--font-display);\n    font-style: italic; font-size: clamp(1.25rem, 2.5vw, 1.625rem);\n    line-height: 1.4; color: var(--primary);\n    padding-left: 1.5rem; border-left: 3px solid var(--haldi);\n  }\n\n  /* === Chapter 01 — MATERIAL: raw-material-study (plaster surface) === */\n  .why-material-sample {\n    position: relative; aspect-ratio: 1344/768;\n    background: var(--paper); border-radius: var(--r-panel);\n    overflow: hidden;\n  }\n  .why-material-sample .editorial-image {\n    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;\n  }\n  /* Legacy patch element kept hidden — replaced by the editorial photo. */\n  .why-material-sample__patch,\n  .why-material-sample__tag { display: none; }\n\n  /* === Chapter 02 — TRADITION: large courtyard === */\n  .why-tradition-art {\n    width: 100%; aspect-ratio: 1942/809;\n    background: var(--limewash); border-radius: var(--r-panel);\n    overflow: hidden;\n  }\n  .why-tradition-art .editorial-image {\n    width: 100%; height: 100%; object-fit: cover; display: block;\n  }\n\n  /* === Chapter 03 — MATERIAL TO WALL: 3 step cards (structure in\n     app.css §17 .material-step — same cards as the homepage journey) === */\n  .why-flow-section { padding-block: clamp(3.5rem, 6vw, 5rem); }\n  .why-flow-section .material-steps { margin-top: 2rem; }\n\n  /* === Chapter 04 — ASHTA: the shared typographic benefits grid\n     (structure in app.css §18 — identical to every other page). === */\n  .why-ashta-section { padding-block: clamp(3.5rem, 6vw, 5rem); }\n  .why-ashta-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n\n  /* === Chapter 05 — FORMATS: two real product visuals on quiet\n     format-wash grounds (hairline border, no gradient, no accent\n     stripe; soft grounded product shadow only). === */\n  .why-formats-section { padding-block: clamp(3.5rem, 6vw, 5rem); }\n  .why-formats {\n    display: grid; gap: 2rem; margin-top: 2rem;\n  }\n  @media (min-width: 768px) { .why-formats { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }\n  .why-format-card {\n    position: relative;\n    background: color-mix(in srgb, var(--paper-cool) 25%, var(--paper));\n    border: 1px solid var(--border);\n    border-radius: var(--r-panel); overflow: hidden;\n    display: flex; align-items: center; justify-content: center; padding: 1.5rem;\n    min-height: 22rem;\n  }\n  .why-format-card--emulsion {\n    background: color-mix(in srgb, var(--paper-leaf) 25%, var(--paper));\n  }\n  .why-format-card .format-product {\n    display: block;\n    max-height: 26rem; max-width: 100%;\n    width: auto; height: auto;\n    object-fit: contain;\n    filter: drop-shadow(0 10px 16px rgba(34, 36, 27, 0.12));\n  }\n  .why-format-card__caption {\n    position: absolute; bottom: 1rem; left: 1rem;\n    background: rgba(250, 248, 241, 0.9); padding: 0.5rem 0.875rem;\n    border-radius: var(--r-pill); font-size: 0.8125rem; font-weight: 600;\n  }\n  .why-format-card--distemper .why-format-card__caption { color: var(--indigo); }\n  .why-format-card--emulsion  .why-format-card__caption { color: var(--leaf); }\n\n  /* === Chapter 06 — CONTEXT: typographic band (V20 §68: the generated\n     rural-landscape engraving is retired; ruled facts carry the region.) === */\n  .why-context-section { padding-block: clamp(3.5rem, 6vw, 5rem); }\n  .why-context-facts {\n    margin: 0; align-self: center; width: 100%;\n    display: grid; gap: 0;\n    border-top: 1px solid var(--border);\n  }\n  .why-context-facts > div {\n    display: grid; gap: 0.25rem; padding: 0.875rem 0;\n    border-bottom: 1px solid var(--border);\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 640px) {\n    .why-context-facts > div { grid-template-columns: 10rem 1fr; gap: 1rem; align-items: baseline; }\n  }\n  .why-context-facts dt {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .why-context-facts dd { margin: 0; font-family: var(--font-display); font-size: 1.0625rem; }\n" }} />
{"\n\n"}
{/* ===== HERO — single quiet finished-wall study ===== */}
{"\n"}
<section className="why-hero bg-limewash" aria-labelledby="why-title">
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
        Why Prakritik
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="why-hero__container" data-reveal="">
      {"\n      "}
      <div className="why-hero__lockup">
        {"\n        "}
        <span className="why-hero__eyebrow">
          <span className="why-hero__eyebrow-dot" aria-hidden="true">
          </span>
          An old Indian material idea
        </span>
        {"\n        "}
        <hr className="why-hero__rule" />
        {"\n        "}
        <h1 className="why-hero__title" id="why-title">
          An old material idea, reconsidered for modern walls
        </h1>
        {"\n        "}
        <p className="why-hero__sub">
          {"\n          Traditional Indian homes have long used cow-dung-based coatings on\n          walls and floors. Prakritik Paint brings that material idea into a\n          contemporary paint format.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="why-hero__art">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/real-wall-pearl-640.avif 640w, /assets/images/ecosystem/real-wall-pearl-960.avif 960w, /assets/images/ecosystem/real-wall-pearl-1280.avif 1280w, /assets/images/ecosystem/real-wall-pearl-1600.avif 1600w" sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/real-wall-pearl-640.webp 640w, /assets/images/ecosystem/real-wall-pearl-960.webp 960w, /assets/images/ecosystem/real-wall-pearl-1280.webp 1280w, /assets/images/ecosystem/real-wall-pearl-1600.webp 1600w" sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img className="why-hero__img" src="/assets/images/ecosystem/real-wall-pearl-1280.jpg" alt={"A freshly painted wall in pearl cream — Prakritik Paint's natural matte finish"} width="1280" height="800" loading="eager" fetchPriority="high" decoding="async" />
          {"\n        "}
        </picture>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n\n    "}
    {/* V15: chapter index — a quiet book-style contents list linking the
         six chapter headings below. Stays inside the limewash hero band
         (no new section background family). */}
    {"\n    "}
    <nav className="chapter-index" aria-label="Page contents" data-reveal="">
      {"\n      "}
      <p className="chapter-index__eyebrow">
        Contents
      </p>
      {"\n      "}
      <ol className="chapter-index__list">
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-01-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              01
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              A natural material for modern walls.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-02-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              02
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              Limewashed walls, courtyard elevations.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-03-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              03
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              From a natural material to a finished wall.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-04-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              04
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              Eight benefits of Prakritik Paint.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-05-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              05
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              Distemper and Emulsion.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="#chapter-06-title">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              06
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              From Bulandshahr, Uttar Pradesh.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="chapter-index__item">
          {"\n          "}
          <a className="chapter-index__link" href="/colours/">
            {"\n            "}
            <span className="chapter-index__num" aria-hidden="true">
              07
            </span>
            {"\n            "}
            <span className="chapter-index__name">
              Explore the shade collections.
            </span>
            {"\n            "}
            <span className="chapter-index__arrow" aria-hidden="true">
              →
            </span>
            {"\n          "}
          </a>
          {"\n        "}
        </li>
        {"\n      "}
      </ol>
      {"\n    "}
    </nav>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ===== 01 MATERIAL ===== */}
{"\n"}
<section className="section section--paper" aria-labelledby="chapter-01-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="why-chapter" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="why-chapter__num">
          01
        </span>
        {"\n        "}
        <span className="why-chapter__eyebrow">
          The material
        </span>
        {"\n        "}
        <h2 className="why-chapter__title" id="chapter-01-title">
          A natural material for modern walls
        </h2>
        {"\n        "}
        <div className="why-chapter__body">
          {"\n          "}
          <p>
            {"\n            Cow dung has a long history of use on walls and floors in India.\n          "}
          </p>
          {"\n          "}
          <p>
            {"\n            Gaurikrit offers cow dung-based Prakritik Paint in Distemper and Emulsion formats.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <p className="why-chapter__pull">
          {"\n          Not a novelty. A useful material, reconsidered.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="why-material-sample">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/real-wall-forest-640.avif 640w, /assets/images/ecosystem/real-wall-forest-960.avif 960w, /assets/images/ecosystem/real-wall-forest-1280.avif 1280w, /assets/images/ecosystem/real-wall-forest-1600.avif 1600w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/real-wall-forest-640.webp 640w, /assets/images/ecosystem/real-wall-forest-960.webp 960w, /assets/images/ecosystem/real-wall-forest-1280.webp 1280w, /assets/images/ecosystem/real-wall-forest-1600.webp 1600w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img className="editorial-image" src="/assets/images/ecosystem/real-wall-forest-1280.jpg" alt={"A freshly painted wall in forest green — Prakritik Paint's natural matte finish"} width="1280" height="800" loading="lazy" decoding="async" />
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
{/* ===== 02 TRADITION — courtyard elevation: copy ~45 / image ~55 ===== */}
{"\n"}
<section className="section section--haldi-wash" aria-labelledby="chapter-02-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="why-chapter why-chapter--wide-art" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="why-chapter__num">
          02
        </span>
        {"\n        "}
        <span className="why-chapter__eyebrow">
          The tradition
        </span>
        {"\n        "}
        <h2 className="why-chapter__title" id="chapter-02-title">
          Limewashed walls, courtyard elevations
        </h2>
        {"\n        "}
        <div className="why-chapter__body">
          {"\n          "}
          <p>
            {"\n            Indian vernacular architecture is full of limewashed walls, plinths,\n            verandahs, and rectangular openings — plaster, lime and earth.\n          "}
          </p>
          {"\n          "}
          <p>
            {"\n            The courtyard study shows a wall surface in an everyday Indian setting.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="why-tradition-art" aria-hidden="true">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/webp" srcSet="/assets/editorial/courtyard-study.webp" />
          {"\n          "}
          <img className="editorial-image" src="/assets/editorial/courtyard-study.jpg" alt="Indian limewashed courtyard elevation" width="1942" height="809" loading="lazy" decoding="async" />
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
{/* ===== 03 MATERIAL TO WALL — 3-panel composition ===== */}
{"\n"}
<section className="section section--paper why-flow-section" aria-labelledby="chapter-03-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div data-reveal="">
      {"\n      "}
      <span className="why-chapter__num">
        03
      </span>
      {"\n      "}
      <span className="why-chapter__eyebrow">
        Material to wall
      </span>
      {"\n      "}
      <h2 className="why-chapter__title" id="chapter-03-title">
        From a natural material to a finished wall
      </h2>
      {"\n      "}
      <p className="why-chapter__body">
        {"\n        Natural material, Prakritik Paint, finished walls.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="material-steps" data-reveal="">
      {"\n      "}
      <article className="material-step">
        {"\n        "}
        <figure className="material-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/rawmat-tree-640.avif 640w, /assets/images/ecosystem/rawmat-tree-960.avif 960w" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/rawmat-tree-640.webp 640w, /assets/images/ecosystem/rawmat-tree-960.webp 960w" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img className="editorial-image" src="/assets/images/ecosystem/rawmat-tree-960.jpg" alt="Cow dung — the shared starting material for every Gaurikrit direction" width="960" height="960" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="material-step__caption">
          {"\n          "}
          <span className="material-step__num">
            01
          </span>
          {"\n          "}
          <h3 className="material-step__title">
            Natural material
          </h3>
          {"\n          "}
          <p className="material-step__desc">
            Cow dung is the material inspiration.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="material-step material-step--product">
        {"\n        "}
        <figure className="material-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-bucket-pair-v70-640.avif 640w, /assets/images/ecosystem/gbp-bucket-pair-v70-960.avif 960w, /assets/images/ecosystem/gbp-bucket-pair-v70-1280.avif 1280w, /assets/images/ecosystem/gbp-bucket-pair-v70-1536.avif 1536w" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-bucket-pair-v70-640.webp 640w, /assets/images/ecosystem/gbp-bucket-pair-v70-960.webp 960w, /assets/images/ecosystem/gbp-bucket-pair-v70-1280.webp 1280w, /assets/images/ecosystem/gbp-bucket-pair-v70-1536.webp 1536w" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img className="material-step__product" src="/assets/images/ecosystem/gbp-bucket-pair-v70-960.jpg" alt="Prakritik Distemper and Emulsion paint buckets — the two-bucket product pair" width="1536" height="770" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="material-step__caption">
          {"\n          "}
          <span className="material-step__num">
            02
          </span>
          {"\n          "}
          <h3 className="material-step__title">
            Prakritik Paint
          </h3>
          {"\n          "}
          <p className="material-step__desc">
            Available as Distemper and Emulsion.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="material-step">
        {"\n        "}
        <figure className="material-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/real-wall-neem-640.avif 640w, /assets/images/ecosystem/real-wall-neem-960.avif 960w, /assets/images/ecosystem/real-wall-neem-1280.avif 1280w, /assets/images/ecosystem/real-wall-neem-1600.avif 1600w" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/real-wall-neem-640.webp 640w, /assets/images/ecosystem/real-wall-neem-960.webp 960w, /assets/images/ecosystem/real-wall-neem-1280.webp 1280w, /assets/images/ecosystem/real-wall-neem-1600.webp 1600w" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img className="editorial-image" src="/assets/images/ecosystem/real-wall-neem-1280.jpg" alt={"A freshly painted wall in neem green — Prakritik Paint's natural matte finish"} width="1280" height="800" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="material-step__caption">
          {"\n          "}
          <span className="material-step__num">
            03
          </span>
          {"\n          "}
          <h3 className="material-step__title">
            Finished wall
          </h3>
          {"\n          "}
          <p className="material-step__desc">
            Both are listed for interior and exterior use.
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
{/* ===== 04 ASHTA — the shared typographic eight-benefit grid ===== */}
{"\n"}
<section className="section section--haldi-wash why-ashta-section" aria-labelledby="chapter-04-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="why-ashta-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        {"Ashta Laabh — अष्ट लाभ"}
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="chapter-04-title">
        Eight benefits of Prakritik Paint
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Benefits as listed in the Prakritik Paint brochure.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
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
{/* ===== 05 FORMATS — real product visuals ===== */}
{"\n"}
<section className="section section--paper why-formats-section" aria-labelledby="chapter-05-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div data-reveal="">
      {"\n      "}
      <span className="why-chapter__num">
        05
      </span>
      {"\n      "}
      <span className="why-chapter__eyebrow">
        Two formats
      </span>
      {"\n      "}
      <h2 className="why-chapter__title" id="chapter-05-title">
        Distemper and Emulsion
      </h2>
      {"\n      "}
      <p className="why-chapter__body">
        {"\n        Two paint formats, one material idea. Both are listed for\n        interior and exterior walls.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="why-formats" data-reveal-stagger="">
      {"\n      "}
      <div className="why-format-card why-format-card--distemper">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-bucket-trio-v70-640.avif 640w, /assets/images/ecosystem/gbp-bucket-trio-v70-960.avif 960w, /assets/images/ecosystem/gbp-bucket-trio-v70-1280.avif 1280w, /assets/images/ecosystem/gbp-bucket-trio-v70-1536.avif 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-bucket-trio-v70-640.webp 640w, /assets/images/ecosystem/gbp-bucket-trio-v70-960.webp 960w, /assets/images/ecosystem/gbp-bucket-trio-v70-1280.webp 1280w, /assets/images/ecosystem/gbp-bucket-trio-v70-1536.webp 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img className="format-product" src="/assets/images/ecosystem/gbp-bucket-trio-v70-1280.jpg" alt="Prakritik Distemper and Emulsion paint buckets — the three-bucket product group on a wooden floor" width="1536" height="1024" loading="lazy" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <span className="why-format-card__caption">
          1, 5, 10 & 20 kg packs
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="why-format-card why-format-card--emulsion">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-bucket-trio-v70-640.avif 640w, /assets/images/ecosystem/gbp-bucket-trio-v70-960.avif 960w, /assets/images/ecosystem/gbp-bucket-trio-v70-1280.avif 1280w, /assets/images/ecosystem/gbp-bucket-trio-v70-1536.avif 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-bucket-trio-v70-640.webp 640w, /assets/images/ecosystem/gbp-bucket-trio-v70-960.webp 960w, /assets/images/ecosystem/gbp-bucket-trio-v70-1280.webp 1280w, /assets/images/ecosystem/gbp-bucket-trio-v70-1536.webp 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img className="format-product" src="/assets/images/ecosystem/gbp-bucket-trio-v70-1280.jpg" alt="Prakritik Distemper and Emulsion paint buckets — the three-bucket product group on a wooden floor" width="1536" height="1024" loading="lazy" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <span className="why-format-card__caption">
          1, 4, 10 & 20 litre packs
        </span>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n\n    "}
    {/* V18 §21: Explore Colours — the end of the paint/formats story.
         V88: promoted to the unmissable shade banner — brush-stroke chips
         deep-link to their shade on the /colours/ wall preview. */}
    {"\n    "}
    <div className="colour-cta" data-reveal="" style={{"marginTop": "2rem"} as React.CSSProperties}>
      {"\n      "}
      <div className="colour-cta__intro">
        {"\n        "}
        <span className="colour-cta__eyebrow">
          Colour Collections
        </span>
        {"\n        "}
        <h3 className="colour-cta__title">
          Colours Inspired by Nature
        </h3>
        {"\n        "}
        <p className="colour-cta__body">
          {"\n          Two shade collections — "}
          <strong>
            12 Signature shades
          </strong>
          {"\n          and a "}
          <strong>
            Premium collection in five groups
          </strong>
          {" — previewed\n          live on the wall.\n        "}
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
{/* ===== 06 CONTEXT — framed editorial context band (regional context,
     never company premises): copy ~4 / band ~8 on desktop ===== */}
{"\n"}
<section className="section section--limewash why-context-section" aria-labelledby="chapter-06-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="why-chapter" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="why-chapter__num">
          06
        </span>
        {"\n        "}
        <span className="why-chapter__eyebrow">
          Context
        </span>
        {"\n        "}
        <h2 className="why-chapter__title" id="chapter-06-title">
          From Bulandshahr, Uttar Pradesh
        </h2>
        {"\n        "}
        <div className="why-chapter__body">
          {"\n          "}
          <p>
            {"\n            Prakritik Paint is made by Gaurikrit Bio Products (OPC) Private Limited, in\n            Khurja, District Bulandshahr.\n            The company address is in Bulandshahr, Uttar Pradesh.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="mission-band__cta" style={{"marginTop": "1.5rem"} as React.CSSProperties}>
          {"\n          "}
          <a className="btn btn--primary" href="/products/">
            Explore Products
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/about/">
            Our Story
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      {/* V20 §68: the generated rural-landscape illustration is retired —
           no image is better than a misleading one. The closing band is
           typographic: strong copy + ruled company facts, no fake rural
           photography, no engraving. */}
      {"\n      "}
      <dl className="why-context-facts" data-reveal="">
        {"\n        "}
        <div>
          {"\n          "}
          <dt>
            Company
          </dt>
          {"\n          "}
          <dd>
            Gaurikrit Bio Products (OPC) Private Limited
          </dd>
          {"\n        "}
        </div>
        {"\n        "}
        <div>
          {"\n          "}
          <dt>
            Location
          </dt>
          {"\n          "}
          <dd>
            Khurja, District Bulandshahr
          </dd>
          {"\n        "}
        </div>
        {"\n        "}
        <div>
          {"\n          "}
          <dt>
            Registered
          </dt>
          {"\n          "}
          <dd>
            GSTIN 09AAMCG8400F1ZK
          </dd>
          {"\n        "}
        </div>
        {"\n      "}
      </dl>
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
