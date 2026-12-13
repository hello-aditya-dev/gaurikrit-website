/**
 * /downloads/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.downloads} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== HERO ===== */\n  .dl-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 2rem; }\n  .dl-hero__inner { display: grid; gap: 1rem; max-width: 60rem; }\n  .dl-hero__eyebrow {\n    display: inline-flex; align-items: center; gap: 0.5rem;\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;\n    text-transform: uppercase; color: var(--primary);\n  }\n  .dl-hero__eyebrow-dot {\n    display: inline-block; width: 0.375rem; height: 0.375rem;\n    border-radius: 50%; background: var(--haldi);\n  }\n  .dl-hero__title {\n    margin-top: 0.5rem; font-family: var(--font-display);\n    font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -0.02em;\n    text-wrap: balance; line-height: 1.1;\n  }\n  .dl-hero__sub {\n    margin-top: 1rem; color: var(--fg-muted);\n    font-size: clamp(1rem, 2vw, 1.125rem); max-width: 60ch;\n  }\n\n  /* ===== DOWNLOADS SPLIT — real brochure cover left, details right ===== */\n  .downloads-split {\n    padding-block: clamp(2.5rem, 5vw, 4rem);\n  }\n  /* Real brochure cover — display at its true aspect ratio (848×1200). */\n  .dl-cover {\n    position: relative;\n    aspect-ratio: 848/1200;\n    background: var(--paper-warm);\n    border: 1px solid var(--border-strong);\n    border-radius: var(--r-panel);\n    overflow: hidden;\n    display: flex; align-items: center; justify-content: center;\n  }\n  .dl-cover .dl-cover__image {\n    display: block;\n    width: 100%; height: 100%;\n    object-fit: contain;\n  }\n  .dl-cover:has(.dl-cover__image) .dl-cover__fallback { display: none; }\n  .dl-cover__fallback {\n    display: flex; flex-direction: column; align-items: center; justify-content: center;\n    width: 100%; height: 100%;\n    text-align: center; padding: 2rem;\n    color: rgba(32, 30, 25, 0.4);\n    font-family: var(--font-display); font-weight: 700;\n    font-size: clamp(1.5rem, 4vw, 3rem);\n    line-height: 1.15; letter-spacing: 0.02em;\n  }\n\n  /* Right column — details + actions */\n  .dl-card { gap: 1.25rem; }\n  .brochure__detail-eyebrow {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;\n    text-transform: uppercase; color: var(--primary);\n  }\n  .brochure__detail-title {\n    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.25rem);\n    margin-top: 0.5rem; line-height: 1.2; letter-spacing: -0.01em;\n    text-wrap: balance;\n  }\n  .brochure__detail-desc { color: var(--fg-muted); line-height: 1.7; max-width: 60ch; }\n  .brochure__detail-meta {\n    display: flex; justify-content: space-between; gap: 1rem;\n    padding-block: 0.75rem; border-bottom: 1px solid var(--border);\n    font-size: 0.9375rem;\n  }\n  .brochure__detail-meta:last-of-type { border-bottom: 0; }\n  .brochure__detail-meta dt {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .brochure__detail-meta dd { color: var(--fg); }\n  .brochure__detail-actions {\n    display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem;\n  }\n  .brochure__detail-note {\n    margin-top: 1.25rem; font-size: 0.8125rem; color: var(--fg-muted);\n    line-height: 1.6;\n  }\n\n  /* Missing brochure note */\n  .dl-missing {\n    padding: 1.5rem; background: var(--limewash);\n    border: 1px dashed var(--border-strong); border-radius: var(--r-panel);\n    font-size: 0.9375rem; color: var(--fg-muted); line-height: 1.6;\n  }\n  .dl-missing strong { color: var(--fg); }\n\n  /* ===== Brochure detection (V4 static) — JS HEAD-fetches the PDF and\n     toggles data-brochure-state on the wrapper. Default (unknown /\n     checking / available): show available, hide missing. State=\"missing\":\n     swap. Graceful fallback if JS fails: available block stays visible. ===== */\n  [data-brochure-detect] [data-brochure-if-missing] { display: none; }\n  [data-brochure-detect][data-brochure-state=\"missing\"] [data-brochure-if-available] { display: none; }\n  [data-brochure-detect][data-brochure-state=\"missing\"] [data-brochure-if-missing] { display: block; }\n" }} />
{"\n\n"}
{/* ===== HERO ===== */}
{"\n"}
<section className="dl-hero bg-limewash" aria-labelledby="dl-title">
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
        Downloads
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="dl-hero__inner" data-hero-enter="">
      {"\n      "}
      <span className="dl-hero__eyebrow">
        {"\n        "}
        <span className="dl-hero__eyebrow-dot" aria-hidden="true">
        </span>
        {"\n        Brochure\n      "}
      </span>
      {"\n      "}
      <hr className="dl-hero__rule" />
      {"\n      "}
      <h1 className="dl-hero__title" id="dl-title">
        Gaurikrit Eco-Paint brochure
      </h1>
      {"\n      "}
      <p className="dl-hero__sub">
        {"\n        Browse the supplied Gaurikrit Eco-Paint brochure or download a copy.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ===== DOWNLOADS SPLIT ===== */}
{"\n"}
<section className="section section--paper">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="downloads-split" data-reveal="">
      {"\n      "}
      {/* LEFT — real brochure cover (848×1200) */}
      {"\n      "}
      <div className="dl-cover">
        {"\n        "}
        <img className="dl-cover__image" src="/assets/documents/gaurikrit-paint-brochure-cover.jpg" alt="Gaurikrit Eco-Paint brochure cover" width="848" height="1200" loading="eager" fetchPriority="high" decoding="async" />
        {"\n        "}
        <div className="dl-cover__fallback" aria-hidden="true">
          {"\n          GAURIKRIT"}
          <br />
          PAINT
          <br />
          {"BROCHURE\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n\n      "}
      {/* RIGHT — title + details + actions.
           V4 static: both data-brochure-if-available and
           data-brochure-if-missing blocks are present. The wrapper has
           data-brochure-state="unknown" initially. app.js's
           initBrochureDetection() HEAD-fetches the PDF and sets state
           to "available" (HEAD 2xx) or "missing" (HEAD 4xx/5xx).
           CSS shows available by default, swaps to missing on demand. */}
      {"\n      "}
      <div className="dl-card" data-brochure-detect="/assets/documents/gaurikrit-paint-brochure.pdf" data-brochure-state="unknown">
        {"\n        "}
        <div data-brochure-if-available="">
          {"\n          "}
          <span className="brochure__detail-eyebrow">
            Current edition
          </span>
          {"\n          "}
          <h2 className="brochure__detail-title">
            Gaurikrit Eco-Paint — product brochure
          </h2>
          {"\n          "}
          <p className="brochure__detail-desc">
            {"\n            The brochure covers both Gaurikrit Distemper and Gaurikrit Emulsion:\n            pack sizes, listed specifications, finish, drying time, coverage,\n            V.O.C. and usage. Suitable for architects, builders, institutions and\n            homeowners.\n          "}
          </p>
          {"\n\n          "}
          <dl>
            {"\n            "}
            <div className="brochure__detail-meta">
              {"\n              "}
              <dt>
                Format
              </dt>
              <dd>
                PDF
              </dd>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="brochure__detail-meta">
              {"\n              "}
              <dt>
                Source
              </dt>
              <dd>
                Gaurikrit
              </dd>
              {"\n            "}
            </div>
            {"\n            "}
            <div className="brochure__detail-meta">
              {"\n              "}
              <dt>
                Use
              </dt>
              <dd>
                Read online or print
              </dd>
              {"\n            "}
            </div>
            {"\n          "}
          </dl>
          {"\n\n          "}
          <div className="brochure__detail-actions">
            {"\n            "}
            <a className="btn btn--primary btn--lg" href="/assets/documents/gaurikrit-paint-brochure.pdf" target="_blank" rel="noopener">
              View Brochure
            </a>
            {"\n            "}
            <a className="btn btn--outline" href="/assets/documents/gaurikrit-paint-brochure.pdf" download="">
              Download PDF
            </a>
            {"\n          "}
          </div>
          {"\n          "}
          <p className="brochure__detail-note">
            {"\n            If the file does not open, the PDF may not be reachable from your\n            network. Contact Gaurikrit directly for a current copy.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div data-brochure-if-missing="">
          {"\n          "}
          <span className="brochure__detail-eyebrow">
            Brochure pending
          </span>
          {"\n          "}
          <h2 className="brochure__detail-title">
            The current brochure is not yet published here
          </h2>
          {"\n          "}
          <p className="brochure__detail-desc">
            {"\n            Please contact Gaurikrit for a copy of the product brochure.\n          "}
          </p>
          {"\n          "}
          <div className="brochure__detail-actions">
            {"\n            "}
            <a className="btn btn--primary btn--lg" href="/contact/?interest=general">
              Contact Gaurikrit for the current product brochure
            </a>
            {"\n          "}
          </div>
          {"\n          "}
          <p className="brochure__detail-note">
            {"\n            In the meantime, product specifications for both formats are listed\n            on the Distemper and Emulsion detail pages.\n          "}
          </p>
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
{"\n    "}
    </>
  );
}
