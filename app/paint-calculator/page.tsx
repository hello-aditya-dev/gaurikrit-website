/**
 * /paint-calculator/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function Page() {
  return (
    <>
      <Meta {...PAGE_META.paintCalculator} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */\n  .editorial-image {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n\n  /* ===== HERO (V5: tighter top spacing for a balanced first screen) ===== */\n  .calc-hero { padding-top: calc(var(--header-h) + 1rem); padding-bottom: 1rem; }\n  @media (min-width: 1024px) { .calc-hero { padding-top: calc(var(--header-h) + 1.5rem); padding-bottom: 1.5rem; } }\n  .calc-hero__grid {\n    display: grid; gap: clamp(1.5rem, 3vw, 3rem);\n    grid-template-columns: minmax(0, 1fr); align-items: center;\n  }\n  @media (min-width: 1024px) { .calc-hero__grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }\n  @media (max-width: 1023px) { .calc-hero__plate { order: 5; max-width: 34rem; } }\n  .calc-hero__plate { margin: 0; }\n  .calc-hero__plate img {\n    display: block; width: 100%; height: auto;\n    border-radius: 0.1875rem; border: 1px solid var(--border);\n  }\n  .calc-hero__inner { display: grid; gap: 1rem; max-width: 60rem; }\n  .calc-hero__eyebrow {\n    display: inline-flex; align-items: center; gap: 0.5rem;\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;\n    text-transform: uppercase; color: var(--primary);\n  }\n  .calc-hero__eyebrow-dot {\n    display: inline-block; width: 0.375rem; height: 0.375rem;\n    border-radius: 50%; background: var(--haldi);\n  }\n  .calc-hero__title {\n    margin-top: 0.5rem; font-family: var(--font-display);\n    font-size: clamp(2.2rem, 5vw, 4rem); letter-spacing: -0.02em;\n    text-wrap: balance; line-height: 1.05;\n  }\n  .calc-hero__sub {\n    margin-top: 1rem; color: var(--fg-muted);\n    font-size: clamp(1rem, 2vw, 1.125rem); max-width: 60ch;\n  }\n\n  /* ===== CALCULATOR PAGE — V12: the tool IS the page. The decorative\n     sticky wall-scene (photo + never-driven SVG) is retired — the UI is\n     more important than the picture. Single column, max 60rem, generous\n     vertical rhythm; the four steps + result read as one quiet flow. ===== */\n  .calculator-page {\n    padding-top: clamp(1.5rem, 3vw, 2.5rem);\n    padding-bottom: clamp(4rem, 7vw, 6rem);\n    display: grid; gap: 2.5rem;\n    grid-template-columns: minmax(0, 60rem);\n    justify-content: center;\n  }\n\n  /* The actual calculator mount — JS builds the UI inside it. */\n  .calculator-page__steps { display: grid; gap: 1.5rem; }\n\n  .calc__cards { display: grid; gap: 0.875rem; margin-top: 1rem; }\n  @media (min-width: 640px) { .calc__cards { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }\n  .calc__card {\n    padding: 1.25rem 1.5rem;  /* V5: was 1rem 1.25rem */\n    border: 2px solid var(--border-strong);  /* V5: was 1.5px */\n    background: var(--paper); border-radius: var(--r-btn);\n    text-align: left; cursor: pointer; min-height: 44px;\n    display: flex; flex-direction: column; gap: 0.25rem;\n    transition: background var(--dur), border-color var(--dur), color var(--dur), transform var(--dur), box-shadow var(--dur);\n  }\n  .calc__card:hover {\n    border-color: var(--forest); color: var(--forest);\n    transform: translateY(-1px);  /* V5: subtle lift on hover */\n  }\n  .calc__card[aria-pressed=\"true\"] {\n    background: color-mix(in srgb, var(--haldi) 22%, var(--paper));  /* V5: 18% → 22% */\n    border-color: var(--forest); color: var(--forest);\n    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 30%, transparent);  /* V5: haldi ring */\n    transform: translateY(-1px);  /* V5: lift on selected */\n  }\n  .calc__card-title { font-weight: 700; font-size: 1.0625rem; }  /* V5: was 600 / 1rem */\n  .calc__card-desc  { font-size: 0.8125rem; color: var(--fg-muted); }\n\n  /* V5: progress indicator — larger dots, bolder type, clearer current/\n     done states. Bigger visual difference between selected/unselected. */\n  .calc__progress {\n    list-style: none; display: flex; gap: 0.75rem; margin: 0 0 2rem;\n    padding: 0; flex-wrap: wrap;\n  }\n  .calc__progress-item { display: flex; align-items: center; gap: 0.5rem; }\n  .calc__progress-btn {\n    background: transparent; border: 0; padding: 0;\n    display: flex; align-items: center; gap: 0.5rem;\n    cursor: pointer; color: var(--fg-muted);\n    font-size: 0.9375rem; font-weight: 600;  /* V5: was 0.875rem / 500 */\n  }\n  .calc__progress-btn[disabled] { cursor: not-allowed; opacity: 0.5; }\n  .calc__progress-dot {\n    display: inline-flex; align-items: center; justify-content: center;\n    width: 2rem; height: 2rem;  /* V5: was 1.5rem */\n    border-radius: 50%;\n    border: 2px solid var(--border-strong);  /* V5: was 1.5px */\n    font-family: var(--font-display); font-weight: 700; font-size: 0.8125rem;  /* V5: was 0.75rem */\n    color: var(--fg-muted);\n    transition: background var(--dur), border-color var(--dur), color var(--dur), box-shadow var(--dur), transform var(--dur);\n  }\n  .calc__progress-item.is-current .calc__progress-dot {\n    border-color: var(--forest); color: var(--forest);\n    background: color-mix(in srgb, var(--haldi) 22%, var(--paper));  /* V5: 18% → 22% */\n    box-shadow: 0 0 0 4px color-mix(in srgb, var(--haldi) 12%, transparent);  /* V5: halo */\n    transform: scale(1.05);  /* V5: subtle scale */\n  }\n  .calc__progress-item.is-done .calc__progress-dot {\n    background: var(--forest); border-color: var(--forest); color: var(--paper);\n    transform: scale(1.08);  /* V5: subtle scale */\n  }\n\n  .calc__step { padding: 0; background: transparent; border: 0; }\n  .calc__step-title {\n    font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2rem);\n    margin-bottom: 0.5rem;\n  }\n  .calc__step-help { color: var(--fg-muted); margin-bottom: 1rem; font-size: 0.9375rem; }\n  .calc__field { margin-bottom: 1.25rem; }\n  .calc__result-eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--haldi); }\n  .calc__result-list { display: grid; gap: 0; margin-top: 1rem; }\n  .calc__result-row {\n    display: flex; justify-content: space-between; align-items: baseline;\n    gap: 1rem; padding-block: 0.75rem;\n    border-bottom: 1px solid rgba(250, 248, 241, 0.18);\n  }\n  .calc__result-key { color: rgba(250, 248, 241, 0.78); font-size: 0.875rem; }\n  .calc__result-val {\n    font-family: var(--font-display); font-weight: 700; color: var(--haldi);\n    font-size: 1.125rem;\n  }\n  .calc__result-note {\n    margin-top: 1rem; font-size: 0.8125rem;\n    color: rgba(250, 248, 241, 0.6); line-height: 1.5;\n  }\n  .calc__result-cta-copy {\n    margin-top: 0.5rem; font-size: 0.9375rem; color: rgba(250, 248, 241, 0.85);\n  }\n  .calc__result-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }\n\n  /* Helper / contact aside at the bottom.\n     V5: hidden by default; revealed only when the result panel is visible\n     (i.e. when the user has completed all 4 steps). A small inline script\n     watches [data-calc-result] for the `hidden` attribute and toggles the\n     .is-shown class on this helper. */\n  .calc-helper {\n    display: none;  /* V5: hidden by default */\n    margin-top: 2.5rem; padding: 1.5rem;\n    background: var(--limewash); border-left: 3px solid var(--haldi);\n    border-radius: var(--r-input);\n  }\n  .calc-helper.is-shown { display: block; }  /* V5: shown when 4 steps complete */\n" }} />
{"\n\n"}
{/* ===== HERO (V5: tighter top spacing) ===== */}
{"\n"}
<section className="calc-hero bg-limewash" aria-labelledby="calc-title">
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
        Calculator
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="calc-hero__grid">
      {"\n      "}
      <div className="calc-hero__inner" data-reveal="">
        {"\n        "}
        <span className="calc-hero__eyebrow">
          {"\n          "}
          <span className="calc-hero__eyebrow-dot" aria-hidden="true">
          </span>
          {"\n          Plan your paint requirement\n        "}
        </span>
        {"\n        "}
        <hr className="calc-hero__rule" />
        {"\n        "}
        <h1 className="calc-hero__title" id="calc-title">
          Planning to paint?
        </h1>
        {"\n        "}
        <p className="calc-hero__sub">
          {"\n          Walk through four quick choices — what you are painting, where, which\n          Prakritik format, and how much wall area. We summarise the project for\n          you to send to Gaurikrit.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      {/* V19 §47: one clean realistic wall plate — the tool stays the page. */}
      {"\n      "}
      <figure className="calc-hero__plate" data-reveal="">
        {"\n        "}
        <picture>
          {"\n          "}
          <source type="image/avif" srcSet="/assets/images/ecosystem/colours-wall-640.avif 640w, /assets/images/ecosystem/colours-wall-960.avif 960w, /assets/images/ecosystem/colours-wall-1280.avif 1280w" sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <source type="image/webp" srcSet="/assets/images/ecosystem/colours-wall-640.webp 640w, /assets/images/ecosystem/colours-wall-960.webp 960w, /assets/images/ecosystem/colours-wall-1280.webp 1280w" sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" />
          {"\n          "}
          <img src="/assets/images/ecosystem/colours-wall-960.jpg" alt="Limewash wall interior — the surfaces your estimate covers" width="960" height="549" loading="eager" decoding="async" />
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
{/* ===== CALCULATOR PAGE — the tool is the page (V12: decorative
     wall-scene visual retired; single quiet column) ===== */}
{"\n"}
<section className="bg-limewash" style={{"paddingTop": "0"} as React.CSSProperties}>
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="calculator-page" data-reveal="">
      {"\n      "}
      {/* V15: print-only estimate sheet header — hidden on screen
           (app.css §41.4), revealed in print (§36.8). calculator.js
           stamps the "Prepared on" date line when a result is computed;
           the result panel below it prints the project values. */}
      {"\n      "}
      <div className="calc-print-sheet">
        {"\n        "}
        <p className="calc-print-sheet__brand">
          Gaurikrit Bio Products (OPC) Pvt Ltd
        </p>
        {"\n        "}
        <p className="calc-print-sheet__meta">
          {"seva@gaurikrit.com · +91 9999624446 · +91 9837638842"}
        </p>
        {"\n        "}
        <p className="calc-print-sheet__meta">
          Khurja, Bulandshahr, Uttar Pradesh 203131 · GSTIN 09AAMCG8400F1ZK
        </p>
        {"\n        "}
        <hr className="calc-print-sheet__rule" />
        {"\n        "}
        <p className="calc-print-sheet__title">
          Paint requirement summary
        </p>
        {"\n        "}
        <p className="calc-print-sheet__meta" data-print-date="">
        </p>
        {"\n        "}
        <p className="calc-print-sheet__foot">
          Generated from the Gaurikrit paint calculator. Coverage per listed product specifications. For an accurate estimate, contact Gaurikrit with these project details.
        </p>
        {"\n      "}
      </div>
      {"\n\n      "}
      {/* 4-step calculator mount */}
      {"\n      "}
      <div className="calculator-page__steps">
        {"\n        "}
        <script type="application/json" id="calculator-config" dangerouslySetInnerHTML={{ __html: "{\"enabled\":false,\"distemper\":{\"fresh\":{\"interior\":null,\"exterior\":null},\"repaint\":{\"interior\":null,\"exterior\":null}},\"emulsion\":{\"fresh\":{\"interior\":null,\"exterior\":null},\"repaint\":{\"interior\":null,\"exterior\":null}}}" }} />
        {"\n        "}
        <div data-calculator="">
        </div>
        {"\n\n        "}
        {/* V5: helper (post-result CTA) — hidden by default; revealed only
             after the calculator result panel becomes visible (4 steps
             complete). Inline script below toggles .is-shown. */}
        {"\n        "}
        <div className="calc-helper" data-calc-helper="">
          {"\n          "}
          <h2 className="calc-helper__title">
            Need a more specific estimate?
          </h2>
          {"\n          "}
          <p className="calc-helper__body">
            {"\n            Send the project summary to Gaurikrit and we will respond with what\n            we can practically supply for your site.\n          "}
          </p>
          {"\n          "}
          <div className="calc-helper__actions">
            {"\n            "}
            <a className="btn btn--secondary" href="/contact/?interest=bulk-project">
              Talk to Us
            </a>
            {"\n            "}
            <a className="btn btn--outline" href="/products/">
              Explore Products
            </a>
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
{/* V5: inline script — watches the calculator mount for the result panel
     becoming visible (hidden attribute removed). Toggles .is-shown on the
     .calc-helper so the post-result CTA appears only after 4 steps complete. */}
{"\n"}
<script  dangerouslySetInnerHTML={{ __html: "\n  (function () {\n    'use strict';\n    function setupCalcHelper() {\n      var helper = document.querySelector('[data-calc-helper]');\n      var mount = document.querySelector('[data-calculator]');\n      if (!helper || !mount) return;\n      function check() {\n        var result = mount.querySelector('[data-calc-result]');\n        if (result && !result.hasAttribute('hidden')) {\n          helper.classList.add('is-shown');\n        } else {\n          helper.classList.remove('is-shown');\n        }\n      }\n      if (typeof MutationObserver === 'function') {\n        var obs = new MutationObserver(check);\n        obs.observe(mount, { attributes: true, subtree: true, attributeFilter: ['hidden'] });\n      }\n      // Fallback poll in case MutationObserver is unavailable.\n      setInterval(check, 700);\n      check();\n    }\n    if (document.readyState === 'loading') {\n      document.addEventListener('DOMContentLoaded', setupCalcHelper);\n    } else {\n      setupCalcHelper();\n    }\n  })();\n" }} />
{"\n    "}
    </>
  );
}
