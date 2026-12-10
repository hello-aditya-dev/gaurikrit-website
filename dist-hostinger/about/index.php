<?php
/**
 * Gaurikrit Bio Products — Our Story (V29 Story1.1 implementation).
 * Route stays /about/; NAV LABEL stays "Our Story".
 *
 * Primary content source: GBP Story1.1.docx (client-selected).
 * Story2.docx is secondary reference only — its purchasing claim
 * and alternate closing quote are NOT included.
 *
 * Five-section narrative + opening + closing, with client-supplied
 * images. Product statuses preserved: Bio-Briquettes and Eco Utility
 * Products are Futureline; Cow-Dung Logs is a development direction.
 * The campus image is qualified as a concept visual until the client
 * confirms it depicts an actual operational facility.
 */
declare(strict_types=1);

$pageTitle       = 'Our Story — When Reverence Becomes Responsibility | Gaurikrit';
$pageDescription = 'The Gaurikrit story: when reverence becomes responsibility. A story of compassion, circularity and a sustainable India — transforming cow dung into sustainable products while restoring the dignity of Gau Mata.';
$pageCanonical   = '/about/';
$pageClass       = 'about';

require_once __DIR__ . '/../../includes/bootstrap.php';
require ROOT_PATH . '/includes/header.php';

global $COMPANY;
$address   = $COMPANY['address'];
$addressLine = implode("\n", array_slice($address, 0, 6));
?>
<style>
  /* ===== STORY PAGE — premium editorial long-form ===== */
  .story-page { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1rem; }
  /* V87: client — "too much space in this section, make it better": the global
     .story-hero rule adds padding-top: header-h + 2.25rem on desktop, but
     .story-page already offsets for the fixed header — creating ~116px of
     dead space between the breadcrumb and hero content. Override to 0
     (scoped to .story-page .story-hero so sustainability, which uses
     .story-hero as the section, is unaffected).
     V89: client — hero layout improvement: the text lockup sat top-aligned
     against the taller hero image (~145px dead zone under the subtitle).
     Centre the lockup against the image; the V87 padding trims stay. */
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
  /* V81: client — "why too much space been left, marked as green": the gap
     between the opening quote and the hero title is trimmed. */
  .story-hero__quote {
    font-family: var(--font-display); font-size: clamp(1rem, 2vw, 1.25rem);
    font-style: italic; color: var(--forest); line-height: 1.5;
    border-left: 3px solid var(--haldi); padding-left: 1rem;
    max-width: 36rem;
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
  /* V89: hero CTAs — same device as the colours/sustainability heroes;
     the lockup column ends with actions instead of dead space. */
  .story-hero__ctas { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  .story-hero__image {
    position: relative; aspect-ratio: 5 / 4; overflow: hidden;
    border-radius: var(--r-panel); background: var(--paper-warm);
    box-shadow: 0 4px 24px rgba(16, 47, 32, 0.12);
  }
  .story-hero__image img {
    width: 100%; height: 100%; object-fit: cover; display: block;
  }

  /* ===== Story sections =====
     V81 trimmed. V87: client — "too much space in this section": further
     trim from clamp(1.75rem, 3.5vw, 3.25rem) to clamp(1.25rem, 2.5vw, 2rem). */
  .story-section {
    padding-block: clamp(1.25rem, 2.5vw, 2rem);
  }
  .story-section__inner {
    max-width: 48rem; margin: 0 auto;
  }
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
  .story-section__body--forest .story-section__list li::before { background: var(--haldi); }
  .story-section__body p:last-child { margin-bottom: 0; }
  .story-section__image {
    margin-top: 1.25rem; position: relative; overflow: hidden;
    border-radius: var(--r-panel); background: var(--paper-warm);
    box-shadow: 0 2px 16px rgba(16, 47, 32, 0.08);
  }
  .story-section__image picture { display: block; }
  .story-section__image img {
  width: 100%; height: 100%; object-fit: cover; display: block;
    width: 100%; height: auto; display: block;
  }
  .story-section__image--contain img {
    object-fit: contain; max-height: 36rem;
  }
  .story-section__image figcaption {
    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em;
    font-style: italic;
  }

  /* Alternating layouts for visual rhythm — V37: explicit grid order, no direction:rtl
     V88: client — "too much empty space in sections": the tall square images
     (1254x1254) in the wide 7fr column towered over the short 5fr text column
     (e.g. Section 2: image 707px vs text 426px = ~281px dead zone). The text
     column now takes the wide 7fr track and the image the 5fr track
     (image side still alternates), and the copy centres vertically against
     the image so no column shows a dead zone below it. */
  .story-section--alt .story-section__inner {
    max-width: none; display: grid; gap: clamp(1.25rem, 3vw, 2.5rem); align-items: center;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 1024px) {
    .story-section--alt .story-section__inner {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    }
    .story-section--alt-reverse .story-section__inner {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    }
  }
  /* Mobile: copy first, image second for ALL sections (predictable reading order) */
  .story-section--alt .story-section__copy { order: 1; }
  .story-section--alt .story-section__image { order: 2; margin-top: 0; }
  /* Desktop: reverse sections swap copy/image via grid order, not direction */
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
    /* V81: client — "this is the closing statement to highlighted": the
       forest-ground closing must read as a clearly highlighted block. */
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

  /* V81: client — "no need to justify this": the defining statement is
     centered, never justified (the global p rule was winning over the
     container's center). */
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
    color: var(--paper); padding: 1rem 0;
    border-top: 1px solid color-mix(in srgb, var(--paper) 20%, transparent);
    border-bottom: 1px solid color-mix(in srgb, var(--paper) 20%, transparent);
  }
  @media (max-width: 768px) {
    .story-section__sequence { font-size: 0.875em; line-height: 1.8; }
  }

  /* Closing statement — V88: padding trimmed with the rest of the page
     (client: "too much empty space in sections"). */
  .story-closing {
    padding-block: clamp(2rem, 4vw, 3rem); text-align: center;
  }
  .story-closing__intro {
    text-align: center; font-size: clamp(0.875rem, 1.5vw, 1rem);
    color: var(--fg-muted); letter-spacing: 0.1em; text-transform: uppercase;
    margin-bottom: 1rem;
  }
  .story-closing__statement {
    font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 700; font-style: italic; line-height: 1.35;
    color: var(--forest); max-width: 42rem; margin: 0 auto;
    text-wrap: balance;
    padding: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 3vw, 3rem);
    background: color-mix(in srgb, var(--haldi) 8%, var(--paper));
    border-left: 3px solid var(--haldi);
    border-radius: var(--r-card);
  }
  .story-closing__divider {
    width: 3rem; height: 2px; background: var(--haldi);
    margin: 1.5rem auto;
  }

  /* V88: the company ledger kept the full global section rhythm
     (--section-y ≈ 112px at desktop) — trimmed to match the story
     sections' tightened rhythm. Scoped to this page. */
  .company-plate-section { padding-block: clamp(2rem, 4vw, 3rem); }

  /* Concept-visual qualifier */
  .concept-qualifier {
    display: inline-block; font-size: 0.6875rem; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-muted);
    background: color-mix(in srgb, var(--haldi) 10%, transparent);
    padding: 0.25rem 0.625rem; border-radius: 0.1875rem; margin-bottom: 1rem;
    border: 1px solid color-mix(in srgb, var(--haldi) 30%, transparent);
  }

  /* Product status inline */
  .product-status-inline {
    font-size: 0.75rem; font-weight: 600; color: var(--forest);
    background: color-mix(in srgb, var(--haldi) 12%, transparent);
    padding: 0.125rem 0.5rem; border-radius: 0.1875rem;
    white-space: nowrap;
  }
