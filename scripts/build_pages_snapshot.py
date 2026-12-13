#!/usr/bin/env python3
"""Build the GitHub Pages preview snapshot (deployed to the
`launch-preview` branch — Pages serves branch-root content under the
project-page prefix /gaurikrit-website/).

Strategy (same as the pre-v110 snapshot found on that branch):
- crawl the running Next server (localhost:3000) for all routes + 404;
- rewrite every QUOTED root-absolute path (href/src/srcset/content and the
  escaped RSC payload strings) to a DEPTH-RELATIVE URL, so assets resolve
  under any prefix;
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
ABS_PATH = re.compile(r'(["\'])/(?!api/)(?!/)([^"\'>]*)(["\'])')

# srcset/imagesrcset carry MULTIPLE url+descriptor candidates separated by
# commas — the generic ABS_PATH pass above would prefix only the first one
# and leave `/assets/...960.avif` root-absolute mid-value (V113 fix: the
# hero carousel 404'd on Pages for every candidate past the first).
URL_ATTR = re.compile(
    r'((?:src|href|srcset|imagesrcset|poster|content|data-src|data-srcset|'
    r'data-poster|data-background-image)\s*=\s*)(")([^"]*)(")', re.I)

def rel_prefix(depth: int) -> str:
    return './' if depth == 0 else '../' * depth

def _rewrite_url_value(value: str, pre: str) -> str:
    out = []
    for cand in value.split(','):
        cand = cand.strip()
        if not cand:
            continue
        toks = cand.split()
        u = toks[0]
        if u.startswith('/') and not u.startswith('//') and not u.startswith('/api/'):
            toks[0] = pre + u[1:]
        out.append(' '.join(toks))
    return ', '.join(out)

def rewrite_html(body: str, depth: int) -> str:
    pre = rel_prefix(depth)
    def sub(m):
        q, p, z = m.group(1), m.group(2), m.group(3)
        return f'{q}{pre}{p}{z}' if p else f'{q}{pre}{z}'
    # per-URL attribute rewrite FIRST (handles multi-candidate srcset), then
    # the generic quoted-path pass (RSC payload strings, inline JSON).
    def sub_attr(m):
        return m.group(1) + m.group(2) + _rewrite_url_value(m.group(3), pre) + m.group(4)
    body = URL_ATTR.sub(sub_attr, body)
    body = ABS_PATH.sub(sub, body)
    # V113: multi-candidate srcSet values in the RSC flight payload are JSON
    # (`\"srcSet\":\"/assets/a 640w, /assets/b 960w\"`) — ABS_PATH only
    # prefixes the first candidate after the opening quote. Fix every
    # remaining `, /assets/` / `, /_next/` candidate (raw slashes, quotes
    # escaped) in both the payload and any attribute the passes above missed.
    body = body.replace(', /assets/', f', {pre}assets/')
    body = body.replace(', /_next/', f', {pre}_next/')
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
    body = rewrite_html(body, depth)
    open(dest, 'w', encoding='utf-8').write(body)
    # count ANY attribute form left root-absolute (href/src/srcset/content)
    n_abs_left += len(re.findall(r'(?:href|src|srcset|content)="(/[^"]*)"', body))
    # V113: also catch root-absolute paths MID-VALUE (srcset candidate #2+,
    # RSC payloads) — the pattern that slipped past the old counter.
    n_abs_left += len(re.findall(r'[ ,"\']/(?:assets|_next)/', body))
    n_domain_left += len(re.findall(r'https?://(?:gaurikrit\.com|localhost(?::3000)?)', body))
    print('route', '/' + r, f'(depth {depth})')

try:
    urllib.request.urlopen(BASE + '/__no-such-page__')
except urllib.error.HTTPError as e:
    open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(
        rewrite_html(e.read().decode('utf-8'), 0))
    print('404.html written')

# --- 2. static assets ---------------------------------------------------------
shutil.copytree(os.path.join(REPO, 'public'), os.path.join(OUT, '_pub'), dirs_exist_ok=True)
pub = os.path.join(OUT, '_pub')
for entry in os.listdir(pub):
    p = os.path.join(pub, entry)
    if entry == 'site.webmanifest':
        s = open(p, encoding='utf-8').read()
        open(p, 'w', encoding='utf-8').write(ABS_PATH.sub(lambda m: f'{m.group(1)}./{m.group(2)}{m.group(3)}', s))
    shutil.move(p, os.path.join(OUT, entry))
os.rmdir(pub)
print('public assets copied (site.webmanifest paths relativised)')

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
