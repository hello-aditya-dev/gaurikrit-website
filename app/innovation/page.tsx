/**
 * /innovation/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.innovation} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  .innov-hero { background: var(--forest); color: var(--paper); padding-top: calc(var(--header-h) + 2rem); padding-bottom: 2rem; }\n  .innov-hero__grid { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; grid-template-columns: minmax(0, 1fr); }\n  @media (min-width: 1024px) { .innov-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }\n  .innov-hero__eyebrow { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--haldi); margin-bottom: 0.5rem; }\n  .innov-hero__eyebrow::before { content: \"\"; width: 2rem; height: 1px; background: var(--haldi); }\n  .innov-hero__title { font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; text-wrap: balance; color: var(--paper); } /* V103: one hero-title ladder site-wide */\n  .innov-hero__lead { /* V105: synced scale; rhythm comes from the hero grid gap */ font-size: clamp(1rem, 2vw, 1.125rem); line-height: 1.6; color: var(--paper); opacity: 0.85; max-width: 36rem; }\n  .innov-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; }\n  .innov-hero__composition { margin: 0; position: relative; overflow: hidden; border-radius: 0.25rem; aspect-ratio: 8 / 5; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3); }\n  .innov-hero__composition img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  .innov-hero__caption { margin-top: 0.875rem; font-size: 0.6875rem; color: var(--paper); opacity: 0.6; letter-spacing: 0.02em; line-height: 1.5; font-style: italic; }\n  .innov-focus { padding-block: var(--section-y); }\n  .innov-focus__head { max-width: 48rem; margin-bottom: 3rem; }\n  .innov-focus__grid { display: grid; gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 0.25rem; overflow: hidden; }\n  @media (min-width: 768px) { .innov-focus__grid { grid-template-columns: repeat(2, 1fr); } }\n  @media (min-width: 1024px) { .innov-focus__grid { grid-template-columns: repeat(6, 1fr); } .innov-focus__item:nth-child(-n+3) { grid-column: span 2; } .innov-focus__item:nth-child(4) { grid-column: 2 / span 2; } .innov-focus__item:nth-child(5) { grid-column: span 2; } }\n  .innov-focus__item { background: var(--paper); padding: clamp(1.75rem, 3vw, 2.5rem); display: flex; flex-direction: column; gap: 0.75rem; transition: background-color var(--dur) var(--ease); }\n  .innov-focus__item:hover { background: var(--paper-warm); }\n  .innov-focus__num { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 3.75rem); font-weight: 700; color: var(--haldi); line-height: 1; letter-spacing: -0.03em; }\n  .innov-focus__name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.5rem); font-weight: 700; color: var(--primary); letter-spacing: -0.01em; line-height: 1.2; }\n  .innov-focus__desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }\n  .innov-focus__disclaimer { margin-top: 2rem; padding: 1rem 1.25rem; background: color-mix(in srgb, var(--haldi) 8%, transparent); border-left: 3px solid var(--haldi); border-radius: 0 0.1875rem 0.1875rem 0; font-size: 0.8125rem; color: var(--fg-muted); line-height: 1.5; }\n  .innov-method { background: var(--limewash); padding-block: var(--section-y); }\n  .innov-method__head { max-width: 48rem; margin-bottom: 3rem; }\n  .innov-method__grid { display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); grid-template-columns: minmax(0, 1fr); }\n  @media (min-width: 768px) { .innov-method__grid { grid-template-columns: repeat(2, 1fr); } }\n  @media (min-width: 1024px) { .innov-method__grid { grid-template-columns: repeat(4, 1fr); } }\n  .innov-method__item { position: relative; padding-top: 2rem; border-top: 2px solid var(--haldi); }\n  .innov-method__num { position: absolute; top: -0.75rem; left: 0; font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em; color: var(--haldi); background: var(--limewash); padding-right: 0.5rem; }\n  .innov-method__name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.375rem); font-weight: 700; color: var(--primary); margin-bottom: 0.5rem; letter-spacing: -0.01em; line-height: 1.2; }\n  .innov-method__desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }\n  .innov-documented { padding-block: var(--section-y); }\n  .innov-documented__grid { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; grid-template-columns: minmax(0, 1fr); }\n  @media (min-width: 1024px) { .innov-documented__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }\n  .innov-documented__label { display: inline-block; font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--forest); background: color-mix(in srgb, var(--forest) 8%, transparent); padding: 0.3125rem 0.75rem; border-radius: 0.1875rem; margin-bottom: 1rem; }\n  .innov-documented__title { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 700; letter-spacing: -0.01em; line-height: 1.2; margin-bottom: 1rem; text-wrap: balance; }\n  .innov-documented__body { font-size: 1rem; line-height: 1.7; color: var(--fg); max-width: 36rem; margin-bottom: 1.5rem; }\n  .innov-documented__links { display: flex; flex-wrap: wrap; gap: 0.75rem; }\n  .innov-documented__image { position: relative; overflow: hidden; border-radius: 0.25rem; box-shadow: 0 4px 20px rgba(16, 47, 32, 0.1); }\n  .innov-documented__image img { width: 100%; height: auto; display: block; }\n  .innov-exploratory { background: var(--paper-warm); padding-block: var(--section-y); }\n  .innov-exploratory__head { max-width: 48rem; margin-bottom: 2.5rem; }\n  .innov-exploratory__cards { display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); grid-template-columns: minmax(0, 1fr); }\n  @media (min-width: 768px) { .innov-exploratory__cards { grid-template-columns: repeat(2, 1fr); } }\n  .innov-exploratory__card { background: var(--paper); border-radius: 0.25rem; overflow: hidden; box-shadow: 0 2px 12px rgba(16, 47, 32, 0.06); display: flex; flex-direction: column; }\n  .innov-exploratory__card-figure { aspect-ratio: 16 / 9; overflow: hidden; background: var(--paper-warm); }\n  .innov-exploratory__card-figure img { width: 100%; height: 100%; object-fit: contain; display: block; }\n  .innov-exploratory__card-body { padding: clamp(1.25rem, 2vw, 1.75rem); display: flex; flex-direction: column; gap: 0.75rem; }\n  .innov-exploratory__card-name { font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.375rem); font-weight: 700; color: var(--primary); letter-spacing: -0.01em; }\n  .innov-exploratory__card-desc { font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); }\n  .innov-exploratory__card-status { font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--forest); background: color-mix(in srgb, var(--haldi) 10%, transparent); padding: 0.25rem 0.625rem; border-radius: 0.1875rem; width: fit-content; border: 1px solid color-mix(in srgb, var(--haldi) 30%, transparent); }\n  .innov-cta { background: var(--forest-deep); color: var(--paper); padding-block: var(--section-y); text-align: center; }\n  .innov-cta__eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--haldi); margin-bottom: 1rem; }\n  .innov-cta__title { font-family: var(--font-display); font-size: clamp(1.75rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.15; margin-bottom: 1rem; text-wrap: balance; color: var(--paper); }\n  .innov-cta__sub { font-size: 1.0625rem; line-height: 1.6; color: var(--paper); opacity: 0.8; max-width: 36rem; margin: 0 auto 2rem; }\n  .innov-cta__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }\n" }} />
{"\n\n"}
<section className="innov-hero" aria-labelledby="innov-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <nav className="breadcrumb" aria-label="Breadcrumb" style={{"marginBottom": "1.5rem"} as React.CSSProperties}>
      {"\n      "}
      <a href="/" style={{"color": "var(--paper)", "opacity": "0.6"} as React.CSSProperties}>
        Home
      </a>
      {"\n      "}
      <span style={{"color": "var(--paper)", "opacity": "0.4"} as React.CSSProperties}>
        ›
      </span>
      {"\n      "}
      <span style={{"color": "var(--paper)"} as React.CSSProperties}>
        Innovation
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="innov-hero__grid" data-hero-enter="">
      {"\n      "}
      <div className="innov-hero__stack">
        {"\n        "}
        <span className="innov-hero__eyebrow">
          Research & Innovation
        </span>
        {"\n        "}
        <h1 className="innov-hero__title" id="innov-title">
          Where Tradition Meets Technology
        </h1>
        {"\n        "}
        <p className="innov-hero__lead">
          {"\n          Gaurikrit’s research direction explores how a natural material\n          understood by tradition can be developed with contemporary methods —\n          into coatings, fuels, composites and building materials.\n        "}
        </p>
        {"\n        "}
        <div className="innov-hero__ctas">
          {"\n          "}
          <a className="btn btn--primary" href="#focus-areas">
            The Five Focus Areas
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/sustainability/">
            Sustainability
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="innov-hero__composition">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/innovation-material-study-640.webp 640w, /assets/images/ecosystem/innovation-material-study-960.webp 960w, /assets/images/ecosystem/innovation-material-study-1280.webp 1280w, /assets/images/ecosystem/innovation-material-study-1536.webp 1536w" sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/innovation-material-study-1280.jpg" alt="Illustrative still-life of straw, compressed organic-fibre forms and a mineral-textured surface, exploring natural materials and contemporary applications" width="1536" height="960" loading="eager" fetchPriority="high" decoding="async" />
          {"\n        "}
        </picture>
        {"\n      "}
      </figure>
      {"\n    "}
    </div>
    {"\n    "}
    <p className="innov-hero__caption">
      {"\n      Illustrative material study — an editorial visual, not a photograph of Gaurikrit products, a production line or an operational facility.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
<section className="section section--paper innov-focus" id="focus-areas" aria-labelledby="focus-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="innov-focus__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Focus Areas
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="focus-title">
        Five directions under exploration
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        These are research directions — not proven accomplishments, patents or facilities.\n        Each explores how a natural material could serve a contemporary application.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="innov-focus__grid" data-reveal-stagger="">
      {"\n        "}
      <div className="innov-focus__item">
        {"\n          "}
        <span className="innov-focus__num" aria-hidden="true">
          01
        </span>
        {"\n          "}
        <h3 className="innov-focus__name">
          Natural Coatings
        </h3>
        {"\n          "}
        <p className="innov-focus__desc">
          Wall coatings and finishes from naturally derived materials.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-focus__item">
        {"\n          "}
        <span className="innov-focus__num" aria-hidden="true">
          02
        </span>
        {"\n          "}
        <h3 className="innov-focus__name">
          Biomass Energy
        </h3>
        {"\n          "}
        <p className="innov-focus__desc">
          Fuel directions from natural biomass material streams.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-focus__item">
        {"\n          "}
        <span className="innov-focus__num" aria-hidden="true">
          03
        </span>
        {"\n          "}
        <h3 className="innov-focus__name">
          Bio-Composites
        </h3>
        {"\n          "}
        <p className="innov-focus__desc">
          Composite materials that carry natural fibres and minerals.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-focus__item">
        {"\n          "}
        <span className="innov-focus__num" aria-hidden="true">
          04
        </span>
        {"\n          "}
        <h3 className="innov-focus__name">
          Carbon Reduction Technologies
        </h3>
        {"\n          "}
        <p className="innov-focus__desc">
          Approaches that reduce reliance on fossil-based alternatives.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-focus__item">
        {"\n          "}
        <span className="innov-focus__num" aria-hidden="true">
          05
        </span>
        {"\n          "}
        <h3 className="innov-focus__name">
          Sustainable Building Materials
        </h3>
        {"\n          "}
        <p className="innov-focus__desc">
          Construction materials from renewable natural resources.
        </p>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
    {"\n    "}
    <p className="innov-focus__disclaimer" data-reveal="">
      {"\n      These focus areas represent research directions only. They are not presented as\n      proven accomplishments, completed research, operational capabilities or\n      commercially available products unless separately documented.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
<section className="innov-method" id="method" aria-labelledby="method-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="innov-method__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        How we explore
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="method-title">
        Material-first, application-led
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Four principles guide how Gaurikrit approaches each research direction.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="innov-method__grid" data-reveal-stagger="">
      {"\n        "}
      <div className="innov-method__item">
        {"\n          "}
        <span className="innov-method__num" aria-hidden="true">
          01
        </span>
        {"\n          "}
        <h3 className="innov-method__name">
          Material-first
        </h3>
        {"\n          "}
        <p className="innov-method__desc">
          Each direction begins with a natural material and its properties, not a market template.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-method__item">
        {"\n          "}
        <span className="innov-method__num" aria-hidden="true">
          02
        </span>
        {"\n          "}
        <h3 className="innov-method__name">
          Application-led
        </h3>
        {"\n          "}
        <p className="innov-method__desc">
          Research is guided by real applications — walls, fuel, ritual and daily use.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-method__item">
        {"\n          "}
        <span className="innov-method__num" aria-hidden="true">
          03
        </span>
        {"\n          "}
        <h3 className="innov-method__name">
          Tradition-aware
        </h3>
        {"\n          "}
        <p className="innov-method__desc">
          Indian material traditions inform where technologies should serve, not erase.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="innov-method__item">
        {"\n          "}
        <span className="innov-method__num" aria-hidden="true">
          04
        </span>
        {"\n          "}
        <h3 className="innov-method__name">
          Verified before published
        </h3>
        {"\n          "}
        <p className="innov-method__desc">
          Directions are shared as directions. Results are shared only once verified.
        </p>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
<section className="section section--paper innov-documented" id="documented" aria-labelledby="doc-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="innov-documented__grid" data-reveal="">
      {"\n      "}
      <div>
        {"\n        "}
        <span className="innov-documented__label">
          Documented product family
        </span>
        {"\n        "}
        <h2 className="innov-documented__title" id="doc-title">
          Eco-Paints — where the direction became products
        </h2>
        {"\n        "}
        <p className="innov-documented__body">
          {"\n          The natural-coatings focus is the most developed: Prakritik Distemper\n          and Prakritik Emulsion are documented, specified products with real\n          client photography — the reference point for how a research\n          direction becomes a Gaurikrit family.\n        "}
        </p>
        {"\n        "}
        <div className="innov-documented__links">
          {"\n          "}
          <a className="btn btn--primary" href="/products/prakritik-distemper/">
            Distemper Paint
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/products/prakritik-emulsion/">
            Emulsion Paint
          </a>
          {"\n          "}
          <a className="btn btn--outline" href="/products/#eco-paints">
            Explore Eco-Paints
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="innov-documented__image">
        {"\n        "}
        <picture>
          <source type="image/avif" srcSet="/assets/images/ecosystem/eco-paints-pair-640.avif 640w, /assets/images/ecosystem/eco-paints-pair-960.avif 960w, /assets/images/ecosystem/eco-paints-pair-1280.avif 1280w, /assets/images/ecosystem/eco-paints-pair-1920.avif 1920w" sizes="(min-width: 1024px) 55vw, calc(100vw - 2.5rem)" />
          <source type="image/webp" srcSet="/assets/images/ecosystem/eco-paints-pair-640.webp 640w, /assets/images/ecosystem/eco-paints-pair-960.webp 960w, /assets/images/ecosystem/eco-paints-pair-1280.webp 1280w, /assets/images/ecosystem/eco-paints-pair-1920.webp 1920w" sizes="(min-width: 1024px) 55vw, calc(100vw - 2.5rem)" />
          <img src="/assets/images/ecosystem/eco-paints-pair-1280.jpg" alt="Prakritik Distemper and Emulsion paint packs — the documented Eco-Paints product family" width="1280" height="800" loading="lazy" decoding="async" />
        </picture>
        {"\n        "}
        <figcaption style={{"padding": "0.75rem 1.25rem", "fontSize": "0.75rem", "color": "var(--fg-muted)", "borderTop": "1px solid var(--border)", "fontStyle": "italic"} as React.CSSProperties}>
          {"\n          Prakritik Distemper and Emulsion — the documented Eco-Paints family.\n        "}
        </figcaption>
        {"\n      "}
      </figure>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
<section className="innov-exploratory" id="exploratory" aria-labelledby="expl-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="innov-exploratory__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Futureline
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="expl-title">
        Futureline directions — not yet in production
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Beyond the documented Eco-Paints family, Gaurikrit explores additional\n        product directions. These are Futureline directions — not yet in production.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div className="innov-exploratory__cards" data-reveal-stagger="">
      {"\n      "}
      <article className="innov-exploratory__card">
        {"\n        "}
        <figure className="innov-exploratory__card-figure">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.avif 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.avif 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.avif 1280w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-bio-briquettes-640.webp 640w, /assets/images/ecosystem/carousel-bio-briquettes-960.webp 960w, /assets/images/ecosystem/carousel-bio-briquettes-1280.webp 1280w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/carousel-bio-briquettes-1280.jpg" alt="Gaurikrit Bio-Briquettes —  for a Futureline biomass fuel direction, not yet in production" width="1920" height="1080" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="innov-exploratory__card-body">
          {"\n          "}
          <span className="innov-exploratory__card-status">
            Futureline · Not yet in production
          </span>
          {"\n          "}
          <h3 className="innov-exploratory__card-name">
            Bio-Briquettes
          </h3>
          {"\n          "}
          <p className="innov-exploratory__card-desc">
            {"\n            A biomass-based fuel direction exploring how natural material streams\n            could serve fuel applications. Not yet in production.\n          "}
          </p>
          {"\n          "}
          <a className="btn btn--outline" href="/products/#bio-briquettes">
            Explore the direction
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </article>
      {"\n      "}
      <article className="innov-exploratory__card">
        {"\n        "}
        <figure className="innov-exploratory__card-figure">
          {"\n          "}
          <picture>
            <source type="image/avif" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.avif 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.avif 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.avif 1280w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <source type="image/webp" srcSet="/assets/images/ecosystem/carousel-eco-utility-products-640.webp 640w, /assets/images/ecosystem/carousel-eco-utility-products-960.webp 960w, /assets/images/ecosystem/carousel-eco-utility-products-1280.webp 1280w" sizes="(min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <img src="/assets/images/ecosystem/carousel-eco-utility-products-1280.jpg" alt="Gaurikrit Eco Utility Products —  for a Futureline utility products direction, not yet in production" width="1920" height="1080" loading="lazy" decoding="async" />
          </picture>
          {"\n        "}
        </figure>
        {"\n        "}
        <div className="innov-exploratory__card-body">
          {"\n          "}
          <span className="innov-exploratory__card-status">
            Futureline · Not yet in production
          </span>
          {"\n          "}
          <h3 className="innov-exploratory__card-name">
            Eco Utility Products
          </h3>
          {"\n          "}
          <p className="innov-exploratory__card-desc">
            {"\n            Practical daily-use products from naturally derived materials —\n            a plastic-reducing direction for homes, gardens and everyday routines.\n            Not yet in production.\n          "}
          </p>
          {"\n          "}
          <a className="btn btn--outline" href="/products/#utility-products">
            Explore the direction
          </a>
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
<section className="innov-cta" aria-labelledby="collab-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div data-reveal="">
      {"\n      "}
      <span className="innov-cta__eyebrow">
        Collaboration
      </span>
      {"\n      "}
      <h2 className="innov-cta__title" id="collab-title">
        Discuss a Collaboration
      </h2>
      {"\n      "}
      <p className="innov-cta__sub">
        {"\n        Research programmes, institutions and sustainability partners —\n        talk to Gaurikrit about material directions and collaboration.\n      "}
      </p>
      {"\n      "}
      <div className="innov-cta__actions">
        {"\n        "}
        <a className="btn btn--primary" href="/contact/">
          Become a Partner
        </a>
        {"\n        "}
        <a className="btn btn--secondary" href="/contact/">
          Contact Gaurikrit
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