</style>

<!-- ============================================================
     STORY HERO — Opening
     ============================================================ -->
<section class="story-page bg-limewash" aria-labelledby="story-hero-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span>›</span>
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
          <a class="btn btn--primary" href="/products/">Explore the Ecosystem</a>
          <a class="btn btn--secondary" href="/contact/">Talk to Us</a>
        </div>
      </div>
      <figure class="story-hero__image">
        <picture>
          <source type="image/avif" srcset="<?= eco_srcset('story-gir-cow-calf', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('story-gir-cow-calf', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/story-gir-cow-calf-960.jpg') ?>"
               alt="A Gir cow and calf at golden hour — the opening image of the Gaurikrit story"
               width="1254" height="1254" fetchpriority="high" decoding="async">
        </picture>
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     Opening narrative — V68: widened to fill page width
     ============================================================ -->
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

<!-- ============================================================
     Section 1 — Restoring the Dignity of Gau Mata
     ============================================================ -->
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
        <!-- V95: client (2026-12-08) — "use this image": this figure now
             carries the client original "Golden-Hour Gir Cow and Calf"
             (1122x1402, 4:5 portrait; archived in the 2026-11-14 pack,
             byte-identical per ASSET_MANIFEST.csv). Ladder re-derived at
             the native aspect (640x800 / 864x1080, no crop, no upscaling);
             img dims updated. Replaces the V94 cattle-yard photo. -->
        <picture>
          <source type="image/avif" srcset="<?= eco_srcset('story-farmer-cow-14', [640, 864]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('story-farmer-cow-14', [640, 864]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/story-farmer-cow-14-864.jpg') ?>"
               alt="A Gir cow and her calf standing together in a village courtyard at golden hour — the bond at the heart of Gau Mata welfare"
               width="864" height="1080" loading="eager" decoding="async">
        </picture>
        <figcaption>Golden hour with a Gir cow and her calf — the bond at the heart of Gau Mata welfare.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     Section 2 — Giving Farmers a Reason to Care
     ============================================================ -->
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
        <picture>
          <source type="image/avif" srcset="<?= eco_srcset('story-cow-calf-2', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('story-cow-calf-2', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/story-cow-calf-2-960.jpg') ?>"
               alt="A Gir cow and calf at golden hour — representing the natural bond that sustains rural livelihoods"
               width="1254" height="1254" loading="eager" decoding="async">
        </picture>
        <figcaption>A Gir cow and calf at golden hour — the natural bond that sustains rural livelihoods.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     Section 3 — Saving Trees by Rethinking Fuel
     ============================================================ -->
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
        <!-- V96: client (2026-12-10) — "replace this image": About S3 now
             carries the client "GBP Futureline Products Showcase-3.png"
             (1254x1254 square: Prakritik Paint, Dhoop Cups, cow-dung
             logs/diyas, biodegradable cups). Ladder re-derived at the
             native 1:1 aspect 640/960/1024 (no crop, no upscaling);
             img dims updated. Replaces the V93 Showcase-2 poster. -->
        <picture>
          <source type="image/avif" srcset="<?= eco_srcset('story-product-showcase', [640, 960, 1024]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('story-product-showcase', [640, 960, 1024]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/story-product-showcase-960.jpg') ?>"
               alt="Gaurikrit showcase poster — Prakritik Paint (eco-friendly cow-dung paint), Dhoop Cups, cow-dung logs and diyas, and biodegradable cups made from natural materials"
               width="960" height="960" loading="eager" decoding="async">
        </picture>
        <figcaption>Gaurikrit natural products — from cow-dung paint to everyday biodegradable alternatives.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     Section 4 — Cleaner Streets, Healthier Communities
     ============================================================ -->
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
        <picture>
          <!-- V86: client instructed "replace this image to cow-dung-pile1"
               (rawmat-shed → cow-dung-pile1). pile-1 is the client-original
               1254x1254 square photograph also deployed on the sustainability
               hero (V84) and home Stage 01 (as rawmat-tree). Now used here
               on about Section 4 per the client's explicit instruction.
               V94 (2026-12-08): the cow-dung-pile1 stem now serves the client
               "Natural waste processing.png" (1254x1254 square — straight
               swap of the rungs; also updates the sustainability hero). -->
          <source type="image/avif" srcset="<?= eco_srcset('cow-dung-pile1', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('cow-dung-pile1', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/cow-dung-pile1-1254.jpg') ?>"
               alt="A cow-dung pile in front of a natural waste processing unit — raw material becoming a resource instead of waste"
               width="1254" height="1254" loading="eager" decoding="async">
        </picture>
        <figcaption>Natural waste processing — cow dung moves from overlooked waste to useful resource.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- ============================================================
     Section 5 — From India's Traditions to India's Tomorrow
     V69: widened to fill page width (same treatment as opening narrative)
     ============================================================ -->
