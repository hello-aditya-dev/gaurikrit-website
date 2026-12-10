/**
 * Contact enquiry form (contact page right column).
 * Ported from the previous PHP production build; posts to /api/contact
 * with a CSRF double-submit cookie token and a honeypot field.
 * The interest select is data-driven from INTEREST_OPTIONS and can be
 * pre-selected via /contact/?interest=<slug>.
 */
import { INTEREST_OPTIONS } from '@/lib/data';

export default function ContactForm({ token, selectedInterest }: { token: string; selectedInterest: string }) {
  return (
    <form className="contact-form" action="/api/contact" method="post" data-contact-form="" noValidate>
      {"\n        "}
      <p className="contact-form-card__intro">
        {"\n          Fields marked "}
        <span className="req">
          *
        </span>
        {" are required.\n        "}
      </p>
      {"\n        "}
      <input type="hidden" name="csrf_token" value={token} />
      {"        "}
      <div className="form-honeypot" aria-hidden="true">
        {"\n          "}
        <label htmlFor="contact-company-hp">
          Company (leave this blank)
        </label>
        {"\n          "}
        <input type="text" id="contact-company-hp" name="company" tabIndex={-1} autoComplete="off" />
        {"\n        "}
      </div>
      {"\n\n        "}
      <div className="form-grid">
        {"\n          "}
        <div className="form-field">
          {"\n            "}
          <label className="form-label" htmlFor="contact-name">
            {"Name "}
            <span className="req">
              *
            </span>
          </label>
          {"\n            "}
          <input className="form-input" type="text" id="contact-name" name="name" required maxLength={80} autoComplete="name" />
          {"\n            "}
          <div className="form-error" data-error-for="name" role="alert">
          </div>
          {"\n          "}
        </div>
        {"\n          "}
        <div className="form-field">
          {"\n            "}
          <label className="form-label" htmlFor="contact-phone">
            Phone
          </label>
          {"\n            "}
          <input className="form-input" type="tel" id="contact-phone" name="phone" maxLength={20} autoComplete="tel" placeholder="+91 ..." />
          {"\n            "}
          <div className="form-error" data-error-for="phone" role="alert">
          </div>
          {"\n          "}
        </div>
        {"\n          "}
        <div className="form-field">
          {"\n            "}
          <label className="form-label" htmlFor="contact-email">
            {"Email "}
            <span className="req">
              *
            </span>
          </label>
          {"\n            "}
          <input className="form-input" type="email" id="contact-email" name="email" required maxLength={254} autoComplete="email" />
          {"\n            "}
          <div className="form-error" data-error-for="email" role="alert">
          </div>
          {"\n          "}
        </div>
        {"\n          "}
        <div className="form-field">
          {"\n            "}
          <label className="form-label" htmlFor="contact-interest">
            {"Enquiry is about "}
            <span className="req">
              *
            </span>
          </label>
          {"\n            "}
          <select className="form-select" id="contact-interest" name="interest" required defaultValue={selectedInterest}>
        <option value="" disabled>{'Choose…'}</option>
        {Object.entries(INTEREST_OPTIONS).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
          {"\n            "}
          <div className="form-error" data-error-for="interest" role="alert">
          </div>
          {"\n          "}
        </div>
        {"\n          "}
        <div className="form-field form-field--full">
          {"\n            "}
          <label className="form-label" htmlFor="contact-message">
            {"Message "}
            <span className="req">
              *
            </span>
          </label>
          {"\n            "}
          <textarea className="form-textarea" id="contact-message" name="message" required maxLength={2000} rows={6} placeholder="Tell us what you need or would like to discuss.">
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
            Send Enquiry
          </span>
          {"\n          "}
        </button>
        {"\n        "}
      </div>
      {"\n\n        "}
      {/* V5: supporting CTAs as small text links below the form — no
             longer competing as buttons with the form's submit. */}
      {"\n        "}
      <p className="contact-form__foot-links">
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
    </form>
  );
}
