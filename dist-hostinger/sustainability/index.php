<?php
/**
 * Gaurikrit Bio Products — Sustainability (V16 NEW route /sustainability/).
 *
 * The broader circular-economy framework (§38), in order:
 *   HERO       One Resource. A Wider Material Cycle.
 *   S1         Circular Economy           — the seven-stage loop
 *   S2         Resource Utilisation       — one resource, many applications
 *   S3         Impact Areas               — five qualitative areas, NO
 *                                           numbers, no fake counters
 *   S4         Applications that Replace Less Sustainable Alternatives
 *   S5         Rural Value Creation
 *   S6         Measurement Framework      — numbers only when verified
 *
 * Visual language (§39): materials, flows, product categories — NO green-leaf
 * clichés, no planet icons, no fake graphs, no tonnes-saved charts.
 * A MATERIAL SYSTEM, not a marketing dashboard.
 */
declare(strict_types=1);

$pageTitle       = 'Sustainability & Circular Economy — Gaurikrit';
$pageDescription = 'Gaurikrit\'s sustainability framework: circular material direction, resource utilisation, qualitative impact areas, application directions, rural value creation and the measurement framework.';
$pageCanonical   = '/sustainability/';
$pageClass       = 'sustainability';

require_once __DIR__ . '/../../includes/bootstrap.php';
require ROOT_PATH . '/includes/header.php';

global $COMPANY, $CIRCULAR_STAGES, $IMPACT_AREAS, $APPLICATION_GROUPS, $INNOVATION_AREAS;

$measurementItems = [
    ['name' => 'Trees / Resource conservation', 'desc' => 'Trees saved through Cow-Dung Logs and material directions — measured when verified project data is available.'],
    ['name' => 'Waste / Material reuse',        'desc' => 'Natural and agricultural material streams carried into products.'],
    ['name' => 'Energy / Fossil fuel replaced', 'desc' => 'Biomass fuel applications replacing conventional fuel use.'],
    ['name' => 'Carbon / Reduction',            'desc' => 'Emissions reduction from verified lifecycle analysis.'],
    ['name' => 'Rural livelihoods',             'desc' => 'Additional value created around agricultural ecosystems.'],
];
?>
<style>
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

  /* ===== Section rhythm (page-local wrappers only — grounds come from
     the five families; structures are shared §42 blocks). ===== */
  .sustain-section__head { max-width: 48rem; margin-bottom: 2.5rem; }
  /* V18 §47B: white-ground client imagery in a deliberate catalogue plate. */
  .resource-step__figure--plate {
    background: #fff; display: flex; align-items: center; justify-content: center;
    padding: clamp(0.5rem, 1vw, 0.75rem);
  }
  .resource-step__figure--plate img {
    position: static; inset: auto; width: auto; max-width: 100%;
    max-height: 100%; height: auto; object-fit: contain;
  }
  .journey-infographic {
    margin: 0; border: 1px solid var(--border); border-radius: var(--r-panel);
    overflow: hidden; background: var(--paper-warm);
  }
  .journey-infographic picture { display: block; }
  .journey-infographic img {
    width: 100%; height: auto; display: block;
  }
  .journey-infographic figcaption {
    padding: 0.75rem 1.25rem; font-size: 0.75rem; color: var(--fg-muted);
    border-top: 1px solid var(--border); letter-spacing: 0.02em;
    font-style: italic;
  }

  /* ===== V81 client corrections (WhatsApp review, batch 1) =====
     1. Marked headings must sit on ONE line on desktop (client:
        "headline should be in single line" / "why heading is in two lines?").
        width: max-content lets the h2 extend past the 48rem head cap while
        the desc below keeps its readable measure. Mobile keeps wrapping. */
  @media (min-width: 1024px) {
    .section-heading__title--one-line { white-space: nowrap; width: max-content; max-width: none; }
  }
  /* 2. Client: "no need to justify this body text" / "Also no need to
        justify the body text" / "same inputs on this image as on the
        previous one" — the marked section descs read left-aligned. */
  #replacing .section-heading__desc,
  #measurement .section-heading__desc,
  #campus-concept .section-heading__desc { text-align: left; hyphens: none; }
  /* V83: client — "don't zoom this image" (bio-briquettes-clean on the
     Bio-Briquettes card): the 635x389 / 1.63:1 photo is the widest of the
     four resource-step cards and was being cropped hardest by the 4:3
     figure box + object-fit:cover. Switching to contain shows the full
     briquette photograph with no zoom; the limewash ground fills the
     letterbox naturally. */
  .resource-step__figure--contain img { object-fit: contain; }
  /* V85: client — "justify the content here" (Bio-Briquettes card desc):
     the four resource-step card descriptions stay explicitly justified
     (the global p rule already does this, but the instruction is now
     scoped and documented for this section so it can't be accidentally
     de-justified by future overrides). */
  #resource-utilisation .resource-step__desc { text-align: justify; hyphens: auto; }
