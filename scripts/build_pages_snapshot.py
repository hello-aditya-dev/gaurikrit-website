#!/usr/bin/env python3
"""Build the GitHub Pages preview snapshot (deployed to the
`launch-preview` branch — Pages serves branch-root content under the
project-page prefix /gaurikrit-website/).

Strategy:
- consume the TRUE static export (out/ — built with NEXT_BASE_PATH +
  NEXT_OUTPUT_EXPORT, see next.config.ts) instead of crawling a server: in
  export mode Next's router is generated for a purely static host, so React
  hydration works on GitHub Pages;
- PREFIX every root-absolute path (href/src/srcset/content and the escaped
  RSC payload strings) with the Pages base /gaurikrit-website — mirrors
  next.config basePath, keeps React Router matching and hydration alive;
- rewrite the production domain in HTML metadata/JSON-LD to the Pages
  base — the preview then presents itself consistently;
- robots.txt / sitemap.xml / llms*.txt are copied VERBATIM: they must keep
  the real production URLs;
- CSS (relative font urls) and JS are copied verbatim;
- add .nojekyll so GitHub Pages serves the underscored /_next/ dirs.

Usage: npm run build && npm start, then python3 scripts/build_pages_snapshot.py
"""
import os, re, shutil, urllib.request, urllib.error

# V114: the preview server runs with NEXT_BASE_PATH=/gaurikrit-website (see
# next.config.ts) so the crawled HTML already carries Next's own base-prefixed
# router/payload URLs; crawl the prefixed paths.
BASE = 'http://localhost:3000' + (os.environ.get('NEXT_BASE_PATH') or '')
OUT = '/tmp/pages-snapshot'
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_BASE = 'https://hello-aditya-dev.github.io/gaurikrit-website'

ROUTES = ['', 'about/', 'colours/', 'contact/', 'downloads/', 'for-business/',
          'innovation/', 'paint-calculator/', 'products/',
          'products/distemper/', 'products/emulsion/',
          'sustainability/', 'why-eco-paint/']

# quoted root-absolute path: skip /api/ (only exists on the Node server),
# skip protocol-relative //, and never let the path group cross a tag
# boundary (a bare `<` or `>` inside p would pair one attribute's closing
# quote with the next tag's opening quote and eat `"><img src=`).
# V114 — BASE-PREFIX strategy. Pages serves the project at /gaurikrit-website/,
# so every root-absolute path must gain that base: HTML attributes AND the RSC
# flight payload (hrefs, route segments, srcSets). The old relative rewriting
# (`./`, `../`) produced payload hrefs like "./products/" — invalid ABSOLUTE
# paths as far as React Router is concerned, so the router never matched the
# URL, hydration died silently and every interactive element (dropdown, mobile
# menu, carousels) stopped working. Prefixing with the base mirrors Next's own
# `basePath` behaviour and keeps the DOM and the payload consistent.
BASE_PREFIX = '/gaurikrit-website'

def rewrite_html(body: str) -> str:
    # quoted/parenthesised root-absolute path: attributes (href/src/srcset/
    # content), inline styles url(...), and every escaped-quote form inside
    # the RSC payload. Skip //, /api/ (no such route on Pages), paths that
    # already carry the base, and the self-closing-tag slash (`"/>` — quote
    # followed by the tag-close slash, NOT a path).
    body = re.sub(r'(["\'(])/(?!api/|/|gaurikrit-website|>)',
                  r'\1' + BASE_PREFIX + '/', body)
    # srcset candidates #2+: separated by ", " so the quote-boundary pass
    # above cannot see them.
    body = body.replace(', /assets/', ', ' + BASE_PREFIX + '/assets/')
    body = body.replace(', /_next/', ', ' + BASE_PREFIX + '/_next/')
    # canonical/og/JSON-LD carry the request host (http://localhost:3000
    # when crawled locally) — rewrite to the Pages base. Any absolute
    # production URLs embedded in content get the same treatment.
    body = body.replace('http://localhost:3000/', PAGES_BASE + '/')
    body = body.replace('http://localhost:3000', PAGES_BASE)
    body = body.replace('https://gaurikrit.com/', PAGES_BASE + '/')
    body = body.replace('https://gaurikrit.com', PAGES_BASE)
    return body

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)

