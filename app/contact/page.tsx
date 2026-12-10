/**
 * /contact/ — page body (main content) + page meta.
 * Generated 1:1 from the previous PHP production build; edit the JSX here.
 */
import { cookies } from 'next/headers';
import ContactForm from '@/components/ContactForm';
import { INTEREST_OPTIONS } from '@/lib/data';
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const interestParam = typeof params.interest === 'string' ? params.interest : '';
  const selectedInterest =
    interestParam !== '' && interestParam in INTEREST_OPTIONS ? interestParam : '';
  const token = (await cookies()).get('gk_csrf')?.value ?? '';
  return (
    <>
      <Meta {...PAGE_META.contact} />

{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  /* ===== HERO (V7: 7/5 — copy left, direct-lines plate right) ===== */\n  /* V20 §65: tightened ~15% — calm, not empty. */\n  .contact-hero {\n    padding-top: calc(var(--header-h) + clamp(1rem, 2.5vw, 1.75rem));\n    padding-bottom: clamp(1rem, 2.5vw, 1.75rem);\n  }\n  .contact-hero__container {\n    display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start;\n  }\n  @media (min-width: 1024px) {\n    .contact-hero__container { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: center; }\n  }\n  .contact-hero__lockup { max-width: 42rem; display: flex; flex-direction: column; gap: 0.625rem; }\n  .contact-hero__eyebrow {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;\n    text-transform: uppercase; color: var(--primary);\n  }\n  .contact-hero__title {\n    font-family: var(--font-display); font-size: clamp(2.2rem, 5vw, 4rem);\n    line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance;\n    margin-top: 0.5rem;\n  }\n  .contact-hero__sub {\n    margin-top: 1rem; font-size: clamp(1rem, 2vw, 1.125rem);\n    color: var(--fg-muted); line-height: 1.65; max-width: 60ch;\n  }\n  /* V7: direct contact information as a visual object — more useful than\n     decorative art. Visible at ALL viewports (mobile users need it first). */\n  .contact-direct {\n    display: flex; flex-direction: column; gap: 0;\n    background: var(--paper);\n    border: 1px solid var(--border);\n    border-radius: var(--r-panel);\n    box-shadow: 0 2px 12px -4px rgba(32, 30, 25, 0.06);\n    padding: 1.5rem 1.5rem 1.25rem;\n  }\n  @media (min-width: 768px) { .contact-direct { padding: 2rem 2rem 1.5rem; } }\n  .contact-direct__head {\n    display: flex; align-items: center; gap: 0.75rem;\n    padding-bottom: 1rem; border-bottom: 1px solid var(--border);\n  }\n  .contact-direct__mark { width: 44px; height: 44px; flex: none; object-fit: contain; }\n  .contact-direct__brand {\n    font-family: var(--font-deva); font-size: 1rem; color: var(--haldi-deep);\n    line-height: 1.2;\n  }\n  .contact-direct__brand small {\n    display: block; font-family: var(--font-sans); font-size: 0.625rem;\n    font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;\n    color: var(--fg-muted); margin-top: 0.125rem;\n  }\n  .contact-direct__row {\n    padding: 0.875rem 0; border-bottom: 1px solid var(--border);\n    display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.125rem;\n  }\n  .contact-direct__row:last-child { border-bottom: 0; }\n  .contact-direct__row dt {\n    font-size: 0.6875rem; font-weight: 700; letter-spacing: 0.18em;\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .contact-direct__row dd { font-size: 1rem; color: var(--fg); }\n  .contact-direct__row dd a {\n    color: var(--primary); text-decoration: none; font-weight: 600;\n    min-height: 24px; display: inline-block;\n  }\n  .contact-direct__row dd a:hover { text-decoration: underline; }\n\n  /* ===== CONTACT SECTION (5 / 7 — info left, form right) ===== */\n  .contact-section { padding-top: clamp(1.5rem, 3vw, 2.5rem); }\n\n  /* Contact info as a modern plate / ledger (ruled rows, no card chrome). */\n  .contact-info {\n    padding: 0; background: transparent; border: 0;\n    border-top: 1px solid var(--border); border-radius: 0; box-shadow: none;\n  }\n  .contact-info__row {\n    padding-block: 1.125rem; border-bottom: 1px solid var(--border);\n    display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.25rem;\n    align-items: baseline;\n  }\n  @media (min-width: 640px) {\n    .contact-info__row { grid-template-columns: 11rem 1fr; gap: 1rem; }\n  }\n  /* V5: bolder labels + bumped letter-spacing for premium scannability. */\n  .contact-info__row dt {\n    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em;  /* V5 */\n    text-transform: uppercase; color: var(--fg-muted);\n  }\n  .contact-info__row dd { font-size: 1rem; color: var(--fg); }  /* V5: was 0.9375rem */\n  .contact-info__row dd a { color: var(--primary); text-decoration: none; }\n  .contact-info__row dd a:hover { text-decoration: underline; }\n  .contact-info__address { white-space: pre-line; }\n  /* V7: subtle links instead of redundant CTA buttons. */\n  .contact-info__links {\n    margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border);\n    display: flex; flex-wrap: wrap; gap: 0.625rem; align-items: center;\n    font-size: 0.875rem; color: var(--fg-muted);\n  }\n  .contact-info__links a { color: var(--primary); text-decoration: none; font-weight: 600; }\n  .contact-info__links a:hover { text-decoration: underline; }\n  .contact-info__links span { color: var(--border-strong); }\n\n  /* Form (right). V5: subtle border + soft shadow to distinguish from\n     the left plate; clearer focus states on inputs. */\n  .contact-form {\n    background: var(--paper); border: 1px solid var(--border);\n    border-radius: var(--r-panel); padding: 2rem;  /* V5: was 1.5rem */\n    box-shadow: 0 8px 24px -8px rgba(34, 36, 27, 0.12);  /* V5 */\n  }\n  @media (min-width: 768px) { .contact-form { padding: 2.5rem; } }  /* V5: was 2rem */\n  .contact-form-card__intro {\n    font-size: 0.875rem; color: var(--fg-muted); margin-bottom: 1.5rem;\n  }\n  .contact-form-card__intro .req { color: var(--mitti); }\n  .form-grid { gap: 1.5rem; }  /* V5: was 1.25rem */\n  /* V5: clearer focus states on form fields. */\n  .contact-form .form-input,\n  .contact-form .form-select,\n  .contact-form .form-textarea {\n    transition: border-color var(--dur), box-shadow var(--dur);\n  }\n  .contact-form .form-input:focus,\n  .contact-form .form-select:focus,\n  .contact-form .form-textarea:focus {\n    outline: 0;\n    border-color: var(--forest);\n    box-shadow: 0 0 0 3px color-mix(in srgb, var(--haldi) 25%, transparent);\n  }\n  /* V5: supporting CTAs as small text links below the form (not buttons). */\n  .contact-form__foot-links {\n    margin-top: 1.5rem; padding-top: 1.25rem;\n    border-top: 1px solid var(--border);\n    display: flex; flex-wrap: wrap; gap: 0.625rem; align-items: center;\n    font-size: 0.875rem; color: var(--fg-muted);\n  }\n  .contact-form__foot-links a {\n    color: var(--primary); text-decoration: none; font-weight: 600;\n  }\n  .contact-form__foot-links a:hover { text-decoration: underline; }\n  .contact-form__foot-links span { color: var(--border-strong); }\n" }} />
{"\n\n"}
{/* ===== HERO (V7: 7/5 — copy left, direct-lines plate right) ===== */}
{"\n"}
<section className="contact-hero bg-limewash" aria-labelledby="contact-title">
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
        Contact
      </span>
      {"\n    "}
    </nav>
    {"\n    "}
    <div className="contact-hero__container" data-reveal="">
      {"\n      "}
      <div className="contact-hero__lockup">
        {"\n        "}
        <span className="contact-hero__eyebrow">
          {"\n          "}
          <span className="contact-hero__eyebrow-dot" aria-hidden="true">
          </span>
          {"\n          Get in touch\n        "}
        </span>
        {"\n        "}
        <hr className="contact-hero__rule" />
        {"\n        "}
        <h1 className="contact-hero__title" id="contact-title">
          Talk to Gaurikrit
        </h1>
        {"\n        "}
        <p className="contact-hero__sub">
          {"\n          For product questions, project requirements or partnership enquiries,\n          contact Gaurikrit directly or send a message below.\n        "}
        </p>
        {"\n      "}
      </div>
      {"\n      "}
      <dl className="contact-direct" data-reveal="">
        {"\n        "}
        <div className="contact-direct__head">
          {"\n          "}
          <img className="contact-direct__mark" src="/assets/brand/gaurikrit-logo-mark-sm.png" alt="Gaurikrit brand mark" width="44" height="44" loading="eager" decoding="async" />
          {"\n          "}
          <div className="contact-direct__brand">
            {"\n            गौरीकृत\n            "}
            <small>
              Gaurikrit Bio Products
            </small>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n        "}
        <div className="contact-direct__row">
          {"\n          "}
          <dt>
            Email
          </dt>
          {"\n          "}
          <dd>
            {"\n            "}
            <a href="mailto:seva@gaurikrit.com">
              {"seva@gaurikrit.com"}
            </a>
            {"\n            "}
            <button type="button" className="copy-btn" data-copy="seva@gaurikrit.com" aria-label="Copy email address">
              {"\n              "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {"\n              "}
              <span className="copy-btn__label">
                Copy
              </span>
              {"\n            "}
            </button>
            {"\n          "}
          </dd>
          {"\n        "}
        </div>
        {"\n                  "}
        <div className="contact-direct__row">
          {"\n            "}
          <dt>
            Phone
          </dt>
          {"\n            "}
          <dd>
            {"\n              "}
            <a href="tel:+919999624446">
              +91 9999624446
            </a>
            {"\n              "}
            <button type="button" className="copy-btn" data-copy="+919999624446" aria-label="Copy phone number">
              {"\n                "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {"\n                "}
              <span className="copy-btn__label">
                Copy
              </span>
              {"\n              "}
            </button>
            {"\n            "}
          </dd>
          {"\n          "}
        </div>
        {"\n                  "}
        <div className="contact-direct__row">
          {"\n            "}
          <dt>
            Phone (alternate)
          </dt>
          {"\n            "}
          <dd>
            {"\n              "}
            <a href="tel:+919837638842">
              +91 9837638842
            </a>
            {"\n              "}
            <button type="button" className="copy-btn" data-copy="+919837638842" aria-label="Copy phone number">
              {"\n                "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {"\n                "}
              <span className="copy-btn__label">
                Copy
              </span>
              {"\n              "}
            </button>
            {"\n            "}
          </dd>
          {"\n          "}
        </div>
        {"\n                "}
        <div className="contact-direct__row">
          {"\n          "}
          <dt>
            Location
          </dt>
          {"\n          "}
          <dd>
            Khurja, District Bulandshahr
            <br />
            Uttar Pradesh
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
{"\n\n"}
{/* ===== CONTACT SECTION — 5 / 7 (info left / form right) ===== */}
{"\n"}
<section className="section section--paper" style={{"paddingTop": "clamp(2rem, 4vw, 3rem)"} as React.CSSProperties}>
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="contact-section" data-reveal="">
      {"\n      "}
      {/* LEFT — company info / contact plate */}
      {"\n      "}
      <aside>
        {"\n        "}
        <span className="contact-hero__eyebrow">
          Company
        </span>
        {"\n        "}
        {/* V20 §62-63: the hero plate above already surfaces email,
             phones and address with copy buttons — this lower panel keeps
             ONLY the registered-company facts (no duplication). */}
        {"\n        "}
        <h2 className="spec-sheet__title" style={{"marginTop": "0.5rem"} as React.CSSProperties}>
          Registered company
        </h2>
        {"\n\n        "}
        <dl className="contact-info">
          {"\n          "}
          <div className="contact-info__row">
            {"\n            "}
            <dt>
              Legal name
            </dt>
            {"\n            "}
            <dd>
              Gaurikrit Bio Products (OPC) Private Limited
            </dd>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="contact-info__row">
            {"\n            "}
            <dt>
              Brand name
            </dt>
            {"\n            "}
            <dd>
              Gaurikrit
            </dd>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="contact-info__row">
            {"\n            "}
            <dt>
              GSTIN
            </dt>
            {"\n            "}
            <dd>
              09AAMCG8400F1ZK
            </dd>
            {"\n          "}
          </div>
          {"\n          "}
          <div className="contact-info__row">
            {"\n            "}
            <dt>
              Registered address
            </dt>
            {"\n            "}
            <dd className="contact-info__address">
              {"House No. 55\nVillage Khuriyawali\nPost Arniya\nKhurja\nDistrict Bulandshahr\nUttar Pradesh – 203131\nIndia"}
            </dd>
            {"\n          "}
          </div>
          {"\n        "}
        </dl>
        {"\n\n        "}
        {/* V20 §94: canonical public labels — Partners, Painting Calculator. */}
        {"\n        "}
        <p className="contact-info__links">
          {"\n          "}
          <a href="/contact/">
            Partners
          </a>
          {"\n          "}
          <span aria-hidden="true">
            ·
          </span>
          {"\n          "}
          <a href="/paint-calculator/">
            Painting Calculator
          </a>
          {"\n        "}
        </p>
        {"\n      "}
      </aside>
      {"\n\n      "}
      {/* RIGHT — enquiry form */}
      {"\n      "}
      <ContactForm token={token} selectedInterest={selectedInterest} />
      {"\n    "}
    </div>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n\n"}
{/* ============================================================
     PARTNERSHIPS — merged from /for-business/ (V48)
     The partner audience list, brought into the Contact page.
     ============================================================ */}
{"\n"}
<section className="section section--paper" aria-labelledby="partner-audiences-title">
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="section-heading section-heading--left" data-reveal="" style={{"maxWidth": "48rem", "marginBottom": "2rem"} as React.CSSProperties}>
      {"\n      "}
      <span className="section-heading__eyebrow">
        Partnerships
      </span>
      {"\n      "}
      <h2 className="section-heading__title" id="partner-audiences-title">
        Who Gaurikrit works with
      </h2>
      {"\n      "}
      <p className="section-heading__desc">
        {"\n        Distribution, dealership, architecture, contracting, institutional, industrial and sustainability partnerships around the Gaurikrit material ecosystem.\n      "}
      </p>
      {"\n    "}
    </div>
    {"\n    "}
    <div data-reveal-stagger="" style={{"display": "flex", "flexWrap": "wrap", "gap": "0.75rem"} as React.CSSProperties}>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Distributors
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Dealers
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Architects
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Contractors
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Institutions
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Industries
      </span>
      {"\n              "}
      <span style={{"display": "inline-flex", "alignItems": "center", "padding": "0.625rem 1.25rem", "background": "var(--paper-warm)", "border": "1px solid var(--border)", "borderRadius": "var(--r-pill)", "fontSize": "0.875rem", "fontWeight": "600", "color": "var(--forest)"} as React.CSSProperties}>
        Sustainability Partners
      </span>
      {"\n          "}
    </div>
    {"\n    "}
    <p style={{"marginTop": "1.5rem", "fontSize": "0.875rem", "color": "var(--fg-muted)", "lineHeight": "1.6", "textAlign": "justify"} as React.CSSProperties}>
      {"\n      For bulk enquiries, distribution partnerships, institutional procurement or Gaushala collaboration, use the enquiry form above and select the relevant interest area. Gaurikrit responds to all legitimate business enquiries.\n    "}
    </p>
    {"\n  "}
  </div>
  {"\n"}
</section>
{"\n    "}
    </>
  );
}