</style>

<!-- ============================================================
     HERO — One Resource. A Wider Material Cycle.
     ============================================================ -->
<section class="story-hero bg-limewash" aria-labelledby="sustain-title">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span>›</span>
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
          <a class="btn btn--secondary" href="/about/">Our Story</a>
        </div>
      </div>
      <figure class="sustain-hero__plate">
        <picture>
          <!-- V84: client explicitly instructed "in this place use this
               Cow-Dung pile-1.png" — pointing at the sustainability hero.
               pile-1 is the client-original 1254x1254 square photograph
               (same photo as rawmat-tree on home Stage 01, now also deployed
               here as cow-dung-pile1 stem). V82 had used cow-dung-pile2
               (3:2) as an interim fix; the client reviewed and chose pile-1
               as the definitive hero image. -->
          <source type="image/avif" srcset="<?= eco_srcset('cow-dung-pile1', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)">
          <source type="image/webp" srcset="<?= eco_srcset_webp('cow-dung-pile1', [640, 960, 1254]) ?>"
                  sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)">
          <img src="<?= asset_url('/assets/images/ecosystem/cow-dung-pile1-1254.jpg') ?>"
               alt="Cow dung piled before a natural waste processing unit — the raw material at the start of the circular cycle"
               width="1254" height="1254"
               loading="eager" fetchpriority="high" decoding="async">
        </picture>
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
      <!-- V81: client-supplied headline (verbatim) — replaced "The cycle is the product system" -->
      <h2 class="section-heading__title" id="circ-title">Nothing Goes to Waste</h2>
      <p class="section-heading__desc">
        Gaurikrit's circular model describes how the resource enters, is
        developed, becomes useful products — and how the material cycle
        continues. A conceptual process description, not an audited
        life-cycle assessment.
      </p>
    </div>
    <div class="circular" data-circular data-reveal>
      <ol class="circular__track">
        <?php foreach ($CIRCULAR_STAGES as $stage): ?>
          <li class="stage">
            <span class="stage__num"><?= e($stage['num']) ?></span>
            <h3 class="stage__name"><?= e($stage['name']) ?></h3>
            <p class="stage__desc"><?= e($stage['desc']) ?></p>
          </li>
        <?php endforeach; ?>
      </ol>
      <svg class="circular__loop-path" viewBox="0 0 1000 28" preserveAspectRatio="none" aria-hidden="true">
        <path d="M8,2 L8,20 C8,26 16,26 26,26 L974,26 C984,26 992,26 992,20 L992,10" />
      </svg>
      <span class="circular__loop-label" aria-hidden="true">Resource regeneration</span>
    </div>
  </div>
</section>

<!-- ============================================================
     S1b. CLIENT INFOGRAPHIC — From Cow Dung to a Greener Future
     Client-supplied journey diagram illustrating the circular model.
     ============================================================ -->
