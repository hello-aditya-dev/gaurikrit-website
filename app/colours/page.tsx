/**
 * /colours/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.colours} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== V18 §43–45 — Colours page. Page-local structures only; grounds\n     come from the five section families; the wall + copy-btn components\n     are shared (app.css §19). Brush-stroke chips are pure CSS/SVG masks —\n     no raster swatch images. ===== */\n\n  /* Hero shade ribbon — a restrained colour composition (§7). */\n  .colours-hero__grid {\n    display: grid; gap: clamp(1.5rem, 3vw, 3rem); align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) { .colours-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }\n  .story-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }\n  .colours-hero__ribbon { display: flex; gap: 0.5rem; margin-top: 0; }\n  .colours-hero__stroke {\n    flex: 1 1 0; min-width: 0; aspect-ratio: 5 / 2.2;\n    border-radius: 999px 999px 40% 30% / 70% 60% 30% 25%;\n    border: 1px solid rgba(23, 63, 43, 0.10);\n  }\n  .colours-hero__stroke:nth-child(odd) { transform: translateY(0.45rem) rotate(-0.4deg); }\n  .colours-hero__stroke:nth-child(even) { transform: translateY(-0.2rem) rotate(0.5deg); }\n\n  /* The interactive unit: wall left / readout right (§12). */\n  .colour-experience { position: relative; }\n  .colour-unit { display: grid; gap: clamp(1.5rem, 3vw, 3rem); grid-template-columns: minmax(0, 1fr); }\n  @media (min-width: 1024px) { .colour-unit { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: start; } }\n  .colour-unit .colours-wall { border: 1px solid var(--border); border-radius: var(--r-panel); }\n\n  .colour-readout { display: flex; flex-direction: column; gap: 1.25rem; }\n  .colour-readout__label {\n    font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase;\n    color: var(--fg-muted); font-weight: 600;\n  }\n  .colour-readout__name {\n    font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem);\n    line-height: 1.05; color: var(--charcoal); min-height: 2.6rem;\n  }\n  .colour-readout__code {\n    font-size: 0.9375rem; font-weight: 600; color: var(--haldi-deep, #8A6A1F);\n    letter-spacing: 0.06em; font-variant-numeric: tabular-nums;\n  }\n  .colour-readout__hint { font-size: 0.9375rem; color: var(--fg-muted); max-width: 26rem; }\n\n  /* ===== V81 client corrections (WhatsApp review, batch 1) =====\n     Client: \"don't justify the alignment of this body text\" — the wall\n     preview desc reads left-aligned. */\n  #wall-preview .section-heading__desc { text-align: left; hyphens: none; }\n  /* Client (Hindi): \"wall color choose karne ka option samne hi hona chahiye,\n     otherwise interaction to site will be missed\" — the shade chooser sits\n     INSIDE the wall-preview section, directly under the wall, so the\n     interaction is impossible to miss. Same [data-shade] buttons as the\n     collection grids; the colour-study JS binds every swatch in the\n     wrapper, so both choosers stay in sync. */\n  .wall-inline-chooser { margin-top: clamp(1.5rem, 3vw, 2.5rem); }\n  .wall-inline-chooser__head {\n    display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5rem 1rem;\n    margin-bottom: 0.875rem;\n  }\n  .wall-inline-chooser__title {\n    font-family: var(--font-display); font-weight: 700;\n    font-size: clamp(1.125rem, 2vw, 1.375rem); color: var(--charcoal);\n  }\n  .wall-inline-chooser__note { font-size: 0.8125rem; color: var(--fg-muted); }\n  .wall-inline-chooser .shade-grid {\n    grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));\n  }\n  .wall-inline-chooser__more { margin-top: 0.875rem; }\n\n  /* Collection segmented control (§12 / §44). */\n  .colour-tabs {\n    display: inline-flex; border: 1px solid var(--border); border-radius: var(--r-pill);\n    overflow: hidden; background: var(--paper);\n  }\n  .colour-tabs__tab {\n    min-height: 44px; padding: 0.5rem 1.25rem; border: 0; background: transparent;\n    font: inherit; font-weight: 600; font-size: 0.9375rem; color: var(--fg-muted);\n    cursor: pointer; display: inline-flex; align-items: center; gap: 0.5rem;\n  }\n  .colour-tabs__tab + .colour-tabs__tab { border-left: 1px solid var(--border); }\n  .colour-tabs__tab[aria-pressed=\"true\"] { background: var(--forest); color: var(--primary-fg); }\n  .colour-tabs__count { font-size: 0.75rem; opacity: 0.75; font-variant-numeric: tabular-nums; }\n\n  /* Shade grids — ruled editorial groups, NOT chunky cards (§43). */\n  .shade-grid { display: grid; gap: clamp(1rem, 2vw, 1.5rem); grid-template-columns: repeat(2, 1fr); }\n  @media (min-width: 640px)  { .shade-grid { grid-template-columns: repeat(3, 1fr); } }\n  @media (min-width: 1024px) { .shade-grid { grid-template-columns: repeat(4, 1fr); } }\n  @media (min-width: 1280px) { .shade-grid { grid-template-columns: repeat(6, 1fr); } }\n\n  .shade {\n    border: 0; background: none; padding: 0; text-align: left; cursor: pointer;\n    display: flex; flex-direction: column; gap: 0.5rem; min-width: 0;\n    border-radius: 8px; font: inherit; color: inherit;\n  }\n  .shade:focus-visible { outline: 2px solid var(--forest); outline-offset: 3px; }\n  .shade__chip {\n    aspect-ratio: 4 / 3; width: 100%; display: block; position: relative;\n    background: var(--shade);\n    -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 90'%3E%3Cpath d='M8,11 C30,6.5 90,5.5 112,9.5 C116,26 115,63 113,81.5 C88,85.5 31,86.5 10.5,81.5 C5.5,60 5,30 8,11 Z' fill='%23000'/%3E%3C/svg%3E\");\n    mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 90'%3E%3Cpath d='M8,11 C30,6.5 90,5.5 112,9.5 C116,26 115,63 113,81.5 C88,85.5 31,86.5 10.5,81.5 C5.5,60 5,30 8,11 Z' fill='%23000'/%3E%3C/svg%3E\");\n    -webkit-mask-size: 100% 100%; mask-size: 100% 100%;\n    -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;\n    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);\n    transition: transform 0.2s var(--ease);\n  }\n  .shade:hover .shade__chip { transform: translateY(-2px); }\n  .shade[data-active=\"true\"] .shade__chip { outline: 2px solid var(--forest); outline-offset: 3px; }\n  .shade__name { font-weight: 600; font-size: 0.9375rem; color: var(--charcoal); line-height: 1.25; }\n  .shade__code {\n    font-size: 0.8125rem; color: var(--fg-muted); letter-spacing: 0.05em;\n    font-variant-numeric: tabular-nums;\n  }\n\n  /* Premium groups — ruled blocks with a quiet group index. */\n  .premium-groups { display: flex; flex-direction: column; gap: clamp(2rem, 4vw, 3.25rem); }\n  .premium-group__head {\n    border-top: 1px solid var(--border); padding-top: 1rem; margin-bottom: 1.25rem;\n    display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap;\n  }\n  .premium-group__name {\n    font-family: var(--font-display); font-size: clamp(1.25rem, 2vw, 1.5rem);\n    color: var(--charcoal);\n  }\n  .premium-group__range { font-size: 0.8125rem; color: var(--fg-muted); font-variant-numeric: tabular-nums; }\n  .premium-index { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; margin-bottom: 1.5rem; }\n  .premium-index a { color: var(--forest); text-decoration-color: rgba(23, 63, 43, 0.35); font-size: 0.875rem; }\n  .premium-index a:hover, .premium-index a:focus-visible { text-decoration-thickness: 2px; }\n\n  /* Mobile sticky selected-shade bar (§44). */\n  .shade-sticky {\n    position: sticky; top: calc(4.75rem + 0.5rem); z-index: 30;\n    display: none; align-items: center; gap: 0.625rem;\n    background: var(--paper); border: 1px solid var(--border); border-radius: var(--r-pill);\n    padding: 0.4rem 0.9rem; margin: 0 auto 1.25rem; width: fit-content;\n    box-shadow: 0 6px 18px rgba(23, 63, 43, 0.10);\n    visibility: hidden; opacity: 0; transform: translateY(-6px);\n    transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);\n  }\n  @media (max-width: 767px) { .shade-sticky { display: flex; } }\n  .shade-sticky[data-has-selection=\"true\"] { visibility: visible; opacity: 1; transform: none; }\n  .shade-sticky__dot { width: 0.875rem; height: 0.875rem; border-radius: 50%; border: 1px solid var(--border); background: var(--limewash); }\n  .shade-sticky__name { font-weight: 600; font-size: 0.875rem; }\n  .shade-sticky__code { font-size: 0.75rem; color: var(--fg-muted); font-variant-numeric: tabular-nums; }\n\n  /* Quiet permanent disclaimer (§10) — a ruled note, never an alert box. */\n  .colour-note {\n    max-width: 46rem; border-top: 1px solid var(--border);\n    padding-top: 1.25rem; font-size: 0.9375rem; color: var(--fg-muted);\n    display: flex; flex-direction: column; gap: 0.75rem;\n  }\n  .colour-note strong { color: var(--charcoal); font-weight: 600; }\n\n  /* Forest CTA layout (§42.06). */\n  .colours-cta__grid {\n    display: grid; gap: clamp(1.5rem, 3vw, 3rem); align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) { .colours-cta__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }\n  .colours-cta__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }\n  .colours-cta__actions .btn { min-width: 12rem; }\n\n  @media (prefers-reduced-motion: reduce) {\n    .shade__chip, .shade-sticky { transition: none; }\n    .shade:hover .shade__chip { transform: none; }\n  }\n" }} />
{"\n\n"}
{/* ============================================================
     01. HERO — Colours Inspired by Nature.
     ============================================================ */}
{"\n"}
<section className="story-hero bg-limewash" aria-labelledby="colours-title">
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
        Colours
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="colours-hero__grid" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="eyebrow">
          Prakritik Paint
        </span>
        {"\n        "}
        <h1 className="story-hero__title" id="colours-title">
          Colours Inspired by Nature
        </h1>
        {"\n        "}
        <p className="story-hero__lead">
          {"\n          Explore the Signature and Premium shade collections supplied for\n          Gaurikrit Prakritik Paint. Shade names and codes are transcribed\n          from the supplied Gaurikrit shade references — confirm the current\n          physical shade card and availability with Gaurikrit before\n          specification.\n        "}
        </p>
        {"\n        "}
        <div className="story-hero__ctas">
          {"\n          "}
          <a className="btn btn--primary" href="#wall-preview">
            Preview Shades on the Wall
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/products/#eco-paints">
            Eco-Paints Family
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="colours-hero__ribbon" aria-hidden="true">
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#F5EDE0"} as React.CSSProperties}>
        </span>
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#F8AE03"} as React.CSSProperties}>
        </span>
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#D58F18"} as React.CSSProperties}>
        </span>
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#1E4825"} as React.CSSProperties}>
        </span>
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#8BC3E7"} as React.CSSProperties}>
        </span>
        {"\n        "}
        <span className="colours-hero__stroke" style={{"background": "#D14B1D"} as React.CSSProperties}>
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
     02–05. THE COLOUR EXPERIENCE — one shared visualizer state:
     wall preview + readout + tabs + both collections + note.
     ============================================================ */}
{"\n"}
<div className="colour-experience" data-colour-study="">
  {"\n\n  "}
  {/* Mobile sticky selection bar (§44) */}
  {"\n  "}
  <div className="shade-sticky" data-shade-sticky="" data-has-selection="false" aria-live="polite">
    {"\n    "}
    <span className="shade-sticky__dot" data-shade-sticky-dot="" aria-hidden="true">
    </span>
    {"\n    "}
    <span className="shade-sticky__name" data-shade-sticky-name="">
      —
    </span>
    {"\n    "}
    <span className="shade-sticky__code" data-shade-sticky-code="">
      —
    </span>
    {"\n  "}
  </div>
  {"\n\n  "}
  {/* ===== 02. WALL PREVIEW + selected shade + collection tabs (§11–12) ===== */}
  {"\n  "}
  <section className="section section--paper" id="wall-preview" aria-labelledby="wall-preview-title">
    {"\n    "}
    <div className="container">
      {"\n      "}
      <div className="section-heading section-heading--left" data-reveal="">
        {"\n        "}
        <span className="section-heading__eyebrow">
          Wall Preview
        </span>
        {"\n        "}
        <h2 className="section-heading__title" id="wall-preview-title">
          See a shade on the wall
        </h2>
        {"\n        "}
        <p className="section-heading__desc">
          {"\n          Select any shade below — the whole wall repaints instantly. The\n          floor and surroundings stay exactly as they are.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n\n      "}
      <div className="colour-unit" data-reveal="">
        {"\n        "}
        <div className="colours-wall" data-colour-wall="">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/colours-wall-960.avif 960w, /assets/images/ecosystem/colours-wall-1280.avif 1280w, /assets/images/ecosystem/colours-wall-1600.avif 1600w" sizes="(min-width: 1024px) 56vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/colours-wall-960.webp 960w, /assets/images/ecosystem/colours-wall-1280.webp 1280w, /assets/images/ecosystem/colours-wall-1600.webp 1600w" sizes="(min-width: 1024px) 56vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img className="colours-wall__art" src="/assets/images/ecosystem/colours-wall-1280.jpg" alt="A plain freshly painted pearl cream wall — the base surface for shade previews" width="1280" height="720" loading="eager" decoding="async" />
            {"\n          "}
          </picture>
          {"\n          "}
          {/* V88: full-bleed wall plane. The base photo (1280x720, wall +
               floor strip) maps into this 1344x768 viewBox via object-fit:
               cover (uniform scale 768/720 ≈ 1.0667); the floor's top edge
               sits at photo y≈691 → viewBox y≈737, so the paint rect ends
               at y=740 right on the wall/floor junction. Multiply blending
               keeps the plaster texture visible through the colour. */}
          {"\n          "}
          <svg className="colours-wall__tint" viewBox="0 0 1344 768" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            {"\n            "}
            <path className="colours-wall__paint" d="M0,0 H1344 V740 H0 Z" />
            {"\n          "}
          </svg>
          {"\n          "}
          <span className="colours-wall__label">
            {"\n            "}
            <span data-colour-label="">
              Natural limewash
            </span>
            {"\n          "}
          </span>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className="colour-readout">
          {"\n          "}
          <div>
            {"\n            "}
            <p className="colour-readout__label">
              Selected shade
            </p>
            {"\n            "}
            <p className="colour-readout__name" data-shade-name-el="">
              —
            </p>
            {"\n            "}
            <p className="colour-readout__code" data-shade-code-el="">
              —
            </p>
            {"\n          "}
          </div>
          {"\n          "}
          <div role="group" aria-label="Shade collections">
            {"\n            "}
            <div className="colour-tabs">
              {"\n              "}
              <button type="button" className="colour-tabs__tab" data-collection-tab="signature" aria-pressed="true">
                {"\n                Signature "}
                <span className="colour-tabs__count">
                  12
                </span>
                {"\n              "}
              </button>
              {"\n              "}
              <button type="button" className="colour-tabs__tab" data-collection-tab="premium" aria-pressed="false">
                {"\n                Premium "}
                <span className="colour-tabs__count">
                  GK-201–230
                </span>
                {"\n              "}
              </button>
              {"\n            "}
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <p className="colour-readout__hint">
            {"\n            Signature and Premium are two separate shade collections.\n            Every swatch shows the shade name and its card code.\n          "}
          </p>
          {"\n          "}
          <p className="colours-share">
            {"\n            "}
            <button type="button" className="copy-btn" data-colour-copy="" data-copy="" hidden aria-label="Copy a link to this shade">
              {"\n              "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {"\n              "}
              <span className="copy-btn__label">
                Copy link to this shade
              </span>
              {"\n            "}
            </button>
            {"\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n\n        "}
        {/* V81: shade chooser placed right in front (client instruction) —
             the twelve Signature swatches render directly under the wall;
             selecting here drives the same wall preview and readout. */}
        {"\n        "}
        <div className="wall-inline-chooser" role="group" aria-label="Choose a shade for the wall preview">
          {"\n          "}
          <div className="wall-inline-chooser__head">
            {"\n            "}
            <h3 className="wall-inline-chooser__title">
              Choose a shade
            </h3>
            {"\n            "}
            <span className="wall-inline-chooser__note">
              Tap a swatch — the wall changes instantly.
            </span>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="shade-grid" role="radiogroup" aria-label="Signature Collection shades (inline chooser)">
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F5EDE0"} as React.CSSProperties} data-shade="#F5EDE0" data-shade-name="Ivory White" data-shade-code="GK-101" aria-label="Ivory White — GK-101">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Ivory White
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-101
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#EFE4CE"} as React.CSSProperties} data-shade="#EFE4CE" data-shade-name="Pearl Cream" data-shade-code="GK-102" aria-label="Pearl Cream — GK-102">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Pearl Cream
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-102
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#E0CDA5"} as React.CSSProperties} data-shade="#E0CDA5" data-shade-name="Sand Beige" data-shade-code="GK-103" aria-label="Sand Beige — GK-103">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Sand Beige
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-103
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F8AE03"} as React.CSSProperties} data-shade="#F8AE03" data-shade-name="Mango Yellow" data-shade-code="GK-104" aria-label="Mango Yellow — GK-104">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Mango Yellow
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-104
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D58F18"} as React.CSSProperties} data-shade="#D58F18" data-shade-name="Turmeric Glow" data-shade-code="GK-105" aria-label="Turmeric Glow — GK-105">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Turmeric Glow
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-105
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#985A36"} as React.CSSProperties} data-shade="#985A36" data-shade-name="Earth Brown" data-shade-code="GK-106" aria-label="Earth Brown — GK-106">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Earth Brown
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-106
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#1E4825"} as React.CSSProperties} data-shade="#1E4825" data-shade-name="Forest Green" data-shade-code="GK-107" aria-label="Forest Green — GK-107">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Forest Green
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-107
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#6D9A57"} as React.CSSProperties} data-shade="#6D9A57" data-shade-name="Neem Green" data-shade-code="GK-108" aria-label="Neem Green — GK-108">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Neem Green
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-108
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#8BC3E7"} as React.CSSProperties} data-shade="#8BC3E7" data-shade-name="Sky Blue" data-shade-code="GK-109" aria-label="Sky Blue — GK-109">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Sky Blue
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-109
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#024AA3"} as React.CSSProperties} data-shade="#024AA3" data-shade-name="Ocean Blue" data-shade-code="GK-110" aria-label="Ocean Blue — GK-110">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Ocean Blue
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-110
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D14B1D"} as React.CSSProperties} data-shade="#D14B1D" data-shade-name="Terracotta Sunset" data-shade-code="GK-111" aria-label="Terracotta Sunset — GK-111">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Terracotta Sunset
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-111
              </span>
              {"\n              "}
            </button>
            {"\n                          "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#A3301E"} as React.CSSProperties} data-shade="#A3301E" data-shade-name="Brick Red" data-shade-code="GK-112" aria-label="Brick Red — GK-112">
              {"\n                "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                "}
              <span className="shade__name">
                Brick Red
              </span>
              {"\n                "}
              <span className="shade__code">
                GK-112
              </span>
              {"\n              "}
            </button>
            {"\n                      "}
          </div>
          {"\n          "}
          <p className="wall-inline-chooser__more">
            {"\n            "}
            <a className="btn btn--outline" href="#premium">
              Premium collection GK-201–230 below
            </a>
            {"\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </section>
  {"\n\n  "}
  {/* ===== 03. SIGNATURE COLLECTION — 12 shades (§8) ===== */}
  {"\n  "}
  <section className="section section--limewash" id="signature" aria-labelledby="signature-title" data-collection-panel="signature">
    {"\n    "}
    <div className="container">
      {"\n      "}
      <div className="section-heading section-heading--left" data-reveal="">
        {"\n        "}
        <span className="section-heading__eyebrow">
          Signature Collection
        </span>
        {"\n        "}
        <h2 className="section-heading__title" id="signature-title">
          Twelve signature shades
        </h2>
        {"\n        "}
        <p className="section-heading__desc">
          {"\n          The Signature Collection — names and codes as printed on the shade card,\n          codes GK-101 to GK-112.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="shade-grid" data-reveal-stagger="" role="radiogroup" aria-label="Signature Collection shades">
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F5EDE0"} as React.CSSProperties} data-shade="#F5EDE0" data-shade-name="Ivory White" data-shade-code="GK-101" aria-label="Ivory White — GK-101">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Ivory White
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-101
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#EFE4CE"} as React.CSSProperties} data-shade="#EFE4CE" data-shade-name="Pearl Cream" data-shade-code="GK-102" aria-label="Pearl Cream — GK-102">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Pearl Cream
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-102
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#E0CDA5"} as React.CSSProperties} data-shade="#E0CDA5" data-shade-name="Sand Beige" data-shade-code="GK-103" aria-label="Sand Beige — GK-103">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Sand Beige
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-103
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F8AE03"} as React.CSSProperties} data-shade="#F8AE03" data-shade-name="Mango Yellow" data-shade-code="GK-104" aria-label="Mango Yellow — GK-104">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Mango Yellow
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-104
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D58F18"} as React.CSSProperties} data-shade="#D58F18" data-shade-name="Turmeric Glow" data-shade-code="GK-105" aria-label="Turmeric Glow — GK-105">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Turmeric Glow
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-105
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#985A36"} as React.CSSProperties} data-shade="#985A36" data-shade-name="Earth Brown" data-shade-code="GK-106" aria-label="Earth Brown — GK-106">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Earth Brown
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-106
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#1E4825"} as React.CSSProperties} data-shade="#1E4825" data-shade-name="Forest Green" data-shade-code="GK-107" aria-label="Forest Green — GK-107">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Forest Green
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-107
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#6D9A57"} as React.CSSProperties} data-shade="#6D9A57" data-shade-name="Neem Green" data-shade-code="GK-108" aria-label="Neem Green — GK-108">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Neem Green
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-108
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#8BC3E7"} as React.CSSProperties} data-shade="#8BC3E7" data-shade-name="Sky Blue" data-shade-code="GK-109" aria-label="Sky Blue — GK-109">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Sky Blue
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-109
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#024AA3"} as React.CSSProperties} data-shade="#024AA3" data-shade-name="Ocean Blue" data-shade-code="GK-110" aria-label="Ocean Blue — GK-110">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Ocean Blue
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-110
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D14B1D"} as React.CSSProperties} data-shade="#D14B1D" data-shade-name="Terracotta Sunset" data-shade-code="GK-111" aria-label="Terracotta Sunset — GK-111">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Terracotta Sunset
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-111
          </span>
          {"\n          "}
        </button>
        {"\n                  "}
        <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#A3301E"} as React.CSSProperties} data-shade="#A3301E" data-shade-name="Brick Red" data-shade-code="GK-112" aria-label="Brick Red — GK-112">
          {"\n            "}
          <span className="shade__chip" aria-hidden="true">
          </span>
          {"\n            "}
          <span className="shade__name">
            Brick Red
          </span>
          {"\n            "}
          <span className="shade__code">
            GK-112
          </span>
          {"\n          "}
        </button>
        {"\n              "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </section>
  {"\n\n  "}
  {/* ===== 04. PREMIUM COLLECTION — five supplied groups (§9; V20 §42: no numeric count) ===== */}
  {"\n  "}
  <section className="section section--paper" id="premium" aria-labelledby="premium-title" data-collection-panel="premium" hidden>
    {"\n    "}
    <div className="container">
      {"\n      "}
      <div className="section-heading section-heading--left" data-reveal="">
        {"\n        "}
        <span className="section-heading__eyebrow">
          Premium Collection
        </span>
        {"\n        "}
        <h2 className="section-heading__title" id="premium-title">
          The Premium Collection, in five groups
        </h2>
        {"\n        "}
        <p className="section-heading__desc">
          {"\n          Five supplied groups — Natural Neutrals, Sunshine,\n          Nature Greens, Sky & Water and Earth & Heritage, codes\n          GK-201 to GK-230.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n\n      "}
      <nav className="premium-index" data-reveal="" aria-label="Premium Collection groups">
        {"\n                  "}
        <a href="#natural-neutrals">
          Natural Neutrals
        </a>
        {"\n                  "}
        <a href="#sunshine">
          Sunshine Collection
        </a>
        {"\n                  "}
        <a href="#nature-greens">
          Nature Greens
        </a>
        {"\n                  "}
        <a href="#sky-water">
          Sky & Water
        </a>
        {"\n                  "}
        <a href="#earth-heritage">
          Earth & Heritage
        </a>
        {"\n              "}
      </nav>
      {"\n\n      "}
      <div className="premium-groups">
        {"\n                  "}
        <div className="premium-group" id="natural-neutrals">
          {"\n            "}
          <div className="premium-group__head">
            {"\n              "}
            <h3 className="premium-group__name">
              Natural Neutrals
            </h3>
            {"\n              "}
            <span className="premium-group__range">
              {"\n                GK-201 – GK-206              "}
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className="shade-grid" role="radiogroup" aria-label="Natural Neutrals shades">
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F5F0E6"} as React.CSSProperties} data-shade="#F5F0E6" data-shade-name="Ivory White" data-shade-code="GK-201" aria-label="Ivory White — GK-201">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Ivory White
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-201
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#EFE4CE"} as React.CSSProperties} data-shade="#EFE4CE" data-shade-name="Pearl Cream" data-shade-code="GK-202" aria-label="Pearl Cream — GK-202">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Pearl Cream
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-202
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#E0CDA5"} as React.CSSProperties} data-shade="#E0CDA5" data-shade-name="Sand Beige" data-shade-code="GK-203" aria-label="Sand Beige — GK-203">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Sand Beige
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-203
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D6B896"} as React.CSSProperties} data-shade="#D6B896" data-shade-name="Desert Dune" data-shade-code="GK-204" aria-label="Desert Dune — GK-204">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Desert Dune
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-204
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#C9A87C"} as React.CSSProperties} data-shade="#C9A87C" data-shade-name="Wheat Husk" data-shade-code="GK-205" aria-label="Wheat Husk — GK-205">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Wheat Husk
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-205
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#B9AF9F"} as React.CSSProperties} data-shade="#B9AF9F" data-shade-name="Stone Mist" data-shade-code="GK-206" aria-label="Stone Mist — GK-206">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Stone Mist
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-206
              </span>
              {"\n                "}
            </button>
            {"\n                          "}
          </div>
          {"\n          "}
        </div>
        {"\n                  "}
        <div className="premium-group" id="sunshine">
          {"\n            "}
          <div className="premium-group__head">
            {"\n              "}
            <h3 className="premium-group__name">
              Sunshine Collection
            </h3>
            {"\n              "}
            <span className="premium-group__range">
              {"\n                GK-207 – GK-212              "}
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className="shade-grid" role="radiogroup" aria-label="Sunshine Collection shades">
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F8AE03"} as React.CSSProperties} data-shade="#F8AE03" data-shade-name="Mango Yellow" data-shade-code="GK-207" aria-label="Mango Yellow — GK-207">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Mango Yellow
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-207
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D58F18"} as React.CSSProperties} data-shade="#D58F18" data-shade-name="Turmeric Glow" data-shade-code="GK-208" aria-label="Turmeric Glow — GK-208">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Turmeric Glow
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-208
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#F69209"} as React.CSSProperties} data-shade="#F69209" data-shade-name="Marigold Gold" data-shade-code="GK-209" aria-label="Marigold Gold — GK-209">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Marigold Gold
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-209
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#E8A00E"} as React.CSSProperties} data-shade="#E8A00E" data-shade-name="Golden Harvest" data-shade-code="GK-210" aria-label="Golden Harvest — GK-210">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Golden Harvest
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-210
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#E05E04"} as React.CSSProperties} data-shade="#E05E04" data-shade-name="Saffron Earth" data-shade-code="GK-211" aria-label="Saffron Earth — GK-211">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Saffron Earth
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-211
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#C97F1E"} as React.CSSProperties} data-shade="#C97F1E" data-shade-name="Honey Amber" data-shade-code="GK-212" aria-label="Honey Amber — GK-212">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Honey Amber
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-212
              </span>
              {"\n                "}
            </button>
            {"\n                          "}
          </div>
          {"\n          "}
        </div>
        {"\n                  "}
        <div className="premium-group" id="nature-greens">
          {"\n            "}
          <div className="premium-group__head">
            {"\n              "}
            <h3 className="premium-group__name">
              Nature Greens
            </h3>
            {"\n              "}
            <span className="premium-group__range">
              {"\n                GK-213 – GK-218              "}
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className="shade-grid" role="radiogroup" aria-label="Nature Greens shades">
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#1E4825"} as React.CSSProperties} data-shade="#1E4825" data-shade-name="Forest Green" data-shade-code="GK-213" aria-label="Forest Green — GK-213">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Forest Green
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-213
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#5E7945"} as React.CSSProperties} data-shade="#5E7945" data-shade-name="Neem Green" data-shade-code="GK-214" aria-label="Neem Green — GK-214">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Neem Green
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-214
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#6E9D46"} as React.CSSProperties} data-shade="#6E9D46" data-shade-name="Tulsi Green" data-shade-code="GK-215" aria-label="Tulsi Green — GK-215">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Tulsi Green
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-215
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#7EA162"} as React.CSSProperties} data-shade="#7EA162" data-shade-name="Bamboo Leaf" data-shade-code="GK-216" aria-label="Bamboo Leaf — GK-216">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Bamboo Leaf
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-216
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#8FBF77"} as React.CSSProperties} data-shade="#8FBF77" data-shade-name="Meadow Green" data-shade-code="GK-217" aria-label="Meadow Green — GK-217">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Meadow Green
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-217
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#6A6A26"} as React.CSSProperties} data-shade="#6A6A26" data-shade-name="Olive Grove" data-shade-code="GK-218" aria-label="Olive Grove — GK-218">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Olive Grove
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-218
              </span>
              {"\n                "}
            </button>
            {"\n                          "}
          </div>
          {"\n          "}
        </div>
        {"\n                  "}
        <div className="premium-group" id="sky-water">
          {"\n            "}
          <div className="premium-group__head">
            {"\n              "}
            <h3 className="premium-group__name">
              Sky & Water
            </h3>
            {"\n              "}
            <span className="premium-group__range">
              {"\n                GK-219 – GK-224              "}
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className="shade-grid" role="radiogroup" aria-label="Sky & Water shades">
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#8BC3E7"} as React.CSSProperties} data-shade="#8BC3E7" data-shade-name="Sky Blue" data-shade-code="GK-219" aria-label="Sky Blue — GK-219">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Sky Blue
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-219
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#024AA3"} as React.CSSProperties} data-shade="#024AA3" data-shade-name="Ocean Blue" data-shade-code="GK-220" aria-label="Ocean Blue — GK-220">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Ocean Blue
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-220
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#3988B4"} as React.CSSProperties} data-shade="#3988B4" data-shade-name="River Blue" data-shade-code="GK-221" aria-label="River Blue — GK-221">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                River Blue
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-221
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#4F7BA5"} as React.CSSProperties} data-shade="#4F7BA5" data-shade-name="Monsoon Blue" data-shade-code="GK-222" aria-label="Monsoon Blue — GK-222">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Monsoon Blue
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-222
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#C5D5DF"} as React.CSSProperties} data-shade="#C5D5DF" data-shade-name="Morning Mist" data-shade-code="GK-223" aria-label="Morning Mist — GK-223">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Morning Mist
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-223
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#2399D9"} as React.CSSProperties} data-shade="#2399D9" data-shade-name="Lake Blue" data-shade-code="GK-224" aria-label="Lake Blue — GK-224">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Lake Blue
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-224
              </span>
              {"\n                "}
            </button>
            {"\n                          "}
          </div>
          {"\n          "}
        </div>
        {"\n                  "}
        <div className="premium-group" id="earth-heritage">
          {"\n            "}
          <div className="premium-group__head">
            {"\n              "}
            <h3 className="premium-group__name">
              Earth & Heritage
            </h3>
            {"\n              "}
            <span className="premium-group__range">
              {"\n                GK-225 – GK-230              "}
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className="shade-grid" role="radiogroup" aria-label="Earth & Heritage shades">
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#985A36"} as React.CSSProperties} data-shade="#985A36" data-shade-name="Earth Brown" data-shade-code="GK-225" aria-label="Earth Brown — GK-225">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Earth Brown
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-225
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#D14B1D"} as React.CSSProperties} data-shade="#D14B1D" data-shade-name="Terracotta Sunset" data-shade-code="GK-226" aria-label="Terracotta Sunset — GK-226">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Terracotta Sunset
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-226
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#A3301E"} as React.CSSProperties} data-shade="#A3301E" data-shade-name="Brick Red" data-shade-code="GK-227" aria-label="Brick Red — GK-227">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Brick Red
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-227
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#B76C3E"} as React.CSSProperties} data-shade="#B76C3E" data-shade-name="Cinnamon Clay" data-shade-code="GK-228" aria-label="Cinnamon Clay — GK-228">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Cinnamon Clay
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-228
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#C18029"} as React.CSSProperties} data-shade="#C18029" data-shade-name="Rustic Ochre" data-shade-code="GK-229" aria-label="Rustic Ochre — GK-229">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Rustic Ochre
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-229
              </span>
              {"\n                "}
            </button>
            {"\n                              "}
            <button type="button" className="shade" role="radio" aria-checked="false" style={{"--shade": "#9C4B22"} as React.CSSProperties} data-shade="#9C4B22" data-shade-name="Copper Rust" data-shade-code="GK-230" aria-label="Copper Rust — GK-230">
              {"\n                  "}
              <span className="shade__chip" aria-hidden="true">
              </span>
              {"\n                  "}
              <span className="shade__name">
                Copper Rust
              </span>
              {"\n                  "}
              <span className="shade__code">
                GK-230
              </span>
              {"\n                "}
            </button>
            {"\n                          "}
          </div>
          {"\n          "}
        </div>
        {"\n              "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </section>
  {"\n\n  "}
  {/* ===== 05. SHADE DISCLAIMER + application note (§10 / §42) ===== */}
  {"\n  "}
  <section className="section section--haldi-wash" id="shade-note" aria-labelledby="shade-note-title">
    {"\n    "}
    <div className="container">
      {"\n      "}
      <div className="colour-note" data-reveal="">
        {"\n        "}
        <h2 className="section-heading__eyebrow" id="shade-note-title">
          About these previews
        </h2>
        {"\n        "}
        <p>
          {"\n          "}
          <strong>
            Digital previews are indicative.
          </strong>
          {" Actual colour may\n          vary with surface, application, lighting and display.\n        "}
        </p>
        {"\n        "}
        <p>
          {"\n          Signature and Premium are two separate shade collections supplied by\n          Gaurikrit. Shade names and codes are transcribed from the supplied\n          shade card — confirm physical shade cards, availability across the\n          Distemper and Emulsion formats, and current stock with Gaurikrit\n          before specifying. "}
          <a href="/contact/">
            Ask about shade availability →
          </a>
          {"\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </section>
  {"\n\n"}
</div>
{"\n\n"}
{/* ============================================================
     06. ECO-PAINT CTA (§42)
     ============================================================ */}
{"\n"}
<section className="section section--forest" aria-labelledby="colours-cta-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="colours-cta__grid" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="section-heading__eyebrow">
          The Documented Family
        </span>
        {"\n        "}
        <h2 className="vision-mission__title" id="colours-cta-title">
          Colours for the Eco-Paints Family
        </h2>
        {"\n        "}
        <p className="vision-mission__text">
          {"\n          These collections belong to Gaurikrit's documented Eco-Paints\n          direction — Prakritik Distemper and Prakritik Emulsion, finished in\n          a natural matt.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="colours-cta__actions">
        {"\n        "}
        <a className="btn btn--primary" href="/products/#eco-paints">
          Explore Eco-Paints
        </a>
        {"\n        "}
        <a className="btn btn--secondary" href="/paint-calculator/">
          Plan Your Quantity
        </a>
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
