/**
 * /about/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.about} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== STORY PAGE — premium editorial long-form ===== */\n  .story-page { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1rem; }\n  /* V87: client — \"too much space in this section, make it better\": the global\n     .story-hero rule adds padding-top: header-h + 2.25rem on desktop, but\n     .story-page already offsets for the fixed header — creating ~116px of\n     dead space between the breadcrumb and hero content. Override to 0\n     (scoped to .story-page .story-hero so sustainability, which uses\n     .story-hero as the section, is unaffected).\n     V89: client — hero layout improvement: the text lockup sat top-aligned\n     against the taller hero image (~145px dead zone under the subtitle).\n     Centre the lockup against the image; the V87 padding trims stay. */\n  .story-page .story-hero { padding-top: 0; padding-bottom: 0.75rem; align-items: center; }\n\n  .story-hero {\n    display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) {\n    /* V70: widen text column from 5fr to 7fr so hero title fits on 2 lines (PDF p9) */\n    .story-hero { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2.5rem, 5vw, 5rem); }\n  }\n  .story-hero__lockup { display: flex; flex-direction: column; gap: 0.375rem; }\n  /* V81: client — \"why too much space been left, marked as green\": the gap\n     between the opening quote and the hero title is trimmed. */\n  .story-hero__quote {\n    font-family: var(--font-display); font-size: clamp(1rem, 2vw, 1.25rem);\n    font-style: italic; color: var(--forest); line-height: 1.5;\n    border-left: 3px solid var(--haldi); padding-left: 1rem;\n    max-width: 36rem;\n  }\n  .story-hero__title {\n    font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3rem);\n    font-weight: 700; letter-spacing: -0.02em; line-height: 1.1;\n    text-wrap: balance; color: var(--primary);\n  }\n  .story-hero__subtitle {\n    font-size: clamp(1rem, 2vw, 1.25rem); color: var(--fg-muted);\n    line-height: 1.4; max-width: 36rem;\n  }\n  /* V89: hero CTAs — same device as the colours/sustainability heroes;\n     the lockup column ends with actions instead of dead space. */\n  .story-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }\n  .story-hero__image {\n    position: relative; aspect-ratio: 5 / 4; overflow: hidden;\n    border-radius: var(--r-panel); background: var(--paper-warm);\n    box-shadow: 0 4px 24px rgba(16, 47, 32, 0.12);\n  }\n  .story-hero__image img {\n    width: 100%; height: 100%; object-fit: cover; display: block;\n  }\n\n  /* ===== Story sections =====\n     V81 trimmed. V87: client — \"too much space in this section\": further\n     trim from clamp(1.75rem, 3.5vw, 3.25rem) to clamp(1.25rem, 2.5vw, 2rem). */\n  .story-section {\n    padding-block: clamp(1.25rem, 2.5vw, 2rem);\n  }\n  .story-section__inner {\n    max-width: 48rem; margin: 0 auto;\n  }\n  /* V68: opening narrative — widen to fill page width */\n  .story-section__inner--wide { max-width: 72rem; }\n  .story-section__inner--wide .story-section__body { max-width: none; }\n  /* V69: Section 5 — also widen to fill page width (override --forest 42rem cap) */\n  .story-section__inner--wide.story-section__inner--forest { max-width: 72rem; }\n  .story-section__num {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.2em;\n    text-transform: uppercase; color: var(--haldi); margin-bottom: 0.5rem;\n  }\n  .story-section__title {\n    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem);\n    font-weight: 700; letter-spacing: -0.01em; line-height: 1.2;\n    margin-bottom: 0.5rem; text-wrap: balance;\n  }\n  .story-section__body {\n    font-size: clamp(1rem, 1.5vw, 1.125rem); line-height: 1.75;\n    color: var(--fg); max-width: 42rem;\n  }\n  .story-section__body p { margin-bottom: 1rem; text-align: justify; hyphens: auto; }\n  .story-section__list { list-style: none; padding: 0; margin: 0 0 1rem 0; }\n  .story-section__list li { position: relative; padding-left: 1.5rem; margin-bottom: 0.625rem; text-align: justify; line-height: 1.6; }\n  .story-section__list li::before { content: ''; position: absolute; left: 0; top: 0.55em; width: 0.5rem; height: 0.5rem; border-radius: 50%; background: var(--haldi); }\n  .story-section__body--forest .story-section__list li::before { background: var(--haldi); }\n  .story-section__body p:last-child { margin-bottom: 0; }\n  .story-section__image {\n    margin-top: 1.25rem; position: relative; overflow: hidden;\n    border-radius: var(--r-panel); background: var(--paper-warm);\n    box-shadow: 0 2px 16px rgba(16, 47, 32, 0.08);\n  }\n  .story-section__image picture { display: block; }\n  .story-section__image img {\n  width: 100%; height: 100%; object-fit: cover; display: block;\n    width: 100%; height: auto; display: block;\n  }\n  .story-section__image--contain img {\n    object-fit: contain; max-height: 36rem;\n  }\n  .story-section__image figcaption {\n    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);\n    border-top: 1px solid var(--border); letter-spacing: 0.02em;\n    font-style: italic;\n  }\n\n  /* Alternating layouts for visual rhythm — V37: explicit grid order, no direction:rtl\n     V88: client — \"too much empty space in sections\": the tall square images\n     (1254x1254) in the wide 7fr column towered over the short 5fr text column\n     (e.g. Section 2: image 707px vs text 426px = ~281px dead zone). The text\n     column now takes the wide 7fr track and the image the 5fr track\n     (image side still alternates), and the copy centres vertically against\n     the image so no column shows a dead zone below it. */\n  .story-section--alt .story-section__inner {\n    max-width: none; display: grid; gap: clamp(1.25rem, 3vw, 2.5rem); align-items: center;\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 1024px) {\n    .story-section--alt .story-section__inner {\n      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);\n    }\n    .story-section--alt-reverse .story-section__inner {\n      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\n    }\n  }\n  /* Mobile: copy first, image second for ALL sections (predictable reading order) */\n  .story-section--alt .story-section__copy { order: 1; }\n  .story-section--alt .story-section__image { order: 2; margin-top: 0; }\n  /* Desktop: reverse sections swap copy/image via grid order, not direction */\n  @media (min-width: 1024px) {\n    .story-section--alt-reverse .story-section__copy { order: 2; }\n    .story-section--alt-reverse .story-section__image { order: 1; margin-top: 0; }\n  }\n  /* V71: re-enabled display:contents layout for full-width section headings (PDF p11)\n     Heading + num span full page width; body + image side-by-side below.\n     Safe now that V66 uses portrait/square images (no landscape gap issue).\n     V71b: explicit grid-row: 3 on body+image — fixes sparse auto-placement bug\n     that put body and image in different rows. */\n  .story-section--alt .story-section__copy { display: contents; }\n  .story-section--alt .story-section__num,\n  .story-section--alt .story-section__title,\n  .story-section--alt .concept-qualifier { grid-column: 1 / -1; }\n  .story-section--alt .story-section__title { max-width: none; }\n  /* V78: the 2-column body/image placement is DESKTOP-ONLY. At mobile the\n     1-column grid must let body + image stack naturally — the previous\n     unconditional grid-column:2 on the image forced an implicit 0px track\n     that collapsed the text column to ~0 width. */\n  @media (min-width: 1024px) {\n    .story-section--alt .story-section__body { grid-column: 1; grid-row: 3; max-width: none; }\n    .story-section--alt .story-section__image { grid-column: 2; grid-row: 3; margin-top: 0; }\n    .story-section--alt-reverse .story-section__body { grid-column: 2; }\n    .story-section--alt-reverse .story-section__image { grid-column: 1; }\n  }\n\n  /* V71: highlighted closing line for story paragraphs (PDF p11) */\n  .story-section__body > p.story-section__closing {\n    font-weight: 600;\n    color: var(--forest);\n    background: color-mix(in srgb, var(--haldi) 8%, transparent);\n    border-left: 3px solid var(--haldi);\n    padding: 0.75rem 1rem;\n    margin-top: 1rem;\n    border-radius: 0.25rem;\n  }\n  .story-section__body--forest > p.story-section__closing {\n    color: var(--paper);\n    /* V81: client — \"this is the closing statement to highlighted\": the\n       forest-ground closing must read as a clearly highlighted block. */\n    background: color-mix(in srgb, var(--haldi) 28%, transparent);\n    border-left-color: var(--haldi);\n    font-size: 1.0625em;\n    padding: 1rem 1.25rem;\n  }\n  /* V94: client (2026-12-08) — remove the highlight from the Section 5\n     closing line (\"Not merely by manufacturing…\"): keep the closing\n     weight and paper colour, drop the background box and the bar. */\n  .story-section__body--forest > p.story-section__closing--plain {\n    background: none;\n    border-left: 0;\n    padding: 0;\n  }\n\n  /* V81: client — \"no need to justify this\": the defining statement is\n     centered, never justified (the global p rule was winning over the\n     container's center). */\n  .story-closing__statement { text-align: center; hyphens: none; }\n\n  /* Forest section scoped classes (V38: explicit contrast — no opacity dimming) */\n  .story-section__inner--forest { color: var(--paper); max-width: 42rem; margin-inline: auto; }\n  .story-section__num--forest { color: var(--haldi); }\n  .story-section__title--forest { color: var(--paper); }\n  .story-section__body--forest { color: var(--paper); }\n  .story-section__body--forest p { color: var(--paper); }\n  .story-section__body--forest strong,\n  .story-section__body--forest em { color: var(--paper); }\n  .story-section__sequence {\n    text-align: center; font-weight: 600; font-size: 1.125em; line-height: 1.6;\n    color: var(--paper); padding: 1rem 0;\n    border-top: 1px solid color-mix(in srgb, var(--paper) 20%, transparent);\n    border-bottom: 1px solid color-mix(in srgb, var(--paper) 20%, transparent);\n  }\n  @media (max-width: 768px) {\n    .story-section__sequence { font-size: 0.875em; line-height: 1.8; }\n  }\n\n  /* Closing statement — V88: padding trimmed with the rest of the page\n     (client: \"too much empty space in sections\"). */\n  .story-closing {\n    padding-block: clamp(2rem, 4vw, 3rem); text-align: center;\n  }\n  .story-closing__intro {\n    text-align: center; font-size: clamp(0.875rem, 1.5vw, 1rem);\n    color: var(--fg-muted); letter-spacing: 0.1em; text-transform: uppercase;\n    margin-bottom: 1rem;\n  }\n  .story-closing__statement {\n    font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.5rem);\n    font-weight: 700; font-style: italic; line-height: 1.35;\n    color: var(--forest); max-width: 42rem; margin: 0 auto;\n    text-wrap: balance;\n    padding: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 3vw, 3rem);\n    background: color-mix(in srgb, var(--haldi) 8%, var(--paper));\n    border-left: 3px solid var(--haldi);\n    border-radius: var(--r-card);\n  }\n  .story-closing__divider {\n    width: 3rem; height: 2px; background: var(--haldi);\n    margin: 1.5rem auto;\n  }\n\n  /* V88: the company ledger kept the full global section rhythm\n     (--section-y ≈ 112px at desktop) — trimmed to match the story\n     sections' tightened rhythm. Scoped to this page. */\n  .company-plate-section { padding-block: clamp(2rem, 4vw, 3rem); }\n\n  /* Concept-visual qualifier */\n  .concept-qualifier {\n    display: inline-block; font-size: 0.6875rem; font-weight: 600;\n    letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-muted);\n    background: color-mix(in srgb, var(--haldi) 10%, transparent);\n    padding: 0.25rem 0.625rem; border-radius: 0.1875rem; margin-bottom: 1rem;\n    border: 1px solid color-mix(in srgb, var(--haldi) 30%, transparent);\n  }\n\n  /* Product status inline */\n  .product-status-inline {\n    font-size: 0.75rem; font-weight: 600; color: var(--forest);\n    background: color-mix(in srgb, var(--haldi) 12%, transparent);\n    padding: 0.125rem 0.5rem; border-radius: 0.1875rem;\n    white-space: nowrap;\n  }\n" }} />
{"\n\n"}
{/* ============================================================
     STORY HERO — Opening
     ============================================================ */}
{"\n"}
<section className="story-page bg-limewash" aria-labelledby="story-hero-title">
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
        Our Story
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="story-hero" data-reveal="">
      {"\n      "}
      <div className="story-hero__lockup">
        {"\n        "}
        <p className="story-hero__quote">
          {"\n          “The cow that nourished us for years should never lose her worth when she stops giving milk”\n        "}
        </p>
        {"\n        "}
        <h1 className="story-hero__title" id="story-hero-title">
          When Reverence
          <br />
          Becomes Responsibility
        </h1>
        {"\n        "}
        <p className="story-hero__subtitle">
          A Story of Compassion, Circularity & a Sustainable India
        </p>
        {"\n        "}
        <div className="story-hero__ctas">
          {"\n          "}
          <a className="btn btn--primary" href="/products/">
            Explore the Ecosystem
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/contact/">
            Talk to Us
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="story-hero__image">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/story-gir-cow-calf-640.avif 640w, /assets/images/ecosystem/story-gir-cow-calf-960.avif 960w, /assets/images/ecosystem/story-gir-cow-calf-1254.avif 1254w" sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/story-gir-cow-calf-640.webp 640w, /assets/images/ecosystem/story-gir-cow-calf-960.webp 960w, /assets/images/ecosystem/story-gir-cow-calf-1254.webp 1254w" sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/story-gir-cow-calf-960.jpg" alt="A Gir cow and calf at golden hour — the opening image of the Gaurikrit story" width="1254" height="1254" fetchPriority="high" decoding="async" />
          {"\n        "}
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
     Opening narrative — V68: widened to fill page width
     ============================================================ */}
{"\n"}
<section className="section section--paper story-section">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner story-section__inner--wide">
      {"\n      "}
      <div className="story-section__body">
        {"\n        "}
        <p>
          For centuries, we have worshipped the cow as a mother. But somewhere along the journey of modernization, we began to forget what it truly means to care for her.
        </p>
        {"\n        "}
        <p>
          {"In Indian civilization, the cow has never been merely an animal. She has been revered as "}
          <em>
            Gau Mata
          </em>
          {" — a symbol of nourishment, compassion, abundance. Deeply woven into our traditions, she has been associated with divine presence, agricultural prosperity, and the very foundation of rural life."}
        </p>
        {"\n        "}
        <p>
          She gave us so much. Yet today, we must ask ourselves one uncomfortable question:
        </p>
        {"\n        "}
        <p>
          <strong>
            What happens to Gau Mata when she can no longer give us milk?
          </strong>
        </p>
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
     Section 1 — Restoring the Dignity of Gau Mata
     ============================================================ */}
{"\n"}
<section className="section section--limewash story-section story-section--alt">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner">
      {"\n      "}
      <div className="story-section__copy">
        {"\n        "}
        <span className="story-section__num">
          Section 1
        </span>
        {"\n        "}
        <h2 className="story-section__title">
          Restoring the Dignity of Gau Mata
        </h2>
        {"\n        "}
        <div className="story-section__body">
          {"\n          "}
          <p>
            Across India, countless cows face abandonment when they grow old or stop producing milk.
          </p>
          {"\n          "}
          <p>
            For a farmer struggling with rising costs, maintaining a non-milking cow can become an economic burden. Fodder, shelter, veterinary care and daily maintenance continue, even when income from milk, stops.
          </p>
          {"\n          "}
          <p>
            And so, an animal once considered an essential part of the family may find herself wandering through crowded streets, searching for food among garbage, exposed to traffic, disease and neglect.
          </p>
          {"\n          "}
          <p>
            <em>
              How can an animal we worship, become an animal we abandon?
            </em>
          </p>
          {"\n          "}
          <p>
            We believe that reverence must be expressed not only through rituals and traditions, but through meaningful action.
          </p>
          {"\n          "}
          <p>
            A cow’s dignity should never depend on her ability to produce milk.
          </p>
          {"\n          "}
          <p className="story-section__closing">
            Her value must continue throughout her life.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="story-section__image">
        {"\n        "}
        {/* V95: client (2026-12-08) — "use this image": this figure now
             carries the client original "Golden-Hour Gir Cow and Calf"
             (1122x1402, 4:5 portrait; archived in the 2026-11-14 pack,
             byte-identical per ASSET_MANIFEST.csv). Ladder re-derived at
             the native aspect (640x800 / 864x1080, no crop, no upscaling);
             img dims updated. Replaces the V94 cattle-yard photo. */}
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/story-farmer-cow-14-640.avif 640w, /assets/images/ecosystem/story-farmer-cow-14-864.avif 864w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/story-farmer-cow-14-640.webp 640w, /assets/images/ecosystem/story-farmer-cow-14-864.webp 864w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/story-farmer-cow-14-864.jpg" alt="A Gir cow and her calf standing together in a village courtyard at golden hour — the bond at the heart of Gau Mata welfare" width="864" height="1080" loading="eager" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Golden hour with a Gir cow and her calf — the bond at the heart of Gau Mata welfare.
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
{/* ============================================================
     Section 2 — Giving Farmers a Reason to Care
     ============================================================ */}
{"\n"}
<section className="section section--paper story-section story-section--alt story-section--alt-reverse">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner">
      {"\n      "}
      <div className="story-section__copy">
        {"\n        "}
        <span className="story-section__num">
          Section 2
        </span>
        {"\n        "}
        <h2 className="story-section__title">
          Giving Farmers a Reason to Care — Turning Compassion into Livelihood
        </h2>
        {"\n        "}
        <div className="story-section__body">
          {"\n          "}
          <p>
            Through modern innovation, GAURIKRIT® transforms natural resources into sustainable products — including cow-dung logs, bio-briquettes, eco-friendly paints, and biodegradable utility products.
          </p>
          {"\n          "}
          <p>
            Our biomass fuel solutions aim to reduce dependence on conventional firewood, help protect trees, and promote responsible energy alternatives.
          </p>
          {"\n          "}
          <p>
            What was once considered waste becomes a resource. What was once a burden becoming an opportunity.
          </p>
          {"\n          "}
          <p>
            {"\n            "}
            <span className="product-status-inline">
              Bio-Briquettes: Futureline · Not yet in production
            </span>
            <br />
            {"\n            "}
            <span className="product-status-inline">
              Eco Utility Products: Futureline · Not yet in production
            </span>
            <br />
            {"\n            "}
            <span className="product-status-inline">
              Cow-Dung Logs: Development direction
            </span>
            {"\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="story-section__image">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/story-cow-calf-2-640.avif 640w, /assets/images/ecosystem/story-cow-calf-2-960.avif 960w, /assets/images/ecosystem/story-cow-calf-2-1254.avif 1254w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/story-cow-calf-2-640.webp 640w, /assets/images/ecosystem/story-cow-calf-2-960.webp 960w, /assets/images/ecosystem/story-cow-calf-2-1254.webp 1254w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/story-cow-calf-2-960.jpg" alt="A Gir cow and calf at golden hour — representing the natural bond that sustains rural livelihoods" width="1254" height="1254" loading="eager" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          A Gir cow and calf at golden hour — the natural bond that sustains rural livelihoods.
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
{/* ============================================================
     Section 3 — Saving Trees by Rethinking Fuel
     ============================================================ */}
{"\n"}
<section className="section section--limewash story-section story-section--alt">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner">
      {"\n      "}
      <div className="story-section__copy">
        {"\n        "}
        <span className="story-section__num">
          Section 3
        </span>
        {"\n        "}
        <h2 className="story-section__title">
          Saving Trees by Rethinking Fuel: From Cow Dung to Green Energy
        </h2>
        {"\n        "}
        <div className="story-section__body">
          {"\n          "}
          <p>
            Every tree has a story.
          </p>
          {"\n          "}
          <p>
            It absorbs carbon dioxide, supports biodiversity, protects soil, and provides essential ecological benefits.
          </p>
          {"\n          "}
          <p>
            Yet millions of trees continue to be used as fuel, placing increasing pressure on our natural resources. When agricultural and livestock by-products can be transformed into valuable fuel, why depend on firewood?
          </p>
          {"\n          "}
          <p>
            This belief inspired GAURIKRIT® to focus on renewable biomass-based fuel solutions. Through products such as Cow-Dung Logs, Bio-Briquettes, and other biomass fuels, we aim to provide sustainable alternatives to conventional firewood and selected fossil-based fuels wherever technically and environmentally suitable.
          </p>
          {"\n          "}
          <p>
            Our vision is simple: Reduce dependence on wood-based fuel, encourage responsible use of biomass resources, and support cleaner, more efficient energy practices.
          </p>
          {"\n          "}
          <p className="story-section__closing">
            We believe the future of energy should not come at the cost of our forests. Every alternative to harvested firewood helps protect trees, and every underutilized resource transformed into useful energy brings us one step closer to a more sustainable and circular future.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="story-section__image">
        {"\n        "}
        {/* V96: client (2026-12-10) — "replace this image": About S3 now
             carries the client "GBP Futureline Products Showcase-3.png"
             (1254x1254 square: Prakritik Paint, Dhoop Cups, cow-dung
             logs/diyas, biodegradable cups). Ladder re-derived at the
             native 1:1 aspect 640/960/1024 (no crop, no upscaling);
             img dims updated. Replaces the V93 Showcase-2 poster. */}
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/story-product-showcase-640.avif 640w, /assets/images/ecosystem/story-product-showcase-960.avif 960w, /assets/images/ecosystem/story-product-showcase-1024.avif 1024w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/story-product-showcase-640.webp 640w, /assets/images/ecosystem/story-product-showcase-960.webp 960w, /assets/images/ecosystem/story-product-showcase-1024.webp 1024w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/story-product-showcase-960.jpg" alt="Gaurikrit showcase poster — Prakritik Paint (eco-friendly cow-dung paint), Dhoop Cups, cow-dung logs and diyas, and biodegradable cups made from natural materials" width="960" height="960" loading="eager" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Gaurikrit natural products — from cow-dung paint to everyday biodegradable alternatives.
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
{/* ============================================================
     Section 4 — Cleaner Streets, Healthier Communities
     ============================================================ */}
{"\n"}
<section className="section section--paper story-section story-section--alt story-section--alt-reverse">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner">
      {"\n      "}
      <div className="story-section__copy">
        {"\n        "}
        <span className="story-section__num">
          Section 4
        </span>
        {"\n        "}
        <h2 className="story-section__title">
          Cleaner Streets, Healthier Communities — Giving Waste a Purpose
        </h2>
        {"\n        "}
        <div className="story-section__body">
          {"\n          "}
          <p>
            In many Indian towns and cities, abandoned cattle are a familiar sight.
          </p>
          {"\n          "}
          <p>
            They wander along roads, gather near garbage dumps, and sometimes feed on plastic and contaminated waste.
          </p>
          {"\n          "}
          <p>
            Their unmanaged dung and urine can contribute to sanitation problems in public spaces, while their presence on busy roads creates risks for both animals and people.
          </p>
          {"\n          "}
          <p>
            But the problem is not the cow.
          </p>
          {"\n          "}
          <p>
            The problem is a system that has failed to recognize the value of what she naturally produces.
          </p>
          {"\n          "}
          <p>
            We envision a different approach.
          </p>
          {"\n          "}
          <p>
            What was once left unattended can become an input for useful products.
          </p>
          {"\n          "}
          <p>
            What was once considered a sanitation burden can become a source of livelihood.
          </p>
          {"\n          "}
          <p>
            What was once discarded can become part of a sustainable manufacturing ecosystem.
          </p>
          {"\n          "}
          <p>
            We do not see cow dung as waste. We see an opportunity waiting to be transformed.
          </p>
          {"\n          "}
          <p className="story-section__closing">
            Our aspiration is to support cleaner communities, healthier surroundings, and a more dignified existence for cattle.
          </p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <figure className="story-section__image">
        {"\n        "}
        <picture>
          {"\n          "}
          {/* V86: client instructed "replace this image to cow-dung-pile1"
               (rawmat-shed → cow-dung-pile1). pile-1 is the client-original
               1254x1254 square photograph also deployed on the sustainability
               hero (V84) and home Stage 01 (as rawmat-tree). Now used here
               on about Section 4 per the client's explicit instruction.
               V94 (2026-12-08): the cow-dung-pile1 stem now serves the client
               "Natural waste processing.png" (1254x1254 square — straight
               swap of the rungs; also updates the sustainability hero). */}
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/cow-dung-pile1-640.avif 640w, /assets/images/ecosystem/cow-dung-pile1-960.avif 960w, /assets/images/ecosystem/cow-dung-pile1-1254.avif 1254w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/cow-dung-pile1-640.webp 640w, /assets/images/ecosystem/cow-dung-pile1-960.webp 960w, /assets/images/ecosystem/cow-dung-pile1-1254.webp 1254w" sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/cow-dung-pile1-1254.jpg" alt="A cow-dung pile in front of a natural waste processing unit — raw material becoming a resource instead of waste" width="1254" height="1254" loading="eager" decoding="async" />
          {"\n        "}
        </picture>
        {"\n        "}
        <figcaption>
          Natural waste processing — cow dung moves from overlooked waste to useful resource.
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
{/* ============================================================
     Section 5 — From India's Traditions to India's Tomorrow
     V69: widened to fill page width (same treatment as opening narrative)
     ============================================================ */}
{"\n"}
<section className="section section--forest story-section story-section--forest">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="story-section__inner story-section__inner--forest story-section__inner--wide">
      {"\n      "}
      <span className="story-section__num story-section__num--forest">
        Section 5
      </span>
      {"\n      "}
      <h2 className="story-section__title story-section__title--forest">
        From India’s Traditions to India’s Tomorrow — Building a Circular Economy
      </h2>
      {"\n      "}
      <div className="story-section__body story-section__body--forest">
        {"\n        "}
        <p>
          India has always understood something that the modern world is rediscovering:
        </p>
        {"\n        "}
        {/* V81: client — "should be a stanca, rather than two separate lines":
             the two statements read as one stanza. */}
        {"\n        "}
        <p>
          Nature operates in cycles, not in waste. What comes from the earth can often return to the earth or be transformed into something useful.
        </p>
        {"\n        "}
        <p>
          Through cow-dung-based products, renewable biomass fuels, eco-friendly paints, biodegradable utility products, and future sustainable technologies, we envision an ecosystem where natural resources are continuously reimagined for productive use.
        </p>
        {"\n        "}
        <p>
          An ecosystem that connects:
        </p>
        {"\n        "}
        <p className="story-section__sequence">
          {"\n          Animal Welfare → Farmer Livelihoods → Resource Recovery → Sustainable Products → Environmental Responsibility → National Growth\n        "}
        </p>
        {"\n        "}
        {/* V81: client — "in place of fullstop, it has to be three dots - sign
             of continuation" (period replaced with three dots). */}
        {"\n        "}
        <p>
          This is the circular economy we want to help build...
        </p>
        {"\n        "}
        <ul className="story-section__list">
          {"\n          "}
          <li>
            One where farmers become stakeholders in sustainability.
          </li>
          {"\n          "}
          <li>
            One where rural resource creates new economic opportunities.
          </li>
          {"\n          "}
          <li>
            One where innovation supports resource conservation and responsible energy production.
          </li>
          {"\n          "}
          <li>
            One where traditional Indian knowledge becomes the foundation for modern sustainable enterprise.
          </li>
          {"\n          "}
          <li>
            And one where India’s economic progress can advance alongside environmental stewardship.
          </li>
          {"\n        "}
        </ul>
        {"\n        "}
        <p>
          We aspire to contribute to a more self-reliant, resource-efficient, and environmentally responsible India.
        </p>
        {"\n        "}
        <p className="story-section__closing story-section__closing--plain">
          Not merely by manufacturing products, but by helping create value from resources that society has overlooked.
        </p>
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
     Closing Statement
     ============================================================ */}
{"\n"}
<section className="section section--paper story-closing">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <p className="story-closing__intro">
      One statement that could define GAURIKRIT® for generations
    </p>
    {"\n    "}
    <p className="story-closing__statement">
      {"\n      “She Gave Us a Lifetime of Nourishment."}
      <br />
      {"\n      We Owe Her a Lifetime of Dignity”\n    "}
    </p>
    {"\n    "}
    <div className="story-closing__divider">
    </div>
    {"\n    "}
    <p style={{"fontSize": "0.875rem", "color": "var(--fg-muted)", "letterSpacing": "0.1em", "textTransform": "uppercase"} as React.CSSProperties}>
      {"\n      GAURIKRIT® — Redefining Resources. Regenerating the Future.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     Company Information — verified legal ledger (preserved)
     ============================================================ */}
{"\n"}
<section className="section section--paper company-plate-section" aria-labelledby="company-info-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="company-plate__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Company information
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="company-info-title">
        A registered Indian company
      </h2>
      {"\n    "}
    </div>
    {"\n\n    "}
    <dl className="company-plate" data-reveal="">
      {"\n      "}
      <div className="company-plate__row">
        {"\n        "}
        <dt>
          Legal name
        </dt>
        {"\n        "}
        <dd>
          Gaurikrit Bio Products (OPC) Private Limited
        </dd>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="company-plate__row">
        {"\n        "}
        <dt>
          Brand name
        </dt>
        {"\n        "}
        <dd>
          {"Gaurikrit · गौरीकृत"}
        </dd>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="company-plate__row">
        {"\n        "}
        <dt>
          GSTIN
        </dt>
        {"\n        "}
        <dd>
          09AAMCG8400F1ZK
        </dd>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="company-plate__row">
        {"\n        "}
        <dt>
          Email
        </dt>
        {"\n        "}
        <dd>
          {"\n          "}
          <a href="mailto:seva@gaurikrit.com">
            {"seva@gaurikrit.com"}
          </a>
          {"\n        "}
        </dd>
        {"\n      "}
      </div>
      {"\n              "}
      <div className="company-plate__row">
        {"\n          "}
        <dt>
          Phone
        </dt>
        {"\n          "}
        <dd>
          {"\n            "}
          <a href="tel:+919999624446">
            +91 9999624446
          </a>
          {"\n          "}
        </dd>
        {"\n        "}
      </div>
      {"\n              "}
      <div className="company-plate__row">
        {"\n          "}
        <dt>
          Phone (alternate)
        </dt>
        {"\n          "}
        <dd>
          {"\n            "}
          <a href="tel:+919837638842">
            +91 9837638842
          </a>
          {"\n          "}
        </dd>
        {"\n        "}
      </div>
      {"\n            "}
      <div className="company-plate__row">
        {"\n        "}
        <dt>
          Registered address
        </dt>
        {"\n        "}
        <dd className="company-plate__address">
          {"House No. 55\nVillage Khuriyawali\nPost Arniya\nKhurja\nDistrict Bulandshahr\nUttar Pradesh – 203131"}
        </dd>
        {"\n      "}
      </div>
      {"\n    "}
    </dl>
    {"\n\n    "}
    <div className="company-info__actions" style={{"marginTop": "2.5rem"} as React.CSSProperties}>
      {"\n      "}
      <a className="btn btn--primary" href="/contact/">
        Talk to Us
      </a>
      {"\n      "}
      <a className="btn btn--secondary" href="/contact/">
        Partners
      </a>
      {"\n      "}
      <a className="btn btn--secondary" href="/products/">
        Explore the Ecosystem
      </a>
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
