/**
 * Site footer, back-to-top button and toast region.
 * Generated 1:1 from the previous PHP production build (includes/footer.php
 * rendered output). The copyright year renders per request, as in PHP.
 */
export default function SiteFooter() {
  return (
    <>
      <footer className="site-footer" id="footer">
        {"\n        "}
        <div className="container site-footer__main">
          {"\n            "}
          <div className="site-footer__brand">
            {"\n                "}
            <a href="/" className="brand brand--footer">
              {"\n                    "}
              <span className="brand__mark" data-official-image="/assets/brand/gaurikrit-logo-mark-sm.png">
                {"\n                        "}
                <img className="brand__official" src="/assets/brand/gaurikrit-logo-mark-sm.png" alt="Gaurikrit" width="36" height="36" />
                {"\n                        "}
                <span className="brand__fallback">
                  <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" className="brand__mark-svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
                    {"\n  "}
                    <title>
                      Gaurikrit cow mark
                    </title>
                    {"\n\n  "}
                    {/* Emblem — clean circle, haldi fill, forest outline */}
                    {"\n  "}
                    <circle cx="70" cy="70" r="60" fill="var(--haldi)" stroke="var(--forest)" strokeWidth="1.5" />
                    {"\n\n  "}
                    {/* Inner accent ring — very subtle, for restraint */}
                    {"\n  "}
                    <circle cx="70" cy="70" r="54" fill="none" stroke="var(--forest)" strokeWidth="0.8" opacity="0.35" />
                    {"\n\n  "}
                    <g fill="none" stroke="var(--forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {"\n\n    "}
                      {/* LEFT HORN — curves up and outward from the forehead, moderate length */}
                      {"\n    "}
                      <path d={"M 60 38\n             C 52 28, 42 22, 32 22\n             C 28 22, 26 24, 28 26\n             C 36 30, 46 32, 56 36"} />
                      {"\n\n    "}
                      {/* RIGHT HORN — mirror of left */}
                      {"\n    "}
                      <path d={"M 80 38\n             C 88 28, 98 22, 108 22\n             C 112 22, 114 24, 112 26\n             C 104 30, 94 32, 84 36"} />
                      {"\n\n    "}
                      {/* LEFT EAR — long, hanging out and slightly down */}
                      {"\n    "}
                      <path d={"M 56 46\n             C 44 50, 32 56, 24 64\n             C 28 66, 36 64, 44 60\n             C 50 56, 54 50, 58 48 Z"} />
                      {"\n\n    "}
                      {/* RIGHT EAR — mirror of left */}
                      {"\n    "}
                      <path d={"M 84 46\n             C 96 50, 108 56, 116 64\n             C 112 66, 104 64, 96 60\n             C 90 56, 86 50, 82 48 Z"} />
                      {"\n\n    "}
                      {/* HEAD — front-facing, prominent forehead, elongated face down to muzzle.
         Forehead bulges out at top, narrows through bridge, widens at muzzle, chin under. */}
                      {"\n    "}
                      <path d={"M 70 36\n             C 62 36, 56 40, 54 46\n             C 52 52, 52 60, 54 66\n             C 56 76, 60 86, 64 92\n             C 66 96, 74 96, 76 92\n             C 80 86, 84 76, 86 66\n             C 88 60, 88 52, 86 46\n             C 84 40, 78 36, 70 36 Z"} />
                      {"\n\n    "}
                      {/* FOREHEAD CENTER CREASE — subtle vertical line */}
                      {"\n    "}
                      <path d="M 70 40 L 70 52" strokeWidth="1.2" opacity="0.5" />
                      {"\n\n    "}
                      {/* FOREHEAD BULGE DEFINITION — subtle horizontal curve */}
                      {"\n    "}
                      <path d="M 64 44 Q 70 46, 76 44" strokeWidth="1.2" opacity="0.5" />
                      {"\n\n    "}
                      {/* MUZZLE BAND — separating muzzle from face bridge */}
                      {"\n    "}
                      <path d="M 58 76 Q 70 80, 82 76" strokeWidth="1.2" opacity="0.65" />
                      {"\n\n    "}
                      {/* MOUTH */}
                      {"\n    "}
                      <path d="M 62 90 Q 70 93, 78 90" strokeWidth="1.2" opacity="0.7" />
                      {"\n\n  "}
                    </g>
                    {"\n\n  "}
                    {/* EYES — two small filled dots, calm */}
                    {"\n  "}
                    <circle cx="62" cy="56" r="1.6" fill="var(--forest)" />
                    {"\n  "}
                    <circle cx="78" cy="56" r="1.6" fill="var(--forest)" />
                    {"\n\n  "}
                    {/* NOSTRILS — two small filled dots */}
                    {"\n  "}
                    <circle cx="64" cy="84" r="1.1" fill="var(--forest)" />
                    {"\n  "}
                    <circle cx="76" cy="84" r="1.1" fill="var(--forest)" />
                    {"\n\n"}
                  </svg>
                  {"\n"}
                </span>
                {"\n                    "}
              </span>
              {"\n                    "}
              <span className="brand__name">
                Gaurikrit
              </span>
              {"\n                "}
            </a>
            {"\n                "}
            <p className="site-footer__brandline">
              Good for Nature. Good for Life.
            </p>
            {"\n                "}
            <p className="site-footer__legal-name">
              Khurja, District Bulandshahr, Uttar Pradesh – 203131
            </p>
            {"\n            "}
          </div>
          {"\n            "}
          <nav className="site-footer__col site-footer__col--company" aria-label="Company">
            {"\n                "}
            <h4 className="site-footer__heading">
              Company
            </h4>
            {"\n                "}
            <a href="/">
              Home
            </a>
            {"\n                "}
            <a href="/about/">
              Our Story
            </a>
            {"\n                "}
            <a href="/colours/">
              Colours
            </a>
            {"\n                "}
            <a href="/sustainability/">
              Sustainability
            </a>
            {"\n                "}
            <a href="/sustainability/">
              Innovation
            </a>
            {"\n            "}
          </nav>
          {"\n            "}
          <nav className="site-footer__col" aria-label="Products">
            {"\n                "}
            <h4 className="site-footer__heading">
              Products
            </h4>
            {"\n                                    "}
            <a href="/products/#eco-paints">
              Eco-Paints
            </a>
            {"\n                                    "}
            <a href="/products/prakritik-distemper/">
              Distemper Paint
            </a>
            {"\n                                    "}
            <a href="/products/prakritik-emulsion/">
              Emulsion Paint
            </a>
            {"\n                                    "}
            <a href="/products/#cow-dung-logs">
              Cow-Dung Logs
            </a>
            {"\n                                    "}
            <a href="/products/#bio-briquettes">
              Bio-Briquettes
            </a>
            {"\n                                    "}
            <a href="/products/#utility-products">
              Eco Utility Products
            </a>
            {"\n                            "}
          </nav>
          {"\n            "}
          <nav className="site-footer__col site-footer__col--work" aria-label="Work with us">
            {"\n                "}
            <h4 className="site-footer__heading">
              Work With Us
            </h4>
            {"\n                "}
            <a href="/contact/">
              Partners
            </a>
            {"\n                "}
            <a href="/paint-calculator/">
              Painting Calculator
            </a>
            {"\n                "}
            <a href="/downloads/">
              Downloads
            </a>
            {"\n                "}
            <a href="/contact/">
              Contact
            </a>
            {"\n            "}
          </nav>
          {"\n            "}
          <div className="site-footer__col site-footer__col--contact">
            {"\n                "}
            <h4 className="site-footer__heading">
              Contact
            </h4>
            {"\n                "}
            <p className="site-footer__contact-line">
              {"\n                    "}
              <a href="mailto:seva@gaurikrit.com">
                {"seva@gaurikrit.com"}
              </a>
              {"\n                "}
            </p>
            {"\n                                    "}
            <p className="site-footer__contact-line">
              {"\n                        "}
              <a href="tel:+919999624446">
                +91 9999624446
              </a>
              {"\n                    "}
            </p>
            {"\n                                    "}
            <p className="site-footer__contact-line">
              {"\n                        "}
              <a href="tel:+919837638842">
                +91 9837638842
              </a>
              {"\n                    "}
            </p>
            {"\n                                "}
            <div className="site-footer__social" aria-label="Connect with Gaurikrit">
              {"\n                    "}
              <a className="site-footer__social-link" href="mailto:seva@gaurikrit.com" aria-label="Email Gaurikrit" title="Email seva@gaurikrit.com">
                {"\n                        "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {"\n                    "}
              </a>
              {"\n                                            "}
              <a className="site-footer__social-link" href="tel:+919999624446" aria-label="Call +91 9999624446" title="Call +91 9999624446">
                {"\n                            "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {"\n                        "}
              </a>
              {"\n                                            "}
              <a className="site-footer__social-link" href="tel:+919837638842" aria-label="Call +91 9837638842" title="Call +91 9837638842">
                {"\n                            "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {"\n                        "}
              </a>
              {"\n                                    "}
            </div>
            {"\n            "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className="site-footer__bottom">
          {"\n            "}
          <div className="container site-footer__bottom-inner">
            {"\n                "}
            <p>
              {"© 2026 Gaurikrit Bio Products (OPC) Private Limited. GSTIN: 09AAMCG8400F1ZK."}
            </p>
            {"\n                "}
            <p className="site-footer__bottom-deva" lang="hi" aria-label="Prakriti se, deewaron tak">
              {"प्रकृति से, दीवारों तक."}
            </p>
            {"\n            "}
          </div>
          {"\n        "}
        </div>
        {"\n    "}
      </footer>
      <button className="back-to-top" data-back-to-top="" aria-label="Back to top" hidden>
        {"\n        "}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
        {"\n    "}
      </button>
      <div className="toast-region" data-toast-region="" aria-live="polite" aria-atomic="true">
      </div>
    </>
  );
}