<section class="section section--forest story-section story-section--forest">
  <div class="container">
    <div class="story-section__inner story-section__inner--forest story-section__inner--wide">
      <span class="story-section__num story-section__num--forest">Section 5</span>
      <h2 class="story-section__title story-section__title--forest">From India&rsquo;s Traditions to India&rsquo;s Tomorrow &mdash; Building a Circular Economy</h2>
      <div class="story-section__body story-section__body--forest">
        <p>India has always understood something that the modern world is rediscovering:</p>
        <!-- V81: client — "should be a stanca, rather than two separate lines":
             the two statements read as one stanza. -->
        <p>Nature operates in cycles, not in waste. What comes from the earth can often return to the earth or be transformed into something useful.</p>
        <p>Through cow-dung-based products, renewable biomass fuels, eco-friendly paints, biodegradable utility products, and future sustainable technologies, we envision an ecosystem where natural resources are continuously reimagined for productive use.</p>
        <p>An ecosystem that connects:</p>
        <p class="story-section__sequence">
          Animal Welfare &rarr; Farmer Livelihoods &rarr; Resource Recovery &rarr; Sustainable Products &rarr; Environmental Responsibility &rarr; National Growth
        </p>
        <!-- V81: client — "in place of fullstop, it has to be three dots - sign
             of continuation" (period replaced with three dots). -->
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

