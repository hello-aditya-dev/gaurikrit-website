/**
 * BootScripts — loads the site's vanilla JS modules after React hydration.
 *
 * The previous PHP build included eight <script defer> tags at the end of
 * <body>; app.js boots every module. Two of the modules (marquee
 * duplication, calculator UI build) mutate the DOM structurally, so they
 * must never run before React hydration completes. This client component
 * injects the same scripts, in the same order, after mount.
 *
 * Dynamically inserted scripts with async=false download in parallel and
 * execute in insertion order — the exact semantics of `defer`.
 * app.js boots immediately because document.readyState is no longer
 * "loading" at that point.
 */
'use client';

import { useEffect } from 'react';

const SCRIPTS = [
  '/assets/js/navigation.js',
  '/assets/js/animations.js',
  '/assets/js/hero-carousel.js',
  '/assets/js/colour-study.js',
  '/assets/js/forms.js',
  '/assets/js/calculator.js',
  '/assets/js/story.js',
  '/assets/js/app.js',
];

declare global {
  interface Window {
    __gkBootScriptsLoaded?: boolean;
  }
}

export default function BootScripts() {
  useEffect(() => {
    if (window.__gkBootScriptsLoaded) return;
    window.__gkBootScriptsLoaded = true;
    for (const src of SCRIPTS) {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.body.appendChild(s);
    }
  }, []);

  return null;
}