# --- 1. consume the true static export -----------------------------------------
# Build with: NEXT_BASE_PATH=/gaurikrit-website NEXT_OUTPUT_EXPORT=1 npm run build
# (next.config.ts gates `output: 'export'` + basePath on these env vars). In
# export mode the router is generated for a purely static host — the crawl-
# based snapshot could not emulate that, and React's flight queue never
# initialised (enqueueModel crash → silent no-hydration → no interactivity).
EXPORT = os.path.join(REPO, 'out')
if not os.path.isdir(EXPORT):
    raise SystemExit('no out/ directory — run: NEXT_BASE_PATH=%s NEXT_OUTPUT_EXPORT=1 npm run build'
                     % BASE_PREFIX)
shutil.copytree(EXPORT, OUT, dirs_exist_ok=True)
print('static export copied:', OUT)

# --- 2. rewrite the HTML ---------------------------------------------------------
n_abs_left, n_domain_left = 0, 0
html_files = [os.path.join(root, f) for root, _, fs in os.walk(OUT) for f in fs if f.endswith('.html')]
for hf in html_files:
    body = rewrite_html(open(hf, encoding='utf-8').read())

    # V114: React cannot hydrate under the Pages sub-path — the flight queue
    # consumer crashes (enqueueModel) and React's error path WIPES the whole
    # server-rendered DOM (header gone, empty shell). Root-cause tested: the
    # identical export hydrates perfectly at a domain root. So the preview
    # ships WITHOUT React at all: pure static HTML + the site's eight vanilla
    # modules (the previous PHP build's model). Everything interactive —
    # dropdown, mobile menu, carousels, scroll-spy, forms UI — is vanilla JS
    # by design, so the preview keeps full interactivity with zero hydration
    # risk. Strip:
    #   - external React runtime chunks (_next/*),
    #   - inline flight payload pushes (self.__next_f),
    #   - the Turbopack chunk registry bootstrap,
    #   - the React runtime marker script,
    #   - preload/modulepreload links pointing into _next.
    body = re.sub(r'<script[^>]*\ssrc="[^"]*_next/[^"]*"[^>]*>\s*</script>', '', body)
    body = re.sub(r'<script[^>]*>\s*self\..__next_f[\s\S]*?</script>', '', body)
    body = re.sub(r'<script[^>]*>\s*\(globalThis\[.TURBOPACK.\][\s\S]*?</script>', '', body)
    body = re.sub(r'<script[^>]*\sid="_R_"[^>]*>[\s\S]*?</script>', '', body)
    body = re.sub(r'<link[^>]*rel="(preload|modulepreload|prefetch)"[^>]*href="[^"]*_next[^"]*"[^>]*/?>', '', body)
    body = re.sub(r'<link[^>]*href="[^"]*_next[^"]*"[^>]*rel="(preload|modulepreload|prefetch)"[^>]*/?>', '', body)

    # V114: BootScripts loads the vanilla modules only AFTER React hydration —
    # which never completes on the Pages sub-path — so inject the same eight
    # modules at parse time, exactly like the previous PHP build's
    # <script defer> tags. The snapshot is the only place these tags exist:
    # production keeps hydration-gated injection, so the two loading paths
    # never coexist.
    if '</body>' in body:
        tags = ''.join(
            f'<script src="{BASE_PREFIX}/assets/js/{name}.js" defer></script>'
            for name in ('navigation', 'animations', 'hero-carousel',
                         'colour-study', 'forms', 'calculator', 'story', 'app'))
        body = body.replace('</body>', tags + '</body>', 1)
    open(hf, 'w', encoding='utf-8').write(body)
    # sanity: NOTHING may stay root-absolute un-prefixed — attributes, payload
    # strings, mid-srcset candidates; /api/ is the only allowed exception.
    n_abs_left += len(re.findall(r'["\'(]/(?!api/|/|gaurikrit-website|>)', body))
    n_domain_left += len(re.findall(r'https?://(?:gaurikrit\.com|localhost(?::3000)?)', body))
print('rewrote', len(html_files), 'html files')

# --- 3. sanity ------------------------------------------------------------------
html_count = sum(1 for root, _, fs in os.walk(OUT) for f in fs if f.endswith('.html'))
total = sum(len(fs) for _, _, fs in os.walk(OUT))
print('pages:', html_count, '| files:', total)
print('root-absolute hrefs left in HTML:', n_abs_left, '| gaurikrit.com refs left in HTML:', n_domain_left)
print('robots/sitemap/llms keep production URLs:',
      'https://gaurikrit.com' in open(os.path.join(OUT, 'sitemap.xml'), encoding='utf-8').read())
open(os.path.join(OUT, '.nojekyll'), 'w').close()
print('.nojekyll written')
