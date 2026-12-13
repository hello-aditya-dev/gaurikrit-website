/**
 * /for-business/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { cookies } from 'next/headers';
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default async function Page() {
  // V114: static-export preview prerenders this page — cookies() would block
  // it. The form cannot POST on GitHub Pages anyway; production unchanged.
  const token = process.env.NEXT_OUTPUT_EXPORT
    ? ''
    : ((await cookies()).get('gk_csrf')?.value ?? '');
  return (
    <>
      <Meta {...PAGE_META.forBusiness} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== Editorial image reset (V4 — NO mix-blend-mode, NO blur filters) ===== */\n  .editorial-image {\n    display: block;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n\n  /* ===== HERO (V23: text left / 2x2 client-artwork tile grid right) ===== */\n  .biz-hero { padding-top: calc(var(--header-h) + 2rem); padding-bottom: 2rem; }\n  @media (min-width: 1024px) { .biz-hero { padding-bottom: 2rem; } }\n  .biz-hero__container { display: grid; gap: 2rem; align-items: center; }\n  @media (min-width: 1024px) {\n    .biz-hero__container { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }\n  }\n  .biz-hero__lockup { max-width: 42rem; }\n  .biz-hero__art { padding: 0; background: none; border: 0;\n    aspect-ratio: 686 / 388; /* V49: reserve the tile-grid height so\n    nothing below shifts when the four images decode in. */ }\n  /* V23: four s in a 2x2 mat grid —\n     same reading as the homepage portfolio; nothing cropped (16:9 tiles\n     + object-fit:contain keep every label/claim fully visible). */\n  .biz-hero__ecosystem {\n    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 4px;\n    width: 100%; /* V49: definite width from first layout - as a flex item\n       it shrink-to-fit until the images decoded, snapping 11px -> 686px. */\n  }\n  .biz-hero__tile {\n    margin: 0; overflow: hidden;\n    background: var(--paper-warm);\n    border: 1px solid var(--border); border-radius: 0.25rem;\n    aspect-ratio: 16 / 9;\n  }\n  .biz-hero__tile picture { display: block; width: 100%; height: 100%; margin: 0; }\n  .biz-hero__tile img {\n    display: block; width: 100%; height: 100%;\n    object-fit: contain; object-position: center;\n  }\n\n  /* ===== AUDIENCES ===== */\n  .biz-audiences-section { padding-block: var(--section-y); }\n  .biz-audiences__head { max-width: 48rem; margin-bottom: 2.5rem; }\n\n  /* ===== PRACTICAL SECTION ===== */\n  .biz-practical { padding-block: var(--section-y); }\n  .biz-practical__grid {\n    display: grid; gap: 2rem; align-items: start;\n  }\n  @media (min-width: 768px) {\n    .biz-practical__grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3rem; }\n  }\n  .biz-practical__head { max-width: 36rem; }\n  .biz-practical__title {\n    font-family: var(--font-display); font-size: clamp(1.75rem, 4vw, 2.5rem);\n    line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance;\n  }\n  .biz-practical__body {\n    margin-top: 1rem; color: var(--fg-muted); line-height: 1.65;\n  }\n  .biz-practical__list {\n    display: grid; gap: 0;\n    border-top: 1px solid var(--border);\n  }\n  .biz-practical__item {\n    display: grid; gap: 0.5rem; padding: 1rem 0;\n    border-bottom: 1px solid var(--border);\n    grid-template-columns: minmax(0, 1fr);\n  }\n  @media (min-width: 768px) {\n    .biz-practical__item { grid-template-columns: 14rem 1fr; gap: 1rem; align-items: baseline; }\n  }\n  .biz-practical__item-label {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .biz-practical__item-hint { font-size: 0.9375rem; color: var(--fg); }\n\n  /* ===== FORM ===== */\n  .biz-form-section { padding-block: var(--section-y); }\n  .biz-form-layout__aside { display: flex; flex-direction: column; gap: 1.5rem; }\n  .biz-form-layout__aside .help-cta { padding: 1.5rem; }\n  .biz-form-card {\n    background: var(--paper); border: 1px solid var(--border);\n    border-radius: var(--r-panel); padding: 2rem;\n    box-shadow: 0 8px 24px -8px rgba(34, 36, 27, 0.12);\n  }\n  @media (min-width: 768px) { .biz-form-card { padding: 2.5rem; } }\n  .biz-form-card__intro { font-size: 0.875rem; color: var(--fg-muted); margin-bottom: 2rem; }\n  .biz-form-card__intro .req { color: var(--mitti); }\n  .form-grid { gap: 1.5rem; }\n  .biz-form-card .form-input,\n  .biz-form-card .form-select,\n  .biz-form-card .form-textarea {\n    transition: border-color var(--dur), box-shadow var(--dur);\n  }\n  .biz-form-card .form-input:focus,\n  .biz-form-card .form-select:focus,\n  .biz-form-card .form-textarea:focus {\n    outline: 0;\n    border-color: var(--forest);\n    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 25%, transparent);\n  }\n  .biz-aside-card {\n    border-top: 1px solid var(--border); padding: 0; background: transparent;\n  }\n  .biz-aside-card__row { padding-block: 1rem; border-bottom: 1px solid var(--border); }\n  .biz-aside-card dt { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fg-muted); }\n" }} />
{"\n\n"}
{/* ===== HERO (V16 §41: "Build with Gaurikrit." — the whole ecosystem) ===== */}
{"\n"}
<section className="biz-hero bg-limewash" aria-labelledby="biz-title">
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
        Partners
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="biz-hero__container" data-hero-enter="">
      {"\n      "}
      <div className="biz-hero__lockup">
        {"\n        "}
        <span className="biz-hero__eyebrow">
          <span className="biz-hero__eyebrow-dot" aria-hidden="true">
          </span>
          Partners
        </span>
        {"\n        "}
        <hr className="biz-hero__rule" />
        {"\n        "}
        <h1 className="biz-hero__title" id="biz-title">
          Build with Gaurikrit
        </h1>
        {"\n        "}
        <p className="biz-hero__sub">
          {"\n          For distributors, dealers, architects, contractors, institutions,\n          industries and sustainability partners. Talk to us about\n          Eco-Paints today — and the Cow-Dung Logs, Bio-Briquettes and Eco Utility Products\n          directions as they develop. Bio-Briquettes and Eco Utility Products\n          are Futureline product directions, not yet in production.\n        "}
        </p>
        {"\n        "}
        <div className="biz-hero__ctas">
          {"\n          "}
          <a className="btn btn--primary btn--lg" href="#enquire">
            Discuss a Project
          </a>
          {"\n          "}
          <a className="btn btn--secondary" href="/products/">
            Explore the Ecosystem
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className="biz-hero__art" aria-hidden="true">
        {"\n        "}
        <div className="biz-hero__ecosystem" role="img" aria-label="The Gaurikrit material ecosystem — Eco-Paints, Cow-Dung Logs, Bio-Briquettes (Futureline) and Eco Utility Products (Futureline)">
          {"\n          "}
          <figure className="biz-hero__tile">
            {"\n            "}
            <picture>
              <source type="image/avif" srcSet="/assets/images/ecosystem/eco-paints-pair-640.avif 640w, /assets/images/ecosystem/eco-paints-pair-960.avif 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <source type="image/webp" srcSet="/assets/images/ecosystem/eco-paints-pair-640.webp 640w, /assets/images/ecosystem/eco-paints-pair-960.webp 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <img src="/assets/images/ecosystem/eco-paints-pair-960.jpg" alt="" width="1280" height="800" loading="lazy" decoding="async" />
            </picture>
            {"\n          "}
          </figure>
          {"\n          "}
          <figure className="biz-hero__tile">
            {"\n            "}
            <picture>
              <source type="image/avif" srcSet="/assets/images/ecosystem/gocast-material-640.avif 640w, /assets/images/ecosystem/gocast-material-960.avif 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <source type="image/webp" srcSet="/assets/images/ecosystem/gocast-material-640.webp 640w, /assets/images/ecosystem/gocast-material-960.webp 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <img src="/assets/images/ecosystem/gocast-material-960.jpg" alt="" width="960" height="640" loading="lazy" decoding="async" />
            </picture>
            {"\n          "}
          </figure>
          {"\n          "}
          <figure className="biz-hero__tile">
            {"\n            "}
            <picture>
              <source type="image/avif" srcSet="/assets/images/ecosystem/gbp-bio-briquettes-640.avif 640w, /assets/images/ecosystem/gbp-bio-briquettes-960.avif 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <source type="image/webp" srcSet="/assets/images/ecosystem/gbp-bio-briquettes-640.webp 640w, /assets/images/ecosystem/gbp-bio-briquettes-960.webp 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <img src="/assets/images/ecosystem/gbp-bio-briquettes-960.jpg" alt="" width="1024" height="1024" loading="lazy" decoding="async" />
            </picture>
            {"\n          "}
          </figure>
          {"\n          "}
          <figure className="biz-hero__tile">
            {"\n            "}
            <picture>
              <source type="image/avif" srcSet="/assets/images/ecosystem/showcase-utility-640.avif 640w, /assets/images/ecosystem/showcase-utility-960.avif 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <source type="image/webp" srcSet="/assets/images/ecosystem/showcase-utility-640.webp 640w, /assets/images/ecosystem/showcase-utility-960.webp 960w" sizes="(min-width: 1024px) 34vw, calc(100vw - 2.5rem)" />
              <img src="/assets/images/ecosystem/showcase-utility-960.jpg" alt="" width="1022" height="1095" loading="lazy" decoding="async" />
            </picture>
            {"\n          "}
          </figure>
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
{/* ===== AUDIENCES — four audience cards. ===== */}
{"\n"}
<section className="section section--paper biz-audiences-section" aria-labelledby="audiences-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="biz-audiences__head section-heading section-heading--left" data-reveal="">
      {"\n      "}
      <span className="section-heading__eyebrow">
        Who this is for
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="audiences-title">
        Partner with a material ecosystem
      </h2>
      {"\n    "}
    </div>
    {"\n\n    "}
    <div className="biz-audiences" data-reveal-stagger="">
      {"\n        "}
      <div className="audience-card">
        {"\n          "}
        <span className="audience-card__num">
          01
        </span>
        {"\n          "}
        <h3 className="audience-card__title">
          Distributors & Dealers
        </h3>
        {"\n          "}
        <p className="audience-card__desc">
          Bring Gaurikrit Eco-Paint — and future Gaurikrit families — to your market.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="audience-card">
        {"\n          "}
        <span className="audience-card__num">
          02
        </span>
        {"\n          "}
        <h3 className="audience-card__title">
          Architects & Contractors
        </h3>
        {"\n          "}
        <p className="audience-card__desc">
          Discuss product and project requirements for residential, commercial, or institutional work.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="audience-card">
        {"\n          "}
        <span className="audience-card__num">
          03
        </span>
        {"\n          "}
        <h3 className="audience-card__title">
          Institutions, CSR & NGOs
        </h3>
        {"\n          "}
        <p className="audience-card__desc">
          Talk to Gaurikrit about institutional or sustainability-led projects.
        </p>
        {"\n        "}
      </div>
      {"\n        "}
      <div className="audience-card">
        {"\n          "}
        <span className="audience-card__num">
          04
        </span>
        {"\n          "}
        <h3 className="audience-card__title">
          Industries & Sustainability Partners
        </h3>
        {"\n          "}
        <p className="audience-card__desc">
          Explore collaboration around cow-dung-based bio-products and material directions.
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
{/* ===== PRACTICAL SECTION — universal enquiry details ===== */}
{"\n"}
<section className="section section--limewash biz-practical" aria-labelledby="include-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="biz-practical__grid" data-reveal="">
      {"\n      "}
      <div className="biz-practical__head">
        {"\n        "}
        <span className="biz-hero__eyebrow">
          <span className="biz-hero__eyebrow-dot" aria-hidden="true">
          </span>
          Practical
        </span>
        {"\n        "}
        <h2 className="biz-practical__title" id="include-title">
          Include these details for a faster response
        </h2>
        {"\n        "}
        <p className="biz-practical__body">
          {"\n          A few practical details up front let us respond with what we can\n          supply — for paint projects, pack sizes and format; for the other\n          directions, scale and requirement.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <ul className="biz-practical__list">
        {"\n        "}
        <li className="biz-practical__item">
          {"\n          "}
          <span className="biz-practical__item-label">
            Interest
          </span>
          {"\n          "}
          <span className="biz-practical__item-hint">
            Eco-Paints, Cow-Dung Logs, Bio-Briquettes, Eco Utility Products, distribution or collaboration
          </span>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="biz-practical__item">
          {"\n          "}
          <span className="biz-practical__item-label">
            City / market
          </span>
          {"\n          "}
          <span className="biz-practical__item-hint">
            Where the requirement is located
          </span>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="biz-practical__item">
          {"\n          "}
          <span className="biz-practical__item-label">
            Use case / requirement
          </span>
          {"\n          "}
          <span className="biz-practical__item-hint">
            What your organisation needs
          </span>
          {"\n        "}
        </li>
        {"\n        "}
        <li className="biz-practical__item">
          {"\n          "}
          <span className="biz-practical__item-label">
            Approximate quantity
          </span>
          {"\n          "}
          <span className="biz-practical__item-hint">
            If known
          </span>
          {"\n        "}
        </li>
        {"\n      "}
      </ul>
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ===== FORM (12-col) ===== */}
{"\n"}
<section className="section section--paper biz-form-section" id="enquire" aria-labelledby="form-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="biz-form-layout" data-reveal="">
      {"\n      "}
      {/* LEFT 4 col: heading/help/direct contact */}
      {"\n      "}
      <aside className="biz-form-layout__aside">
        {"\n        "}
        <div>
          {"\n          "}
          <span className="biz-form-card__eyebrow">
            Project enquiry
          </span>
          {"\n          "}
          <h2 className="biz-form-card__title" id="form-title">
            Discuss a Project
          </h2>
          {"\n          "}
          <p className="biz-form-card__note">
            {"\n            Tell us about the project or the partnership. We will respond with\n            what we can practically supply — for paint projects, pack sizes\n            and format; for the other directions, scale and availability.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className="help-cta">
          {"\n          "}
          <h3 className="help-cta__title">
            Prefer to talk first?
          </h3>
          {"\n          "}
          <p className="help-cta__sub">
            {"\n            Call +91 9999624446 or email seva@gaurikrit.com.\n          "}
          </p>
          {"\n          "}
          <div className="help-cta__btn">
            {"\n            "}
            <a className="btn btn--secondary btn--block" href="/contact/">
              Contact Gaurikrit
            </a>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        <dl className="biz-aside-card">
          {"\n        "}
          <div className="biz-aside-card__row">
            {"\n          "}
            <dt>
              Phone
            </dt>
            {"\n          "}
            <dd>
              <a href="tel:+919999624446">
                +91 9999624446
              </a>
            </dd>
            {"\n        "}
          </div>
          {"\n        "}
          <div className="biz-aside-card__row">
            {"\n          "}
            <dt>
              Phone (alternate)
            </dt>
            {"\n          "}
            <dd>
              <a href="tel:+919837638842">
                +91 9837638842
              </a>
            </dd>
            {"\n        "}
          </div>
          {"\n          "}
          <div className="biz-aside-card__row">
            {"\n            "}
            <dt>
              Email
            </dt>
            {"\n            "}
            <dd>
              <a href="mailto:seva@gaurikrit.com">
                {"seva@gaurikrit.com"}
              </a>
            </dd>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="biz-aside-card__row">
            {"\n            "}
            <dt>
              Location
            </dt>
            {"\n            "}
            <dd>
              Khurja, District Bulandshahr
            </dd>
            {"\n          "}
          </div>
          {"\n        "}
        </dl>
        {"\n      "}
      </aside>
      {"\n\n      "}
      {/* RIGHT 8 col: form fields */}
      {"\n\n      "}
      {/* data-static-preview: forms.js opens a pre-filled mailto draft
           instead of POSTing (no PHP endpoint on the static build). */}
      {"\n      "}
      <form className="biz-form-card" action="/api/business-enquiry" method="post" data-business-form="" noValidate>
        <input type="hidden" name="csrf_token" value={token} />
        {"\n        "}
        <p className="biz-form-card__intro">
          {"\n          Fields marked "}
          <span className="req">
            *
          </span>
          {" are required.\n        "}
        </p>
        {"\n\n        "}
        <div className="form-grid">
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-name">
              {"Name "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-name" name="name" required maxLength={80} autoComplete="name" />
            {"\n            "}
            <div className="form-error" data-error-for="name" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-phone">
              {"Phone "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <input className="form-input" type="tel" id="biz-phone" name="phone" required maxLength={20} autoComplete="tel" placeholder="+91 ..." />
            {"\n            "}
            <div className="form-error" data-error-for="phone" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-email">
              {"Email "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <input className="form-input" type="email" id="biz-email" name="email" required maxLength={254} autoComplete="email" />
            {"\n            "}
            <div className="form-error" data-error-for="email" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-organisation">
              Organisation
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-organisation" name="organisation" maxLength={120} autoComplete="organization" />
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-role">
              Role
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-role" name="role" maxLength={80} autoComplete="organization-title" />
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-city">
              {"City "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-city" name="city" required maxLength={80} autoComplete="address-level2" />
            {"\n            "}
            <div className="form-error" data-error-for="city" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-interest">
              {"Interest "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <select className="form-select" id="biz-interest" name="interest" required data-interest-toggle="" defaultValue="">
              {"\n              "}
              <option value="" disabled>
                Choose…
              </option>
              {"\n                "}
              <option value="general">
                General enquiry
              </option>
              {"\n                "}
              <option value="eco-paints">
                Eco-Paints
              </option>
              {"\n                "}
              <option value="distemper">
                Distemper Paint
              </option>
              {"\n                "}
              <option value="emulsion">
                Emulsion Paint
              </option>
              {"\n                "}
              <option value="gocast-logs">
                Cow-Dung Logs
              </option>
              {"\n                "}
              <option value="bio-coal-logs">
                Bio-Briquettes
              </option>
              {"\n                "}
              <option value="utility-products">
                Eco Utility Products
              </option>
              {"\n                "}
              <option value="bulk-project">
                Bulk / Project
              </option>
              {"\n                "}
              <option value="business-partnership">
                Business Partnership
              </option>
              {"\n                "}
              <option value="gaushala-collaboration">
                Gaushala Collaboration
              </option>
              {"\n            "}
            </select>
            {"\n            "}
            <div className="form-error" data-error-for="interest" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          {/* V20 §60: paint-specific fields shown ONLY for Eco-Paints
               interest (progressive enhancement — present in the no-JS
               default markup, hidden by JS for non-paint interests). */}
          {"\n          "}
          <div className="form-field" data-paint-fields="">
            {"\n            "}
            <label className="form-label" htmlFor="biz-wall-area">
              Approximate wall area
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-wall-area" name="wall_area" maxLength={60} inputMode="numeric" placeholder="sq.ft., if you have a number" />
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field" data-paint-fields="">
            {"\n            "}
            <label className="form-label" htmlFor="biz-paint-format">
              Paint format
            </label>
            {"\n            "}
            <select className="form-select" id="biz-paint-format" name="paint_format">
              {"\n              "}
              <option value="">
                Not sure yet
              </option>
              {"\n              "}
              <option value="distemper">
                Distemper Paint
              </option>
              {"\n              "}
              <option value="emulsion">
                Emulsion Paint
              </option>
              {"\n            "}
            </select>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field">
            {"\n            "}
            <label className="form-label" htmlFor="biz-requirement">
              Approximate requirement
            </label>
            {"\n            "}
            <input className="form-input" type="text" id="biz-requirement" name="approximate_requirement" maxLength={100} placeholder="Quantity or scale, if known." />
            {"\n          "}
          </div>
          {"\n          "}
          <div className="form-field form-field--full">
            {"\n            "}
            <label className="form-label" htmlFor="biz-message">
              {"About the project "}
              <span className="req">
                *
              </span>
            </label>
            {"\n            "}
            <textarea className="form-textarea" id="biz-message" name="message" required maxLength={2000} rows={6} placeholder="Tell us what you need, where it is required, and what you would like to discuss.">
            </textarea>
            {"\n            "}
            <div className="form-error" data-error-for="message" role="alert">
            </div>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className="calc-actions">
          {"\n          "}
          <button type="submit" className="btn btn--primary btn--lg">
            {"\n            "}
            <span data-submit-label="">
              Discuss a Project
            </span>
            {"\n          "}
          </button>
          {"\n        "}
        </div>
        {"\n      "}
      </form>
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
