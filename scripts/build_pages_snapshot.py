#!/usr/bin/env python3
"""Build the GitHub Pages preview snapshot (deployed to the
`launch-preview` branch — Pages serves branch-root content under the
project-page prefix /gaurikrit-website/).

Strategy (same as the pre-v110 snapshot found on that branch):
- crawl the running Next server (localhost:3000) for all routes + 404;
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

BASE = 'http://localhost:3000'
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
    # the RSC payload. Skip //, /api/ (no such route on Pages) and paths that
    # already carry the base.
    body = re.sub(r'(["\'(])/(?!api/|/|gaurikrit-website/)',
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

# --- 1. crawl HTML ------------------------------------------------------------
n_abs_left, n_domain_left = 0, 0
for r in ROUTES:
    rel = r.rstrip('/')
    depth = 0 if not rel else rel.count('/') + 1
    dest = os.path.join(OUT, rel, 'index.html') if rel else os.path.join(OUT, 'index.html')
    os.makedirs(os.path.dirname(dest) or OUT, exist_ok=True)
    with urllib.request.urlopen(BASE + '/' + r) as resp:
        body = resp.read().decode('utf-8')
    body = rewrite_html(body)
    open(dest, 'w', encoding='utf-8').write(body)
    # sanity: NOTHING may stay root-absolute un-prefixed — attributes, payload
    # strings, mid-srcset candidates; /api/ is the only allowed exception.
    n_abs_left += len(re.findall(r'["\'(]/(?!api/|/|gaurikrit-website/)', body))
    n_domain_left += len(re.findall(r'https?://(?:gaurikrit\.com|localhost(?::3000)?)', body))
    print('route', '/' + r, f'(depth {depth})')

try:
    urllib.request.urlopen(BASE + '/__no-such-page__')
except urllib.error.HTTPError as e:
    open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(
        rewrite_html(e.read().decode('utf-8')))
    print('404.html written')

# --- 2. static assets ---------------------------------------------------------
shutil.copytree(os.path.join(REPO, 'public'), os.path.join(OUT, '_pub'), dirs_exist_ok=True)
pub = os.path.join(OUT, '_pub')
for entry in os.listdir(pub):
    p = os.path.join(pub, entry)
    if entry == 'site.webmanifest':
        s = open(p, encoding='utf-8').read()
        open(p, 'w', encoding='utf-8').write(
            re.sub(r'(["\'])/(?!api/|/|gaurikrit-website/)', r'\1' + BASE_PREFIX + '/', s))
    shutil.move(p, os.path.join(OUT, entry))
os.rmdir(pub)
print('public assets copied (site.webmanifest paths base-prefixed)')

nxt = os.path.join(REPO, '.next', 'static')
if os.path.isdir(nxt):
    shutil.copytree(nxt, os.path.join(OUT, '_next', 'static'), dirs_exist_ok=True)
    print('_next/static copied')

open(os.path.join(OUT, '.nojekyll'), 'w').close()
print('.nojekyll written')

# --- 3. sanity ------------------------------------------------------------------
html_count = sum(1 for root, _, fs in os.walk(OUT) for f in fs if f.endswith('.html'))
total = sum(len(fs) for _, _, fs in os.walk(OUT))
print(f'pages: {html_count} | files: {total}')
print('root-absolute hrefs left in HTML:', n_abs_left, '| gaurikrit.com refs left in HTML:', n_domain_left)
print('robots/sitemap/llms keep production URLs:',
      'https://gaurikrit.com' in open(os.path.join(OUT, 'sitemap.xml'), encoding='utf-8').read())