<section class="section section--paper" aria-labelledby="journey-infographic-title">
  <div class="container">
    <div class="section-heading section-heading--left" data-reveal style="max-width: 48rem; margin-bottom: 2rem;">
      <span class="section-heading__eyebrow">Material Journey</span>
      <h2 class="section-heading__title section-heading__title--one-line" id="journey-infographic-title">From Cow Dung to a Greener Future</h2>
    </div>
    <figure class="journey-infographic" data-reveal>
      <picture>
        <source type="image/avif" srcset="<?= eco_srcset('journey-greener', [640, 960, 1280, 1672]) ?>"
                sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)">
        <source type="image/webp" srcset="<?= eco_srcset_webp('journey-greener', [640, 960, 1280, 1672]) ?>"
                sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)">
        <img src="<?= asset_url('/assets/images/ecosystem/journey-greener-1280.jpg') ?>"
             alt="Infographic: From Cow Dung to a Greener Future — the material journey from raw cow dung to eco-friendly products. Illustrative direction, not a verified production process."
             width="1672" height="941" loading="lazy" decoding="async">
      </picture>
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
        directions and utility directions — value multiplied by application,
        not extraction.
      </p>
    </div>
    <!-- V81: client — "on sustainability page, use all four product line images -
         only product, like (Eco-Paints, Cow-Dung Logs, Bio-Briquettes, Utility
         Products)". Four product-line cards, product photography only. -->
    <div class="resource-steps" data-reveal-stagger>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--plate">
          <picture>
            <source type="image/avif" srcset="<?= eco_srcset('prakritik-distemper', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <source type="image/webp" srcset="<?= eco_srcset_webp('prakritik-distemper', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <img src="<?= asset_url('/assets/images/ecosystem/prakritik-distemper-960.jpg') ?>"
                 alt="Prakritik Distemper paint pack — the Eco-Paints product"
                 width="960" height="720" loading="lazy" decoding="async">
          </picture>
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Outcome — Wall Coatings</span>
          <h3 class="resource-step__title">Eco-Paints</h3>
          <p class="resource-step__desc">The documented family — real wall coatings in Distemper and Emulsion formats.</p>
        </div>
      </article>
      <article class="resource-step">
        <figure class="resource-step__figure resource-step__figure--plate">
          <picture>
            <source type="image/avif" srcset="<?= eco_srcset('gocast-material', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <source type="image/webp" srcset="<?= eco_srcset_webp('gocast-material', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <img src="<?= asset_url('/assets/images/ecosystem/gocast-material-960.jpg') ?>"
                 alt="Cow-Dung Logs — the fuel and log application direction"
                 width="960" height="640" loading="lazy" decoding="async">
          </picture>
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Direction — Fuel &amp; Log Application</span>
          <h3 class="resource-step__title">Cow-Dung Logs</h3>
          <p class="resource-step__desc">Log material for fuel and traditional applications, in development.</p>
        </div>
      </article>
      <article class="resource-step">
        <!-- V83: --contain added per client "don't zoom this image" -->
        <figure class="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          <picture>
            <source type="image/avif" srcset="<?= eco_srcset('bio-briquettes-clean', [640, 960, 1024]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <source type="image/webp" srcset="<?= eco_srcset_webp('bio-briquettes-clean', [640, 960, 1024]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <img src="<?= asset_url('/assets/images/ecosystem/bio-briquettes-clean-960.jpg') ?>"
                 alt="Bio-Briquettes — biomass fuel briquettes. Futureline product, not yet in production."
                 width="635" height="389" loading="lazy" decoding="async">
          </picture>
        </figure>
        <div class="resource-step__caption">
          <span class="resource-step__kicker">Futureline — Fuel Briquettes</span>
          <h3 class="resource-step__title">Bio-Briquettes</h3>
          <p class="resource-step__desc">Biomass fuel briquettes — a Futureline product, not yet in production.</p>
        </div>
      </article>
      <article class="resource-step">
        <!-- V88: client — use the official Eco Utility Products artwork
             (Gaurikrit_Eco_Utility_Products_1920x1080, deployed as the
             carousel-eco-utility-products stem), replacing the V81
             kraft-box cutout. The 16:9 poster is shown CONTAINED in the
             4/3 plate — full artwork, no zoom/crop (same treatment as
             the Bio-Briquettes card, V83 "don't zoom this image"). -->
        <figure class="resource-step__figure resource-step__figure--plate resource-step__figure--contain">
          <picture>
            <source type="image/avif" srcset="<?= eco_srcset('carousel-eco-utility-products', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <source type="image/webp" srcset="<?= eco_srcset_webp('carousel-eco-utility-products', [640, 960, 1280]) ?>"
                    sizes="(min-width: 1100px) 22vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)">
            <img src="<?= asset_url('/assets/images/ecosystem/carousel-eco-utility-products-960.jpg') ?>"
                 alt="Gaurikrit Eco Utility Products — official product artwork. Futureline product, not yet in production."
                 width="1280" height="720" loading="lazy" decoding="async">
          </picture>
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
        Five areas, described qualitatively — no numbers until verified data
        exists.
      </p>
    </div>
    <div class="impact-list" data-reveal-stagger>
      <?php foreach ($IMPACT_AREAS as $area): ?>
        <div class="impact-row">
          <span class="impact-row__label"><?= e($area['label']) ?></span>
          <span class="impact-row__area"><?= e($area['area']) ?></span>
          <p class="impact-row__desc"><?= e($area['desc']) ?></p>
        </div>
      <?php endforeach; ?>
    </div>
    <p class="impact-note" data-reveal>
      Verified figures will be published as project data becomes available —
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
      <?php foreach ($APPLICATION_GROUPS as $group): ?>
        <div class="app-group">
          <h3 class="app-group__title"><?= e($group['title']) ?></h3>
          <ul class="app-group__list">
            <?php foreach ($group['items'] as $item): ?>
              <li class="app-group__item<?= $item['live'] ? ' app-group__item--live' : ' app-group__item--direction' ?>">
                <?php if ($item['href']): ?>
                  <a href="<?= e($item['href']) ?>"><?= e($item['name']) ?></a>
                <?php else: ?>
                  <span><?= e($item['name']) ?></span>
                <?php endif; ?>
                <span class="app-group__item-tag"><?= $item['live'] ? 'Family' : 'Direction' ?></span>
              </li>
            <?php endforeach; ?>
          </ul>
        </div>
      <?php endforeach; ?>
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
            ecosystems —
            for households, gaushalas and agricultural communities.
          </p>
          <p class="muted">
            Gaurikrit works with Gaushalas and institutions exploring
            cow-dung-based bio-products — see <a href="/contact/">Partners</a>.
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
      <?php foreach ($measurementItems as $item): ?>
        <div class="measure-item">
          <span class="measure-item__name"><?= e($item['name']) ?></span>
          <p class="measure-item__desc"><?= e($item['desc']) ?></p>
        </div>
      <?php endforeach; ?>
    </div>
    <div style="margin-top: 2.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem;" data-reveal>
      <a class="btn btn--primary" href="/sustainability/">Research &amp; Innovation</a>
      <a class="btn btn--outline" href="/contact/">Discuss a Collaboration</a>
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
        A future Gaurikrit campus could integrate
        cattle care, resource recovery and sustainable production.
      </p>
    </div>
    <figure class="journey-infographic" data-reveal>
      <picture>
        <source type="image/avif" srcset="<?= eco_srcset('campus-sunrise', [640, 960, 1280, 1672]) ?>"
                sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)">
        <source type="image/webp" srcset="<?= eco_srcset_webp('campus-sunrise', [640, 960, 1280, 1672]) ?>"
                sizes="(min-width: 1024px) 80vw, calc(100vw - 2.5rem)">
        <img src="<?= asset_url('/assets/images/ecosystem/campus-sunrise-1280.jpg') ?>"
             alt="A future Gaurikrit bioproducts campus at sunrise."
             width="1672" height="941" loading="lazy" decoding="async">
      </picture>
      <figcaption>A direction for a circular campus — integrating cattle care, resource recovery and sustainable production.</figcaption>
    </figure>
  </div>
</section>
<!-- ============================================================
     RESEARCH & INNOVATION — merged from /innovation/ (V48)
     Five research focus areas — directions, not proven accomplishments.
     ============================================================ -->
<section class="section section--paper" aria-labelledby="innov-focus-title">
  <div class="container">
    <div class="section-heading section-heading--left" data-reveal style="max-width: 48rem; margin-bottom: 2.5rem;">
      <span class="section-heading__eyebrow">Research &amp; Innovation</span>
      <h2 class="section-heading__title" id="innov-focus-title">Five directions under exploration</h2>
      <p class="section-heading__desc">
        These are research directions &mdash; not proven accomplishments, patents or facilities.
        Each explores how a natural material could serve a contemporary application.
      </p>
    </div>
    <div data-reveal-stagger style="display: grid; gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: var(--r-panel); overflow: hidden; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
      <?php foreach ($INNOVATION_AREAS as $focus): ?>
        <div style="background: var(--paper); padding: clamp(1.5rem, 3vw, 2.5rem); display: flex; flex-direction: column; gap: 0.5rem;">
          <span style="font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; color: var(--haldi); line-height: 1;" aria-hidden="true"><?= e($focus['num']) ?></span>
          <h3 style="font-family: var(--font-display); font-size: clamp(1.125rem, 2vw, 1.375rem); font-weight: 700; color: var(--forest); margin: 0;"><?= e($focus['name']) ?></h3>
          <p style="font-size: 0.875rem; line-height: 1.6; color: var(--fg-muted); margin: 0; text-align: justify;"><?= e($focus['desc']) ?></p>
        </div>
      <?php endforeach; ?>
    </div>
    <p style="margin-top: 1.5rem; padding: 1rem 1.25rem; background: color-mix(in srgb, var(--haldi) 8%, transparent); border-left: 3px solid var(--haldi); border-radius: 0 var(--r-panel) var(--r-panel) 0; font-size: 0.8125rem; color: var(--fg-muted); line-height: 1.5;">
      Research directions, not proven accomplishments. No patents, facilities or test results are claimed.
      Each direction will be documented with verified information when the client supplies it.
    </p>
  </div>
</section>
<?php require ROOT_PATH . '/includes/footer.php';
