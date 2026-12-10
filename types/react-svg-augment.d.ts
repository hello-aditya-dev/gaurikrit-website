import 'react';

declare module 'react' {
  // The site's SVG icons use the global `hidden` attribute (toggled by
  // hero-carousel.js via the `hidden` IDL property). React DOM renders it
  // through to the attribute; the stock SVGAttributes type just misses it.
  interface SVGAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    hidden?: boolean;
  }
}
