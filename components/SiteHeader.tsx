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
            {"\n        "}
            <a href="/" className="site-nav__link" data-nav-link="/">
              Home
            </a>
            {"\n        "}
            <a href="/about/" className="site-nav__link" data-nav-link="/about/">
              Our Story
            </a>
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
                {"\n                            "}
                <a href="/products/" className="nav-menu__link nav-menu__link--strong">
                  Product Ecosystem
                </a>
                {"\n                            "}
                <div className="nav-menu__group">
                  {"\n                            "}
                  <a href="/products/#eco-paints" className="nav-menu__link nav-menu__link--group">
                    Eco-Paints
                  </a>
                  {"\n                            "}
                  <div className="nav-menu__sub">
                    {"\n                                "}
                    <a href="/products/distemper/" className="nav-menu__link nav-menu__link--sub">
                      Distemper Paint
                    </a>
                    {"\n                                "}
                    <a href="/products/emulsion/" className="nav-menu__link nav-menu__link--sub">
                      Emulsion Paint
                    </a>
                    {"\n                            "}
                  </div>
                  {"\n                        "}
                </div>
                {"\n                            "}
                <a href="/colours/" className="nav-menu__link">
                  Colours
                </a>
                {"\n                            "}
                <a href="/products/#cow-dung-logs" className="nav-menu__link">
                  Cow-Dung Logs
                </a>
                {"\n                            "}
                <a href="/products/#bio-briquettes" className="nav-menu__link">
                  Bio-Briquettes
                </a>
                {"\n                            "}
                <a href="/products/#utility-products" className="nav-menu__link">
                  Eco Utility Products
                </a>
                {"\n                        "}
              </div>
              {"\n                    "}
            </div>
            {"\n        "}
            <a href="/sustainability/" className="site-nav__link" data-nav-link="/sustainability/">
              Sustainability
            </a>
            {"\n        "}
            <a href="/contact/" className="site-nav__link" data-nav-link="/contact/">
              Contact
            </a>
            {"\n            "}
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
            {"\n                "}
            <a href="/" className="mobile-menu__link" data-nav-link="/">
              Home
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                "}
            <a href="/about/" className="mobile-menu__link" data-nav-link="/about/">
              Our Story
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                "}
            <a href="/products/" className="mobile-menu__link" data-nav-link="/products/">
              Products
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                      "}
            <div className="mobile-menu__sub">
              {"\n                          "}
              <a href="/products/" className="mobile-menu__sub-link">
                Product Ecosystem
              </a>
              {"\n                          "}
              <a href="/products/#eco-paints" className="mobile-menu__sub-link mobile-menu__sub-link--group">
                Eco-Paints
              </a>
              {"\n                          "}
              <div className="mobile-menu__sub-sub">
                {"\n                            "}
                <a href="/products/distemper/" className="mobile-menu__sub-link mobile-menu__sub-link--nested">
                  Distemper Paint
                </a>
                {"\n                            "}
                <a href="/products/emulsion/" className="mobile-menu__sub-link mobile-menu__sub-link--nested">
                  Emulsion Paint
                </a>
                {"\n                          "}
              </div>
              {"\n                          "}
              <a href="/colours/" className="mobile-menu__sub-link">
                Colours
              </a>
              {"\n                          "}
              <a href="/products/#cow-dung-logs" className="mobile-menu__sub-link">
                Cow-Dung Logs
              </a>
              {"\n                          "}
              <a href="/products/#bio-briquettes" className="mobile-menu__sub-link">
                Bio-Briquettes
              </a>
              {"\n                          "}
              <a href="/products/#utility-products" className="mobile-menu__sub-link">
                Eco Utility Products
              </a>
              {"\n                      "}
            </div>
            {"\n                "}
            <a href="/sustainability/" className="mobile-menu__link" data-nav-link="/sustainability/">
              Sustainability
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n                "}
            <a href="/contact/" className="mobile-menu__link" data-nav-link="/contact/">
              Contact
              <span className="mobile-menu__arrow">
                →
              </span>
            </a>
            {"\n            "}
          </nav>
          {"\n            "}
          {/* V16 §46: secondary utilities near the bottom of the menu. */}
          {"\n            "}
          <div className="mobile-menu__utilities">
            {"\n                "}
            <p className="mobile-menu__utilities-label">
              Tools
            </p>
            {"\n                    "}
            <a href="/paint-calculator/" className="mobile-menu__utility-link">
              Painting Calculator
            </a>
            {"\n                    "}
            <a href="/downloads/" className="mobile-menu__utility-link">
              Downloads / Brochure
            </a>
            {"\n            "}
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