<!-- ============================================================
     Closing Statement
     ============================================================ -->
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

<!-- ============================================================
     Company Information — verified legal ledger (preserved)
     ============================================================ -->
<section class="section section--paper company-plate-section" aria-labelledby="company-info-title">
  <div class="container">
    <div class="company-plate__head section-heading section-heading--left" data-reveal>
      <span class="section-heading__eyebrow">Company information</span>
      <h2 class="section-heading__title" id="company-info-title">A registered Indian company</h2>
    </div>

    <dl class="company-plate" data-reveal>
      <div class="company-plate__row">
        <dt>Legal name</dt>
        <dd><?= e($COMPANY['legalName']) ?></dd>
      </div>
      <div class="company-plate__row">
        <dt>Brand name</dt>
        <dd><?= e($COMPANY['name']) ?> &middot; <?= e($COMPANY['devanagari']) ?></dd>
      </div>
      <div class="company-plate__row">
        <dt>GSTIN</dt>
        <dd><?= e($COMPANY['gstin']) ?></dd>
      </div>
      <div class="company-plate__row">
        <dt>Email</dt>
        <dd>
          <a href="mailto:<?= e($COMPANY['email']) ?>"><?= e($COMPANY['email']) ?></a>
        </dd>
      </div>
      <?php foreach ($COMPANY['phones'] as $i => $phone): ?>
        <div class="company-plate__row">
          <dt><?= $i === 0 ? 'Phone' : 'Phone (alternate)' ?></dt>
          <dd>
            <a href="tel:<?= e(str_replace(' ', '', $phone)) ?>"><?= e($phone) ?></a>
          </dd>
        </div>
      <?php endforeach; ?>
      <div class="company-plate__row">
        <dt>Registered address</dt>
        <dd class="company-plate__address"><?= e($addressLine) ?></dd>
      </div>
    </dl>

    <div class="company-info__actions" style="margin-top: 2.5rem;">
      <a class="btn btn--primary" href="/contact/">Talk to Us</a>
      <a class="btn btn--secondary" href="/contact/">Partners</a>
      <a class="btn btn--secondary" href="/products/">Explore the Ecosystem</a>
    </div>
  </div>
</section>
<?php require ROOT_PATH . '/includes/footer.php';
