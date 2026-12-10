/**
 * / — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.home} />
      {/* V92 loading: preload the hero carousel's first slide (mirrors the
          hero <picture> AVIF source exactly). */}
      <link
        rel="preload"
        as="image"
        fetchPriority="high"
        imageSrcSet="/assets/images/ecosystem/carousel-eco-paints-640.avif 640w, /assets/images/ecosystem/carousel-eco-paints-960.avif 960w, /assets/images/ecosystem/carousel-eco-paints-1280.avif 1280w, /assets/images/ecosystem/carousel-eco-paints-1920.avif 1920w"
        imageSizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)"
      />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== 01. HERO — story lockup 5 / one composed photograph 7 ===== */\n  .hero { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1.5rem; }\n  @media (min-width: 1024px) {\n    .hero { display: flex; align-items: center;\n            padding-top: calc(var(--header-h) + 2rem); padding-bottom: 2rem; }\n  }\n  .hero__grid { align-items: center; position: relative; }\n  @media (min-width: 1200px) {\n    .hero__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(2rem, 4vw, 4rem); }\n  }\n  @media (min-width: 900px) and (max-width: 1199px) {\n    .hero__grid { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: clamp(1.5rem, 3vw, 3rem); }\n  }\n  @media (max-width: 899px) {\n    .hero__grid { grid-template-columns: minmax(0, 1fr); }\n    .hero__visual { order: 5; }\n  }\n  .hero__eyebrow-chip { margin-bottom: 0.875rem; }\n  /* V48: hero title font-size now standardized in app.css — removed page-local override */\n  .hero__body { max-width: 40rem; }\n  .hero__ctas { margin-top: 2.25rem; }\n\n  /* V21 — brand descriptor lockup: company name + secondary descriptor line */\n  .hero__brand-lockup { display: flex; flex-direction: column; gap: 0.0625rem; margin-bottom: 0.875rem; }\n  .hero__brand-name { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--forest); }\n  .hero__brand-desc { font-size: 0.5625rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fg-muted); }\n  .hero__strapline { margin-top: 1.25rem; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.04em; color: var(--forest); font-style: italic; }\n\n  /* V22 — transitioning product showcase. One stable 16/9 frame (no\n     layout shift) matching the client's four ~16:9 landscape artworks.\n     object-fit:contain keeps every label, pack and claim fully visible\n     (no cropping of factual identity). Captions + dots + arrows sit\n     below the frame. Autoplay/pause/keyboard/reduced-motion behaviour\n     is in assets/js/hero-carousel.js. */\n  .hero-showcase { position: relative; }\n  .hero-showcase__frame {\n    position: relative;\n    aspect-ratio: 16 / 9;\n    background: var(--paper-warm);\n    border: 1px solid var(--border);\n    border-radius: 0.25rem;\n    box-shadow: 0 1px 2px rgba(32,30,25,0.06), 0 10px 28px -14px rgba(32,30,25,0.18);\n    overflow: hidden;\n  }\n  .hero-showcase__track { position: absolute; inset: 0; }\n  .hero-showcase__slide {\n    position: absolute; inset: 0;\n    display: flex; align-items: center; justify-content: center;\n    margin: 0; padding: clamp(0.875rem, 2.2vw, 1.75rem);\n    box-sizing: border-box;\n    opacity: 0; visibility: hidden;\n    transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1), visibility 0s linear 0.9s;\n    pointer-events: none;\n  }\n  .hero-showcase__slide[aria-hidden=\"false\"] {\n    opacity: 1; visibility: visible;\n    transition: opacity 0.9s cubic-bezier(0.22,1,0.36,1), visibility 0s;\n    pointer-events: auto;\n  }\n  /* V21 — bulletproof contain: picture fills the slide content box (definite\n     height via inset:0 + box-sizing), img uses object-fit:contain so every\n     poster — landscape, square or portrait — is shown in full without\n     clipping packaging or labels. */\n  .hero-showcase__slide picture {\n    display: flex; align-items: center; justify-content: center;\n    width: 100%; height: 100%; max-width: 100%; max-height: 100%;\n    margin: 0;\n  }\n  .hero-showcase__slide img {\n    display: block;\n    max-width: 100%; max-height: 100%;\n    width: auto; height: auto;\n    object-fit: contain; object-position: center;\n    border-radius: 0.125rem;\n  }\n  .hero-showcase__controls {\n    display: flex; align-items: center; justify-content: space-between;\n    gap: 0.75rem 1.25rem; margin-top: 1rem; flex-wrap: wrap;\n    position: relative;\n  }\n  /* V26: dots optically centred under the frame on desktop */\n  @media (min-width: 561px) {\n    .hero-showcase__dots { position: absolute; left: 50%; transform: translateX(-50%); }\n  }\n  .hero-showcase__caption { display: flex; flex-direction: column; gap: 0.0625rem; min-width: 0; }\n  .hero-showcase__label {\n    font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.16em;\n    text-transform: uppercase; color: var(--forest);\n  }\n  .hero-showcase__sub {\n    font-size: 0.75rem; font-weight: 500; letter-spacing: 0.02em;\n    color: var(--fg-muted);\n  }\n  .hero-showcase__dots { display: flex; gap: 0.4375rem; align-items: center; }\n  .hero-showcase__dot {\n    width: 1.5rem; height: 0.5rem; padding: 0; margin: 0; border: 0;\n    border-radius: 999px; background: var(--border-strong);\n    transform: scaleX(0.34); transform-origin: center; /* V26: transform, not width — larger touch target */\n    cursor: pointer; appearance: none; -webkit-appearance: none;\n    transition: background 0.3s ease, transform 0.3s ease;\n  }\n  .hero-showcase__dot[aria-selected=\"true\"] { background: var(--forest); transform: scaleX(1); }\n  .hero-showcase__dot:focus-visible { outline: 2px solid var(--haldi); outline-offset: 3px; }\n  .hero-showcase__arrows { display: flex; gap: 0.5rem; align-items: center; }\n  .hero-showcase__arrow {\n    width: 2.25rem; height: 2.25rem; display: inline-flex;\n    align-items: center; justify-content: center;\n    border: 1px solid var(--border-strong); border-radius: 999px;\n    background: var(--paper); color: var(--forest);\n    cursor: pointer;\n    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;\n  }\n  .hero-showcase__arrow:hover { background: var(--forest); color: var(--paper); border-color: var(--forest); }\n  .hero-showcase__arrow:focus-visible { outline: 2px solid var(--haldi); outline-offset: 2px; }\n  .hero-showcase__arrow svg { width: 1.125rem; height: 1.125rem; }\n  /* V21 — accessible play/pause toggle */\n  .hero-showcase__toggle {\n    width: 2.25rem; height: 2.25rem; display: inline-flex;\n    align-items: center; justify-content: center;\n    border: 1px solid var(--border-strong); border-radius: 999px;\n    background: var(--paper); color: var(--forest);\n    cursor: pointer; margin-right: 0.25rem;\n    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;\n  }\n  .hero-showcase__toggle:hover { background: var(--forest); color: var(--paper); border-color: var(--forest); }\n  .hero-showcase__toggle:focus-visible { outline: 2px solid var(--haldi); outline-offset: 2px; }\n  .hero-showcase__toggle svg { width: 1.125rem; height: 1.125rem; }\n  @media (prefers-reduced-motion: reduce) {\n    .hero-showcase__slide,\n    .hero-showcase__dot,\n    .hero-showcase__arrow { transition: none; }\n  }\n  @media (max-width: 560px) {\n    .hero-showcase__controls { flex-direction: column; align-items: center; gap: 0.875rem; }\n    .hero-showcase__caption { order: 1; align-items: center; }\n    .hero-showcase__dots { order: 2; position: static; transform: none; }\n    .hero-showcase__arrows { order: 3; }\n    .hero-showcase__arrow, .hero-showcase__toggle { width: 2.75rem; height: 2.75rem; }\n    .hero-showcase__dot { height: 0.625rem; transform: scaleX(0.42); }\n    .hero-showcase__dot[aria-selected=\"true\"] { transform: scaleX(1); }\n  }\n\n  /* V21 — mission statement callout inside the story section */\n  .resource-mission {\n    margin-top: 1.75rem; padding: 1.25rem 1.5rem;\n    border-left: 3px solid var(--haldi);\n    background: color-mix(in srgb, var(--haldi) 6%, transparent);\n    border-radius: 0 0.25rem 0.25rem 0;\n  }\n  .resource-mission__label {\n    display: block; font-size: 0.5625rem; font-weight: 700;\n    letter-spacing: 0.16em; text-transform: uppercase; color: var(--fg-muted);\n    margin-bottom: 0.375rem;\n  }\n  .resource-mission__text {\n    font-size: 1.0625rem; font-weight: 600; line-height: 1.4;\n    color: var(--forest); margin: 0;\n  }\n\n  /* V22 — Stage 03 Product Portfolio: the client-supplied biodegradable\n     product showcase artwork (portrait 2:3). object-fit:contain preserves\n     the complete poster — embedded labels, logos and product imagery are\n     never cropped to fill the frame. */\n  .resource-step__figure--poster {\n    display: flex; align-items: center; justify-content: center;\n    background: var(--paper-warm); overflow: hidden;\n  }\n  .resource-step__figure--poster picture {\n    display: block; width: 100%; height: 100%;\n  }\n  .resource-step__figure--poster img {\n    width: 100%; height: 100%;\n    object-fit: contain; object-position: center;\n    display: block;\n  }\n\n  /* V21 — corporate tagline in the closing brand section */\n  .brand-close__tagline {\n    text-align: center; margin-top: 1.5rem; padding-top: 1.5rem;\n    border-top: 1px solid color-mix(in srgb, var(--paper) 25%, transparent);\n    font-size: 1rem; font-weight: 700; letter-spacing: 0.04em;\n    color: var(--paper);\n  }\n\n  /* ===== 02. RESOURCE STEPS — one frame system for all three (§28) ===== */\n  .resource-section__head { max-width: 48rem; margin-bottom: 2.5rem; }\n\n  /* ===== 03. FOUR SOLUTIONS — page-local rhythm (structure §42.3) ===== */\n  /* V74: widen head to fill page width (was 48rem, left big empty right margin) */\n  .families-section__head { max-width: none; margin-bottom: 2.75rem; }\n\n  /* ===== 04. CIRCULAR MODEL — page-local rhythm (structure §42.4) ===== */\n  .circular-section__head { max-width: 48rem; margin-bottom: 2.75rem; }\n\n  /* ===== 05. DOCUMENTED ECO-PAINT FAMILY — page-local rhythm ===== */\n  .eco-documented .section-heading { max-width: 48rem; margin-bottom: 2.5rem; }\n\n  /* ===== 06. INNOVATION TEASER — one research composition (§33) ===== */\n  .innov-teaser__grid {\n    display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.5rem; align-items: center;\n  }\n  @media (min-width: 1024px) { .innov-teaser__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3.5rem; } }\n  .innov-composition { margin: 0; }\n  .innov-composition img {\n    width: 100%; height: auto; display: block; border-radius: 0.1875rem;\n  }\n  .innov-composition__captions {\n    display: flex; gap: 1rem; margin-top: 0.875rem;\n  }\n  .innov-composition__caption {\n    flex: 1; font-size: 0.5625rem; font-weight: 700; letter-spacing: 0.16em;\n    text-transform: uppercase; color: var(--fg-muted);\n    padding-top: 0.5rem; border-top: 1px solid var(--border);\n  }\n  .innov-composition__caption em {\n    display: block; font-style: normal; font-weight: 500; letter-spacing: 0.04em;\n    color: var(--fg-muted); opacity: 0.75; margin-top: 0.1875rem;\n    text-transform: none; font-size: 0.6875rem;\n  }\n\n  /* ===== 08. PARTNERSHIP — page-local rhythm ===== */\n  .partnership__head { max-width: 48rem; margin-bottom: 1.5rem; }\n" }} />
{"\n\n"}
{/* ============================================================
     01. HERO — one resource, many applications (§13–14)
     ============================================================ */}
{"\n"}
<section className="hero bg-limewash" aria-labelledby="hero-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="hero__grid">
      {"\n      "}
      <div className="hero__lockup">
        {"\n        "}
        <div className="hero__brand-lockup">
          {"\n          "}
          <span className="hero__brand-name">
            GAURIKRIT®
          </span>
          {"\n          "}
          <span className="hero__brand-desc">
            Circular Economy & Carbon Reduction Company
          </span>
          {"\n        "}
        </div>
        {"\n        "}
        <span className="hero__devanagari" aria-hidden="true">
          {"गौरीकृत"}
        </span>
        {"\n        "}
        <h1 className="hero__title" id="hero-title">
          {"\n          Reimagining Cow-Dung"}
          <br />
          {"as a Resource for Sustainable Living\n        "}
        </h1>
        {"\n        "}
        <p className="hero__body">
          {"\n          Nature provides the resource. Gaurikrit explores how natural waste\n          can be carried into practical material solutions—from\n          Prakritik Paint to organic fuel and environmentally friendly utility\n          products that help build a cleaner future.\n        "}
        </p>
        {"\n        "}
        <p className="hero__strapline">
          {"\n          Transforming Natural Resources. Redefining Sustainable Living.\n        "}
        </p>
        {"\n        "}
        <div className="hero__ctas">
          {"\n          "}
          <a className="btn btn--primary btn--lg" href="/products/">
            Explore the Ecosystem
          </a>
          {"\n          "}
          <a className="btn btn--secondary btn--lg" href="/about/">
            Our Story
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n\n      "}
      {/* V22 — transitioning product showcase. Four final client-selected
           landscape artworks (2026-10-29 originals) crossfade inside one
           stable 16/9 frame. Autoplay 5s, accessible play/pause, prev/next,
           dots, ArrowLeft/Right keyboard, swipe, prefers-reduced-motion aware
           (no autoplay, instant switching). See assets/js/hero-carousel.js. */}
      {"\n      "}
      <div className="hero__visual" data-reveal="">
        {"\n        "}
        <div className="hero-showcase" data-hero-carousel="" role="region" aria-roledescription="carousel" aria-label="Gaurikrit product showcase — four natural-resource directions" data-autoplay="5000" tabIndex={0}>
          {"\n          "}
          <div className="hero-showcase__frame">
            {"\n            "}
            <div className="hero-showcase__track">
              {"\n              "}
              <figure className="hero-showcase__slide" role="group" aria-label="Slide 1 of 4: Eco-Paints" aria-hidden="false" data-slide="0" data-label="Eco-Paints" data-sub="Prakritik Paint family">
                {"\n                "}
                <picture>
                  {"\n                  "}
                  <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-paints-640.avif 640w, /assets/images/ecosystem/carousel-eco-paints-960.avif 960w, /assets/images/ecosystem/carousel-eco-paints-1280.avif 1280w, /assets/images/ecosystem/carousel-eco-paints-1920.avif 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-paints-640.webp 640w, /assets/images/ecosystem/carousel-eco-paints-960.webp 960w, /assets/images/ecosystem/carousel-eco-paints-1280.webp 1280w, /assets/images/ecosystem/carousel-eco-paints-1920.webp 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <img src="/assets/images/ecosystem/carousel-eco-paints-1920.jpg" alt="Gaurikrit Prakritik Paint — eco-friendly cow dung paint, Distemper and Emulsion buckets with natural backdrop" width="1920" height="1080" fetchPriority="high" loading="eager" decoding="async" />
                  {"\n                "}
                </picture>
                {"\n              "}
              </figure>
              {"\n              "}
              <figure className="hero-showcase__slide" role="group" aria-label="Slide 2 of 4: Bio-Briquettes" aria-hidden="true" data-slide="1" data-label="Bio-Briquettes" data-sub="Futureline · Not yet in production">
                {"\n                "}
                <picture>
                  {"\n                  "}
                  <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.avif 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.avif 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.avif 1280w, /assets/images/ecosystem/carousel-bio-briquettes-1920.avif 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.webp 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.webp 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.webp 1280w, /assets/images/ecosystem/carousel-bio-briquettes-1920.webp 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <img src="/assets/images/ecosystem/carousel-bio-briquettes-1920.jpg" alt="Gaurikrit Bio-Briquettes — a Futureline product direction shown in official Gaurikrit artwork; not yet in production" width="1920" height="1080" loading="lazy" decoding="async" />
                  {"\n                "}
                </picture>
                {"\n              "}
              </figure>
              {"\n              "}
              <figure className="hero-showcase__slide" role="group" aria-label="Slide 3 of 4: Cow-Dung Logs" aria-hidden="true" data-slide="2" data-label="Cow-Dung Logs" data-sub="Development direction">
                {"\n                "}
                <picture>
                  {"\n                  "}
                  <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-cow-dung-logs-640.avif 640w, /assets/images/ecosystem/carousel-cow-dung-logs-960.avif 960w, /assets/images/ecosystem/carousel-cow-dung-logs-1280.avif 1280w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-cow-dung-logs-640.webp 640w, /assets/images/ecosystem/carousel-cow-dung-logs-960.webp 960w, /assets/images/ecosystem/carousel-cow-dung-logs-1280.webp 1280w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <img src="/assets/images/ecosystem/carousel-cow-dung-logs-1280.jpg" alt="Gaurikrit Cow-Dung Logs — a development direction shown in official Gaurikrit artwork" width="1672" height="941" loading="lazy" decoding="async" />
                  {"\n                "}
                </picture>
                {"\n              "}
              </figure>
              {"\n              "}
              <figure className="hero-showcase__slide" role="group" aria-label="Slide 4 of 4: Eco Utility Products" aria-hidden="true" data-slide="3" data-label="Eco Utility Products" data-sub="Futureline · Not yet in production">
                {"\n                "}
                <picture>
                  {"\n                  "}
                  <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.avif 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.avif 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.avif 1280w, /assets/images/ecosystem/carousel-eco-utility-products-1920.avif 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.webp 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.webp 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.webp 1280w, /assets/images/ecosystem/carousel-eco-utility-products-1920.webp 1920w" sizes="(min-width: 1200px) 58vw, (min-width: 900px) 50vw, calc(100vw - 2.5rem)" />
                  {"\n                  "}
                  <img src="/assets/images/ecosystem/carousel-eco-utility-products-1920.jpg" alt="Gaurikrit Eco Utility Products — dhoop cups, cow-dung diyas, biodegradable plates and eco glasses shown in official Gaurikrit artwork; a Futureline product not yet in production" width="1920" height="1080" loading="lazy" decoding="async" />
                  {"\n                "}
                </picture>
                {"\n              "}
              </figure>
              {"\n            "}
            </div>
            {"\n          "}
          </div>
          {"\n\n          "}
          <div className="hero-showcase__controls">
            {"\n            "}
            <span className="hero-showcase__caption" data-hero-caption="">
              {"\n              "}
              <span className="hero-showcase__label">
                Eco-Paints
              </span>
              {"\n              "}
              <span className="hero-showcase__sub">
                Prakritik Paint family
              </span>
              {"\n            "}
            </span>
            {"\n            "}
            <div className="hero-showcase__dots" role="tablist" aria-label="Choose product direction">
              {"\n              "}
              <button type="button" className="hero-showcase__dot" role="tab" aria-selected="true" aria-label="Show Eco-Paints" data-dot="0">
              </button>
              {"\n              "}
              <button type="button" className="hero-showcase__dot" role="tab" aria-selected="false" aria-label="Show Bio-Briquettes" data-dot="1">
              </button>
              {"\n              "}
              <button type="button" className="hero-showcase__dot" role="tab" aria-selected="false" aria-label="Show Cow-Dung Logs" data-dot="2">
              </button>
              {"\n              "}
              <button type="button" className="hero-showcase__dot" role="tab" aria-selected="false" aria-label="Show Eco Utility Products" data-dot="3">
              </button>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="hero-showcase__arrows">
              {"\n              "}
              <button type="button" className="hero-showcase__toggle" data-hero-toggle="" aria-pressed="true" aria-label="Pause product showcase autoplay">
                {"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-icon-pause="">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
                {"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-icon-play="" hidden>
                  <path d="M7 4v16l13-8z" />
                </svg>
                {"\n              "}
              </button>
              {"\n              "}
              <button type="button" className="hero-showcase__arrow" data-hero-prev="" aria-label="Previous product direction">
                {"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                {"\n              "}
              </button>
              {"\n              "}
              <button type="button" className="hero-showcase__arrow" data-hero-next="" aria-label="Next product direction">
                {"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
                {"\n              "}
              </button>
              {"\n            "}
            </div>
            {"\n          "}
          </div>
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
     02. ONE RESOURCE, FOUR SOLUTIONS — the ecosystem (§17–18)
     Editorial chapters, NOT SaaS cards. Eco-Paints uses REAL
     photography; the other families are honest type/material plates.
     ============================================================ */}
{"\n"}
<section className="section section--haldi-wash families-section" aria-labelledby="families-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="families-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        The Gaurikrit Ecosystem
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="families-title">
        One Resource, Four Solutions
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Cow dung is the shared material beginning. Gaurikrit develops it in four\n        directions — Eco-Paints is the documented family; Cow-Dung Logs is\n        a development direction; Bio-Briquettes and Eco Utility Products are\n        Futureline product directions, not yet in production.\n      "}
      </p>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Every product we create contributes to a circular economy where waste becomes value and sustainability becomes practical.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="families" data-reveal-stagger="">
      {"\n        "}
      <article className="family" id="family-eco-paints">
        {"\n                    "}
        <figure className="family__media family__media--photo">
          {"\n            "}
          <picture>
            {"\n              "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-paint-bucket-640.avif 640w, /assets/images/ecosystem/gbp-paint-bucket-960.avif 960w, /assets/images/ecosystem/gbp-paint-bucket-1280.avif 1280w, /assets/images/ecosystem/gbp-paint-bucket-1536.avif 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-paint-bucket-640.webp 640w, /assets/images/ecosystem/gbp-paint-bucket-960.webp 960w, /assets/images/ecosystem/gbp-paint-bucket-1280.webp 1280w, /assets/images/ecosystem/gbp-paint-bucket-1536.webp 1536w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <img src="/assets/images/ecosystem/gbp-paint-bucket-1536.jpg" alt="Prakritik Distemper and Emulsion paint packs — the actual Eco-Paints product from the 2026-11-14 client asset pack" width="1536" height="1024" loading="lazy" decoding="async" />
            {"\n            "}
          </picture>
          {"\n          "}
        </figure>
        {"\n\n          "}
        <div className="family__head">
          {"\n            "}
          <span className="family__num" aria-hidden="true">
            01
          </span>
          {"\n            "}
          <h3 className="family__name">
            Eco-Paints
          </h3>
          {"\n          "}
        </div>
        {"\n          "}
        <p className="family__line">
          Healthy walls inspired by nature.
        </p>
        {"\n          "}
        <p className="family__desc">
          Cow dung-based wall coatings in Distemper and Emulsion formats — the most developed family in the Gaurikrit ecosystem, documented with full product specifications.
        </p>
        {"\n          "}
        <p className="family__meta">
          {"\n                        "}
          <span className="family__status">
            {"\n              Documented family            "}
          </span>
          {"\n          "}
        </p>
        {"\n          "}
        <ul className="family__themes">
          {"\n                          "}
          <li>
            Eco-conscious formulation
          </li>
          {"\n                          "}
          <li>
            Sustainable building applications
          </li>
          {"\n                          "}
          <li>
            Natural-finish positioning
          </li>
          {"\n                      "}
        </ul>
        {"\n          "}
        <a className="family__cta" href="/products/#eco-paints">
          {"\n            Explore Eco-Paints "}
          <span aria-hidden="true">
            →
          </span>
          {"\n          "}
        </a>
        {"\n        "}
      </article>
      {"\n              "}
      <article className="family" id="family-cow-dung-logs">
        {"\n                    "}
        <figure className="family__media family__media--photo">
          {"\n            "}
          <picture>
            {"\n              "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/homepage-cow-dung-logs-640.avif 640w, /assets/images/ecosystem/homepage-cow-dung-logs-960.avif 960w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/homepage-cow-dung-logs-640.webp 640w, /assets/images/ecosystem/homepage-cow-dung-logs-960.webp 960w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <img src="/assets/images/ecosystem/homepage-cow-dung-logs-960.jpg" alt="Gaurikrit Cow-Dung Logs — premium biomass fuel. Development direction." width="960" height="540" loading="lazy" decoding="async" />
            {"\n            "}
          </picture>
          {"\n          "}
        </figure>
        {"\n\n          "}
        <div className="family__head">
          {"\n            "}
          <span className="family__num" aria-hidden="true">
            02
          </span>
          {"\n            "}
          <h3 className="family__name">
            Cow-Dung Logs
          </h3>
          {"\n          "}
        </div>
        {"\n          "}
        <p className="family__line">
          A cow-dung log direction.
        </p>
        {"\n          "}
        <p className="family__desc">
          A dense log format shaped from cow dung — a development direction exploring material uses where wood has traditionally been used.
        </p>
        {"\n          "}
        <p className="family__meta">
          {"\n                        "}
          <span className="family__status family__status--direction">
            {"\n              Development direction            "}
          </span>
          {"\n          "}
        </p>
        {"\n          "}
        <ul className="family__themes">
          {"\n                          "}
          <li>
            Natural material format
          </li>
          {"\n                          "}
          <li>
            Traditional-use direction
          </li>
          {"\n                          "}
          <li>
            Resource-conscious direction
          </li>
          {"\n                      "}
        </ul>
        {"\n          "}
        <a className="family__cta" href="/products/#cow-dung-logs">
          {"\n            Explore Cow-Dung Logs "}
          <span aria-hidden="true">
            →
          </span>
          {"\n          "}
        </a>
        {"\n        "}
      </article>
      {"\n              "}
      <article className="family" id="family-bio-briquettes">
        {"\n                    "}
        <figure className="family__media family__media--photo">
          {"\n            "}
          <picture>
            {"\n              "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.avif 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.avif 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.avif 1280w, /assets/images/ecosystem/carousel-bio-briquettes-1920.avif 1920w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.webp 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.webp 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.webp 1280w, /assets/images/ecosystem/carousel-bio-briquettes-1920.webp 1920w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <img src="/assets/images/ecosystem/carousel-bio-briquettes-1920.jpg" alt="Gaurikrit Bio-Briquettes — A Futureline product direction, not yet in production." width="1920" height="1080" loading="lazy" decoding="async" />
            {"\n            "}
          </picture>
          {"\n          "}
        </figure>
        {"\n\n          "}
        <div className="family__head">
          {"\n            "}
          <span className="family__num" aria-hidden="true">
            03
          </span>
          {"\n            "}
          <h3 className="family__name">
            Bio-Briquettes
          </h3>
          {"\n          "}
        </div>
        {"\n          "}
        <p className="family__line">
          A bio-based fuel material direction.
        </p>
        {"\n          "}
        <p className="family__desc">
          Biomass-based fuel briquettes — a Futureline product direction exploring how natural material streams could serve fuel applications. Not yet in production.
        </p>
        {"\n          "}
        <p className="family__meta">
          {"\n                        "}
          <span className="family__status family__status--futureline" title="Futureline product — not yet in production">
            {"\n              Futureline · Not yet in production            "}
          </span>
          {"\n          "}
        </p>
        {"\n          "}
        <ul className="family__themes">
          {"\n                          "}
          <li>
            Bio-based fuel material
          </li>
          {"\n                          "}
          <li>
            Biomass applications
          </li>
          {"\n                          "}
          <li>
            Fuel-material direction
          </li>
          {"\n                      "}
        </ul>
        {"\n          "}
        <a className="family__cta" href="/products/#bio-briquettes">
          {"\n            Explore Bio-Briquettes "}
          <span aria-hidden="true">
            →
          </span>
          {"\n          "}
        </a>
        {"\n        "}
      </article>
      {"\n              "}
      <article className="family" id="family-utility-products">
        {"\n                    "}
        <figure className="family__media family__media--photo">
          {"\n            "}
          <picture>
            {"\n              "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.avif 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.avif 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.avif 1280w, /assets/images/ecosystem/carousel-eco-utility-products-1920.avif 1920w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.webp 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.webp 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.webp 1280w, /assets/images/ecosystem/carousel-eco-utility-products-1920.webp 1920w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n              "}
            <img src="/assets/images/ecosystem/carousel-eco-utility-products-1920.jpg" alt="Gaurikrit Eco Utility Products — A Futureline product direction, not yet in production." width="1920" height="1080" loading="lazy" decoding="async" />
            {"\n            "}
          </picture>
          {"\n          "}
        </figure>
        {"\n\n          "}
        <div className="family__head">
          {"\n            "}
          <span className="family__num" aria-hidden="true">
            04
          </span>
          {"\n            "}
          <h3 className="family__name">
            Eco Utility Products
          </h3>
          {"\n          "}
        </div>
        {"\n          "}
        <p className="family__line">
          A natural-material utility direction.
        </p>
        {"\n          "}
        <p className="family__desc">
          Practical daily-use products from naturally derived materials — a Futureline product direction for homes, gardens and everyday routines. Not yet in production.
        </p>
        {"\n          "}
        <p className="family__meta">
          {"\n                        "}
          <span className="family__status family__status--futureline" title="Futureline product — not yet in production">
            {"\n              Futureline · Not yet in production            "}
          </span>
          {"\n          "}
        </p>
        {"\n          "}
        <ul className="family__themes">
          {"\n                          "}
          <li>
            Natural-material utility direction
          </li>
          {"\n                          "}
          <li>
            Moulded material forms
          </li>
          {"\n                          "}
          <li>
            Everyday-use applications
          </li>
          {"\n                      "}
        </ul>
        {"\n          "}
        <a className="family__cta" href="/products/#utility-products">
          {"\n            Explore Eco Utility Products "}
          <span aria-hidden="true">
            →
          </span>
          {"\n          "}
        </a>
        {"\n        "}
      </article>
      {"\n          "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     03. FROM WASTE TO RESOURCE — the Gaurikrit story (§15–16)
     ============================================================ */}
{"\n"}
<section className="section section--paper resource-section" aria-labelledby="resource-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="resource-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        The Gaurikrit Story
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="resource-title">
        From Waste to Resource
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Traditional India has long recognised cow dung as a useful material.\n        Gaurikrit's direction is to carry that resource into practical\n        contemporary applications — from naturally derived material to products\n        for walls, energy and everyday use.\n      "}
      </p>
      {"\n      "}
      <div className="resource-mission" data-reveal="">
        {"\n        "}
        <span className="resource-mission__label">
          Our Mission
        </span>
        {"\n        "}
        <p className="resource-mission__text">
          {"\n          Transforming Cow Dung into Innovative Solutions for Sustainable Living.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="resource-steps" data-reveal-stagger="">
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            {/* V81: client — "this image needs to be change": Stage 01 now uses
                 the client-supplied Cow-Dung pile-1 photograph (rawmat-tree). */}
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/rawmat-tree-640.avif 640w, /assets/images/ecosystem/rawmat-tree-960.avif 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/rawmat-tree-640.webp 640w, /assets/images/ecosystem/rawmat-tree-960.webp 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img src="/assets/images/ecosystem/rawmat-tree-960.jpg" alt="A cow-dung pile at a rural homestead with a Gir cow nearby — the natural material starting point for every Gaurikrit direction" width="960" height="960" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Stage 01
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Cow Dung
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            {"\n            A natural material long valued in traditional Indian homes — the shared starting point for every Gaurikrit direction.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/flow-processing-640.avif 640w, /assets/images/ecosystem/flow-processing-960.avif 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/flow-processing-640.webp 640w, /assets/images/ecosystem/flow-processing-960.webp 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img src="/assets/images/ecosystem/flow-processing-960.jpg" alt="Conceptual visual of natural-waste processing — biomass handling and material development" width="960" height="960" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Stage 02
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Processing & Innovation
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            {"\n            The resource is studied, processed and developed into useful working materials — from coatings to fuel formats.\n          "}
          </p>
          {"\n          "}
          <p className="resource-step__qualifier">
            Processing & Innovation stage.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure resource-step__figure--poster" aria-label="Gaurikrit biodegradable product showcase">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/flow-portfolio-640.avif 640w, /assets/images/ecosystem/flow-portfolio-960.avif 960w, /assets/images/ecosystem/flow-portfolio-1254.avif 1254w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/flow-portfolio-640.webp 640w, /assets/images/ecosystem/flow-portfolio-960.webp 960w, /assets/images/ecosystem/flow-portfolio-1254.webp 1254w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img src="/assets/images/ecosystem/flow-portfolio-960.jpg" alt="Gaurikrit Biodegradable Product Showcase — Prakritik Paint and dhoop cups shown as " width="1254" height="1254" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Stage 03
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Product Portfolio
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            {"\n            Four solutions from one resource: Eco-Paints, Cow-Dung Logs, Bio-Briquettes and Eco Utility Products.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="resource-step">
        {"\n        "}
        <figure className="resource-step__figure">
          {"\n          "}
          <picture>
            {"\n            "}
            <source type="image/avif" srcSet="/assets/images/ecosystem/flow-impact-640.avif 640w, /assets/images/ecosystem/flow-impact-960.avif 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <source type="image/webp" srcSet="/assets/images/ecosystem/flow-impact-640.webp 640w, /assets/images/ecosystem/flow-impact-960.webp 960w" sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            {"\n            "}
            <img src="/assets/images/ecosystem/flow-impact-960.jpg" alt="Earth encircled by a leaf recycling symbol — a circular-economy direction" width="960" height="960" loading="lazy" decoding="async" />
            {"\n          "}
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="resource-step__caption">
          {"\n          "}
          <span className="resource-step__kicker">
            Stage 04
          </span>
          {"\n          "}
          <h3 className="resource-step__title">
            Environmental Impact
          </h3>
          {"\n          "}
          <p className="resource-step__desc">
            {"\n            Products that carry natural material back into everyday use — building a circular-economy direction for the future.\n          "}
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
{"\n\n\n"}
{/* ============================================================
     04. A CIRCULAR MATERIAL DIRECTION — compact cycle summary
     V22: the homepage four-stage flow above is now the main visual
     narrative. This section is a brief closing statement + link to the
     full seven-stage model on /sustainability/ (kept intact there) —
     removing the duplicated timeline without losing substance.
     ============================================================ */}
{"\n"}
<section className="section section--paper circular-section" aria-labelledby="circular-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="circular-section__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        The Circular Model
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="circular-title">
        A Circular Material Direction
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        The stages above repeat as one continuous cycle: the resource enters,\n        is developed, becomes useful products — and further material\n        opportunities keep the cycle going.\n      "}
      </p>
      {"\n      "}
      <p className="circular-section__cta" style={{"marginTop": "1.25rem"} as React.CSSProperties}>
        {"\n        "}
        <a className="btn btn--outline" href="/sustainability/#circular-economy">
          {"Explore the Full Circular Model "}
          <span aria-hidden="true">
            →
          </span>
        </a>
        {"\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     07. VISION + MISSION — strong Forest section (§26)
     ============================================================ */}
{"\n"}
<section className="section section--forest vision-mission" aria-labelledby="vision-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="vision-mission__grid">
      {"\n      "}
      <div className="vision-mission__col">
        {"\n        "}
        <span className="vision-mission__eyebrow">
          Vision
        </span>
        {"\n        "}
        <h2 className="vision-mission__title" id="vision-title">
          A circular-economy company in the making
        </h2>
        {"\n        "}
        <p className="vision-mission__text">
          {"\n          To become a leading circular-economy company transforming natural and agricultural resources into sustainable products for homes, industries and communities.        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="vision-mission__col vision-mission__col--mission">
        {"\n        "}
        <span className="vision-mission__eyebrow">
          Mission
        </span>
        {"\n        "}
        <h2 className="vision-mission__title">
          Practical alternatives, responsibly made
        </h2>
        {"\n        "}
        <p className="vision-mission__text">
          {"\n          To develop practical, accessible and environmentally responsible\n          material solutions — and to evaluate every direction for its\n          environmental responsibility.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <p className="brand-close__tagline">
      Redefining Resources. Regenerating the Future.
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     08. PARTNERSHIP CTA (§27)
     ============================================================ */}
{"\n"}
<section className="section section--paper partnership" aria-labelledby="partnership-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="partnership__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Partnership
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="partnership-title">
        Let's Build a Greener Future Together
      </h2>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="partner-strip" data-reveal="">
      {"\n      "}
      <ul className="partner-strip__list">
        {"\n                  "}
        <li className="partner-strip__item">
          Distributors
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Dealers
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Architects
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Contractors
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Institutions
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Industries
        </li>
        {"\n                  "}
        <li className="partner-strip__item">
          Sustainability Partners
        </li>
        {"\n              "}
      </ul>
      {"\n      "}
      <div className="partner-strip__ctas">
        {"\n        "}
        <a className="btn btn--primary" href="/contact/">
          Become a Partner
        </a>
        {"\n        "}
        <a className="btn btn--secondary" href="/contact/">
          Request Product Information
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
