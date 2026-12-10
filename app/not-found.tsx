/**
 * Branded 404 page — "This wall hasn't been painted yet."
 * Generated 1:1 from the previous PHP production build (404.php). Renders
 * for every unmatched route with a 404 status; the root layout supplies
 * the page-error-404 body class (set by proxy.ts for unknown paths).
 */
import SealImage from '@/components/SealImage';
import { Meta } from '@/lib/seo';
import { PAGE_META } from '@/lib/pagemeta';

export default function NotFound() {
  return (
    <>
      <Meta {...PAGE_META.error404} />
{"\n"}
<style  dangerouslySetInnerHTML={{ __html: "\n  .error-page {\n    min-height: 80vh; min-height: 80dvh; display: flex; align-items: center; justify-content: flex-start;\n    text-align: left; padding-block: clamp(3rem, 8vw, 6rem);\n    padding-top: calc(var(--header-h) + 3rem);\n    position: relative; overflow: hidden;\n  }\n  /* V4: field-botanicals SVG kept as small decorative accent at low opacity. */\n  .error-page__bg {\n    position: absolute; right: -2rem; top: 50%; transform: translateY(-50%);\n    width: 22rem; height: 22rem; opacity: 0.08; z-index: 0;\n    pointer-events: none; color: var(--forest);\n  }\n  @media (max-width: 768px) {\n    .error-page__bg { width: 14rem; height: 14rem; right: -3rem; opacity: 0.06; }\n  }\n  .error-page__inner {\n    position: relative; z-index: 1; max-width: 40rem;\n  }\n  /* V4: use the real official logo mark (696×700) for the brand seal.\n     Falls back to the gaurikrit-cow-mark SVG if the PNG is missing. */\n  .error-page__seal {\n    position: relative;\n    width: 4rem; height: 4rem; margin: 0 0 1.5rem;\n    display: flex; align-items: center; justify-content: center;\n    background: transparent; /* V26: the official mark carries genuine alpha — no plate */\n    border-radius: var(--r-card);\n    overflow: hidden;\n  }\n  .error-page__seal .error-page__seal-img {\n    position: absolute; inset: 0;\n    width: 100%; height: 100%;\n    object-fit: contain;\n    padding: 0.375rem;\n    z-index: 2;\n  }\n  .error-page__seal .error-page__seal-fallback {\n    position: absolute; inset: 0; z-index: 1;\n    display: flex; align-items: center; justify-content: center;\n    color: var(--forest);\n  }\n  .error-page__seal .error-page__seal-fallback svg { width: 70%; height: 70%; }\n  .error-page__code {\n    font-family: var(--font-display); font-size: clamp(3rem, 10vw, 5.5rem);\n    font-weight: 700; color: var(--primary); line-height: 1;\n    letter-spacing: -0.02em;\n  }\n  .error-page__deva {\n    font-family: var(--font-deva); font-size: clamp(1.25rem, 2.5vw, 1.625rem);\n    color: var(--haldi-deep); margin-top: 0.75rem;\n  }\n  .error-page__msg {\n    font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.25rem);\n    margin-top: 1.25rem; color: var(--fg); line-height: 1.2;\n    text-wrap: balance;\n  }\n  .error-page__sub {\n    margin-top: 1.25rem; font-size: 1rem; color: var(--fg-muted);\n    line-height: 1.7; max-width: 50ch;\n  }\n  .error-page__actions {\n    margin-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem;\n  }\n  @media (min-width: 480px) {\n    .error-page__actions { flex-direction: row; align-items: center; }\n  }\n" }} />
{"\n\n"}
<section className="error-page bg-limewash" aria-labelledby="error-title">
  {"\n  "}
  <div className="error-page__bg" aria-hidden="true">
    {"\n    "}
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
      {"\n  "}
      <title>
        Field botanicals
      </title>
      {"\n\n  "}
      <g fill="none" stroke="var(--forest)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {"\n\n    "}
        {/* ===== SPECIMEN 1: GRASS SPRIG (left) ===== */}
        {"\n    "}
        {/* Main stem — long, slightly curving */}
        {"\n    "}
        <path d="M 40 200 L 40 60" strokeWidth="1.3" />
        {"\n\n    "}
        {/* Long curved blades — alternate along the stem */}
        {"\n    "}
        <path d={"M 40 180 C 28 175, 22 165, 26 152\n             C 36 162, 42 172, 40 180 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 40 155 C 52 150, 58 140, 54 127\n             C 44 137, 38 147, 40 155 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 40 130 C 28 125, 22 115, 26 102\n             C 36 112, 42 122, 40 130 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 40 105 C 52 100, 58 90, 54 77\n             C 44 87, 38 97, 40 105 Z"} strokeWidth="1.1" />
        {"\n    "}
        {/* Small upper leaf */}
        {"\n    "}
        <path d={"M 40 80 C 35 75, 36 67, 42 61\n             C 40 71, 40 75, 40 80 Z"} strokeWidth="1" />
        {"\n    "}
        {/* Tip — slender awn */}
        {"\n    "}
        <path d="M 40 60 C 38 56, 40 50, 44 48" strokeWidth="1.1" />
        {"\n\n    "}
        {/* Leaf vein accents — subtle interior lines on the larger blades */}
        {"\n    "}
        <path d="M 40 178 C 34 170, 30 162, 28 156" strokeWidth="0.7" opacity="0.45" />
        {"\n    "}
        <path d="M 40 128 C 34 120, 30 112, 28 106" strokeWidth="0.7" opacity="0.45" />
        {"\n\n    "}
        {/* Root suggestion — three small marks at the base */}
        {"\n    "}
        <path d="M 40 200 L 38 207" strokeWidth="0.9" opacity="0.55" />
        {"\n    "}
        <path d="M 40 200 L 42 207" strokeWidth="0.9" opacity="0.55" />
        {"\n    "}
        <path d="M 40 200 L 40 209" strokeWidth="0.9" opacity="0.55" />
        {"\n\n\n    "}
        {/* ===== SPECIMEN 2: LEAFY BRANCH (center) ===== */}
        {"\n    "}
        {/* Main stem — taller */}
        {"\n    "}
        <path d="M 110 200 L 110 50" strokeWidth="1.3" />
        {"\n\n    "}
        {/* Side branch offshoots — alternate, short */}
        {"\n    "}
        <path d="M 110 175 L 100 168" strokeWidth="1" />
        {"\n    "}
        <path d="M 110 150 L 122 142" strokeWidth="1" />
        {"\n    "}
        <path d="M 110 125 L 100 118" strokeWidth="1" />
        {"\n    "}
        <path d="M 110 100 L 122 92" strokeWidth="1" />
        {"\n    "}
        <path d="M 110 75 L 100 68" strokeWidth="1" />
        {"\n\n    "}
        {/* Leaves — alternate along stem, curved teardrop shapes */}
        {"\n    "}
        <path d={"M 110 175 C 92 170, 84 162, 88 150\n             C 100 162, 108 170, 110 175 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 110 150 C 128 145, 136 137, 132 125\n             C 120 137, 112 145, 110 150 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 110 125 C 92 120, 84 112, 88 100\n             C 100 112, 108 120, 110 125 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 110 100 C 128 95, 136 87, 132 75\n             C 120 87, 112 95, 110 100 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 110 75 C 95 70, 90 62, 95 54\n             C 105 64, 110 70, 110 75 Z"} strokeWidth="1" />
        {"\n\n    "}
        {/* Leaf veins on alternate leaves */}
        {"\n    "}
        <path d="M 110 173 C 100 165, 94 159, 88 153" strokeWidth="0.7" opacity="0.45" />
        {"\n    "}
        <path d="M 110 148 C 120 140, 126 134, 132 128" strokeWidth="0.7" opacity="0.45" />
        {"\n    "}
        <path d="M 110 123 C 100 115, 94 109, 88 103" strokeWidth="0.7" opacity="0.45" />
        {"\n    "}
        <path d="M 110 98 C 120 90, 126 84, 132 78" strokeWidth="0.7" opacity="0.45" />
        {"\n\n    "}
        {/* Tip bud — small terminal leaf */}
        {"\n    "}
        <path d={"M 110 50 C 106 46, 110 40, 114 42\n             C 114 46, 112 50, 110 50 Z"} strokeWidth="1.1" />
        {"\n\n\n    "}
        {/* ===== SPECIMEN 3: SEED HEAD (right) ===== */}
        {"\n    "}
        {/* Stem */}
        {"\n    "}
        <path d="M 180 200 L 180 95" strokeWidth="1.3" />
        {"\n\n    "}
        {/* Lower leaves at base — paired */}
        {"\n    "}
        <path d={"M 180 165 C 168 161, 164 153, 168 143\n             C 176 153, 180 161, 180 165 Z"} strokeWidth="1.1" />
        {"\n    "}
        <path d={"M 180 165 C 192 161, 196 153, 192 143\n             C 184 153, 180 161, 180 165 Z"} strokeWidth="1.1" />
        {"\n\n    "}
        {/* Mid leaves — smaller, slightly higher up */}
        {"\n    "}
        <path d={"M 180 135 C 170 131, 166 125, 170 117\n             C 178 125, 180 131, 180 135 Z"} strokeWidth="1" />
        {"\n    "}
        <path d={"M 180 135 C 190 131, 194 125, 190 117\n             C 182 125, 180 131, 180 135 Z"} strokeWidth="1" />
        {"\n\n    "}
        {/* SEED HEAD — oval cluster shape */}
        {"\n    "}
        <ellipse cx="180" cy="80" rx="9" ry="18" strokeWidth="1.3" />
        {"\n\n    "}
        {/* AWNS — long thin bristles out the top of the seed head */}
        {"\n    "}
        <g strokeWidth="0.8" opacity="0.7">
          {"\n      "}
          <path d="M 174 65 C 172 58, 172 50, 174 44" />
          {"\n      "}
          <path d="M 180 65 L 180 40" />
          {"\n      "}
          <path d="M 186 65 C 188 58, 188 50, 186 44" />
          {"\n      "}
          <path d="M 170 68 C 166 62, 162 56, 160 50" />
          {"\n      "}
          <path d="M 190 68 C 194 62, 198 56, 200 50" />
          {"\n    "}
        </g>
        {"\n\n  "}
      </g>
      {"\n\n  "}
      {/* SEED GRAINS — small filled ellipses inside the seed head for accent */}
      {"\n  "}
      <g fill="var(--forest)" stroke="none">
        {"\n    "}
        <ellipse cx="175" cy="72" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="185" cy="72" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="180" cy="78" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="175" cy="84" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="185" cy="84" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="180" cy="90" rx="1.5" ry="2.2" />
        {"\n    "}
        <ellipse cx="177" cy="96" rx="1.2" ry="1.8" />
        {"\n    "}
        <ellipse cx="183" cy="96" rx="1.2" ry="1.8" />
        {"\n  "}
      </g>
      {"\n\n"}
    </svg>
    {"\n  "}
  </div>
  {"\n  "}
  <div className="container">
    {"\n    "}
    <div className="error-page__inner" data-reveal="">
      {"\n      "}
      <div className="error-page__seal" aria-hidden="true">
        {"\n        "}
<SealImage />
        {"\n        "}
        <span className="error-page__seal-fallback">
          {"\n          "}
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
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
          {"\n        "}
        </span>
        {"\n      "}
      </div>
      {"\n      "}
      <p className="error-page__code">
        404
      </p>
      {"\n      "}
      <p className="error-page__deva">
        {"गौरीकृत"}
      </p>
      {"\n      "}
      <h1 className="error-page__msg" id="error-title">
        This Wall Hasn't Been Painted Yet
      </h1>
      {"\n      "}
      <p className="error-page__sub">
        {"\n        The page you were looking for is not here. The wall it would have\n        painted hasn't been finished — or the URL has moved. Head back to the\n        Gaurikrit homepage, or explore Prakritik Paint directly.\n      "}
      </p>
      {"\n      "}
      <div className="error-page__actions">
        {"\n        "}
        <a className="btn btn--primary btn--lg" href="/">
          Back to Home
        </a>
        {"\n        "}
        <a className="btn btn--outline btn--lg" href="/products/">
          Explore Products
        </a>
        {"\n        "}
        <a className="btn btn--outline btn--lg" href="/contact/">
          Contact
        </a>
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
