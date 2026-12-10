/**
 * Site header — skip link, primary header and mobile menu sheet.
 * Generated 1:1 from the previous PHP production build (includes/header.php
 * rendered output); the logo fallback illustration is inlined.
 */
export default function SiteHeader() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header" id="site-header" data-scrolled="false">
        {"\n        "}
        <div className="container site-header__inner">
          {"\n            "}
          <a href="/" className="brand" aria-label="Gaurikrit home">
            {"\n                "}
            <span className="brand__mark" data-official-image="/assets/brand/gaurikrit-logo-mark-sm.png">
              {"\n                    "}
              <img className="brand__official" src="/assets/brand/gaurikrit-logo-mark-sm.png" alt="Gaurikrit" width="36" height="36" />
              {"\n                    "}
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
              {"\n                "}
            </span>
            {"\n                "}
            <span className="brand__text">
              {"\n                    "}
              <span className="brand__name">
                Gaurikrit
              </span>
              {"\n                    "}
              <span className="brand__sub">
                Bio Products
              </span>
              {"\n                "}
            </span>
            {"\n            "}
          </a>
          {"\n\n            "}
          <nav className="site-nav" aria-label="Primary" data-spy="">
            {"\n                                                      "}
            <a href="/" className="site-nav__link" data-nav-link="/">
              Home
            </a>
            {"\n                                                                        "}
            <a href="/about/" className="site-nav__link" data-nav-link="/about/">
              Our Story
            </a>
            {"\n                                                                        "}
            {/* V18 §54: Products dropdown — real routes/anchors only. */}
            {"\n                    "}
            <div className="site-nav__item" data-nav-menu="">
              {"\n                        "}
              <button type="button" className="site-nav__link site-nav__link--parent" data-nav-link="/products/" aria-expanded="false" aria-haspopup="true" aria-controls="nav-products-menu">
                {"\n                            Products\n                            "}
                <svg className="site-nav__chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 3.5 5 6.5 8 3.5" />
                </svg>
                {"\n                        "}
              </button>
              {"\n                        "}
              <div className="nav-menu" id="nav-products-menu" hidden>
                {"\n                                                      "}
                <a href="/products/" className="nav-menu__link nav-menu__link--strong">
                  Product Ecosystem
                </a>
                {"\n                                                      "}
                <a href="/products/#eco-paints" className="nav-menu__link">
                  Eco-Paints
                </a>
                {"\n                                                      "}
                <a href="/products/prakritik-distemper/" className="nav-menu__link">
                  Distemper Paint
                </a>
                {"\n                                                      "}
                <a href="/products/prakritik-emulsion/" className="nav-menu__link">
                  Emulsion Paint
                </a>
                {"\n                                                      "}
                <a href="/colours/" className="nav-menu__link">
                  Colours
                </a>
                {"\n                                                      "}
                <a href="/products/#cow-dung-logs" className="nav-menu__link">
                  Cow-Dung Logs
                </a>
                {"\n                                                      "}
                <a href="/products/#bio-briquettes" className="nav-menu__link">
                  Bio-Briquettes
                </a>
                {"\n                                                      "}
                <a href="/products/#utility-products" className="nav-menu__link">
                  Eco Utility Products
                </a>
                {"\n                                                  "}
              </div>
              {"\n                    "}
            </div>
            {"\n                                                                        "}
            <a href="/sustainability/" className="site-nav__link" data-nav-link="/sustainability/">
              Sustainability
            </a>
            {"\n                                                                        "}
            <a href="/contact/" className="site-nav__link" data-nav-link="/contact/">
              Contact
            </a>
            {"\n                                              "}
          </nav>
          {"\n\n            "}
          <div className="site-header__actions">
            {"\n                "}
            <a href="/contact/" className="btn btn--primary btn--sm site-header__cta">
              Talk to Us
            </a>
            {"\n                "}
            <button className="menu-toggle" aria-label="Open menu" data-menu-toggle="" aria-expanded="false">
              {"\n                    "}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              {"\n                "}
            </button>
            {"\n            "}
          </div>
          {"\n        "}
        </div>
        {"\n    "}
      </header>
      <div className="mobile-menu" data-mobile-menu="" hidden>
        {"\n        "}
        <div className="mobile-menu__panel">
          {"\n            "}
          <div className="mobile-menu__head">
            {"\n                "}
            <span className="mobile-menu__title">
              Menu
            </span>
            {"\n                "}
            <button className="mobile-menu__close" aria-label="Close menu" data-menu-close="">
              {"\n                    "}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              {"\n                "}
            </button>
            {"\n            "}
          </div>
          {"\n            "}
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {"\n                                    "}
            <a href="/" className="mobile-menu__link" data-nav-link="/">
              Home
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                                                        "}
            <a href="/about/" className="mobile-menu__link" data-nav-link="/about/">
              Our Story
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                                                        "}
            <a href="/products/" className="mobile-menu__link" data-nav-link="/products/">
              Products
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                                          "}
            {/* V18 §54: the products sub-group under the Products link. */}
            {"\n                      "}
            <div className="mobile-menu__sub">
              {"\n                                                  "}
              <a href="/products/" className="mobile-menu__sub-link">
                Product Ecosystem
              </a>
              {"\n                                                  "}
              <a href="/products/#eco-paints" className="mobile-menu__sub-link">
                Eco-Paints
              </a>
              {"\n                                                  "}
              <a href="/products/prakritik-distemper/" className="mobile-menu__sub-link">
                Distemper Paint
              </a>
              {"\n                                                  "}
              <a href="/products/prakritik-emulsion/" className="mobile-menu__sub-link">
                Emulsion Paint
              </a>
              {"\n                                                  "}
              <a href="/colours/" className="mobile-menu__sub-link">
                Colours
              </a>
              {"\n                                                  "}
              <a href="/products/#cow-dung-logs" className="mobile-menu__sub-link">
                Cow-Dung Logs
              </a>
              {"\n                                                  "}
              <a href="/products/#bio-briquettes" className="mobile-menu__sub-link">
                Bio-Briquettes
              </a>
              {"\n                                                  "}
              <a href="/products/#utility-products" className="mobile-menu__sub-link">
                Eco Utility Products
              </a>
              {"\n                                              "}
            </div>
            {"\n                                                        "}
            <a href="/sustainability/" className="mobile-menu__link" data-nav-link="/sustainability/">
              Sustainability
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                                                        "}
            <a href="/contact/" className="mobile-menu__link" data-nav-link="/contact/">
              Contact
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                                                "}
          </nav>
          {"\n            "}
          {/* V16 §46: secondary utilities near the bottom of the menu.
                 Calculator + Downloads are contextual tools, not primary nav. */}
          {"\n            "}
          <div className="mobile-menu__utilities">
            {"\n                "}
            <p className="mobile-menu__utilities-label">
              Tools
            </p>
            {"\n                                    "}
            <a href="/paint-calculator/" className="mobile-menu__utility-link">
              Painting Calculator
            </a>
            {"\n                                    "}
            <a href="/downloads/" className="mobile-menu__utility-link">
              Downloads / Brochure
            </a>
            {"\n                            "}
          </div>
          {"\n            "}
          <div className="mobile-menu__foot">
            {"\n                "}
            <a href="/contact/" className="btn btn--primary btn--block">
              Talk to Us
            </a>
            {"\n            "}
          </div>
          {"\n        "}
        </div>
        {"\n    "}
      </div>
    </>
  );
}
