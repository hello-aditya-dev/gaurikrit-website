'use client';

/**
 * 404 page brand seal image.
 *
 * Ported from the previous PHP build's 404.php, where the seal <img>
 * carried an inline onerror handler ("this.style.visibility='hidden'")
 * so a missing logo never shows a broken-image icon — the coded cow-mark
 * fallback SVG behind it stays visible instead. Event handlers require a
 * Client Component, hence this file.
 */
export default function SealImage() {
  return (
    <img
      className="error-page__seal-img"
      src="/assets/brand/gaurikrit-logo-mark.png"
      alt=""
      width="696"
      height="700"
      loading="eager"
      decoding="async"
      onError={(e) => {
        e.currentTarget.style.visibility = 'hidden';
      }}
    />
  );
}
