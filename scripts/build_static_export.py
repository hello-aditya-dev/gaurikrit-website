#!/usr/bin/env python3
"""Build the static production export for Hostinger (gaurikrit.com, site root).

Same crawl strategy as build_pages_snapshot.py, but for a site-root deploy:
- no <base> injection and no path rewriting — root-absolute URLs
  (/assets/..., /_next/...) resolve correctly at the domain root;
- localhost:3000 in canonical/og:url/JSON-LD (and escaped flight data)
  is rewritten to https://gaurikrit.com;
- writes the .htaccess that ports next.config headers() to Apache/LiteSpeed
  (security headers, long cache for /assets + /_next, trailing-slash
  redirects, ErrorDocument 404) — Hostinger shared hosting cannot run the
  Node server, so headers() is inert there and must live in .htaccess.
"""
import os, shutil, urllib.request, urllib.error

BASE = 'http://localhost:3000'
# Repo root derived from this script's location (works from any clone path).
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/hostinger-export'
PROD = 'https://gaurikrit.com'

ROUTES = ['', 'about/', 'colours/', 'contact/', 'downloads/', 'for-business/',
          'innovation/', 'paint-calculator/', 'products/',
          'products/distemper/', 'products/emulsion/',
          'sustainability/', 'why-eco-paint/']

HTACCESS = '''# Gaurikrit Bio Products — static hosting config (v110)
# Ported from next.config.ts headers() (the Node server is not used on
# shared hosting). Apache/LiteSpeed compatible.

DirectoryIndex index.html
ErrorDocument 404 /404.html

# /about -> /about/ (Next trailingSlash: true; index.html lives in dirs)
<IfModule mod_rewrite.c>
  RewriteEngine On
  # V111 — renamed routes (client removed the "Prakritik" product name from
  # the whole site): old URLs 301 to the new ones. Placed BEFORE the
  # trailing-slash rule so they resolve in one hop.
  RewriteRule ^products/prakritik-distemper/?$ /products/distemper/ [R=301,L]
  RewriteRule ^products/prakritik-emulsion/?$ /products/emulsion/ [R=301,L]
  RewriteRule ^why-prakritik/?$ /why-eco-paint/ [R=301,L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.+?[^/])$ /$1/ [R=301,L]
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options nosniff
  Header set X-Frame-Options SAMEORIGIN
  Header set Referrer-Policy strict-origin-when-cross-origin
  Header set X-XSS-Protection "1; mode=block"
  Header set Permissions-Policy "geolocation=(), microphone=(), camera=()"

  # Cache policy: site assets (app.css, /assets/js/*) are referenced
  # WITHOUT a version query — a year-immutable cache would pin visitors to
  # stale CSS/JS after every redeploy (the likely cause of "animations
  # not working" reports after updates). Give them 1 day; /_next chunks
  # are content-hashed and safe to keep long. HTML never caches.
  <FilesMatch "\.(css|js|png|jpe?g|webp|avif|svg|ico|woff2?|mp4|webm|json|webmanifest|xml|txt)$">
    Header set Cache-Control "public, max-age=86400"
  </FilesMatch>
  <FilesMatch "\.(html)$">
    Header set Cache-Control "no-cache, must-revalidate"
  </FilesMatch>
</IfModule>
'''

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)

# --- 1. crawl HTML -----------------------------------------------------------
for r in ROUTES:
    rel = r.rstrip('/') or ''
    dest = os.path.join(OUT, rel, 'index.html') if rel else os.path.join(OUT, 'index.html')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with urllib.request.urlopen(BASE + '/' + r) as resp:
        body = resp.read().decode('utf-8')
    open(dest, 'w', encoding='utf-8').write(body)
    print('route', '/' + r, '->', os.path.relpath(dest, OUT))

try:
    urllib.request.urlopen(BASE + '/__no-such-page__')
except urllib.error.HTTPError as e:
    open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(e.read().decode('utf-8'))
    print('404.html written')

# --- 2. static assets ---------------------------------------------------------
shutil.copytree(os.path.join(REPO, 'public'), os.path.join(OUT, '_pub'), dirs_exist_ok=True)
pub = os.path.join(OUT, '_pub')
for entry in os.listdir(pub):
    shutil.move(os.path.join(pub, entry), os.path.join(OUT, entry))
os.rmdir(pub)
print('public assets copied')

nxt = os.path.join(REPO, '.next', 'static')
if os.path.isdir(nxt):
    shutil.copytree(nxt, os.path.join(OUT, '_next', 'static'), dirs_exist_ok=True)
    print('_next/static copied')

# --- 3. domain rewrite (canonical/og/JSON-LD + escaped flight data) -----------
changed = 0
TEXT = ('.html', '.css', '.js', '.webmanifest', '.json', '.xml', '.txt', '.svg')
for root, _, files in os.walk(OUT):
    for fn in files:
        if os.path.splitext(fn)[1].lower() not in TEXT:
            continue
        p = os.path.join(root, fn)
        s = open(p, encoding='utf-8', errors='surrogateescape').read()
        if 'localhost:3000' in s:
            open(p, 'w', encoding='utf-8', errors='surrogateescape').write(s.replace('http://localhost:3000', PROD))
            changed += 1
print('domain-rewritten files:', changed)

# --- 4. .htaccess --------------------------------------------------------------
open(os.path.join(OUT, '.htaccess'), 'w', encoding='utf-8').write(HTACCESS)
print('.htaccess written')

# --- 5. sanity ------------------------------------------------------------------
loc = 0
for root, _, files in os.walk(OUT):
    for fn in files:
        if fn.endswith('.html'):
            s = open(os.path.join(root, fn), encoding='utf-8', errors='surrogateescape').read()
            loc += s.count('localhost:3000')
n_html = sum(len(f) for _, _, f in os.walk(OUT) if False)  # noqa
html_count = sum(1 for root, _, fs in os.walk(OUT) for f in fs if f.endswith('.html'))
js = os.path.join(OUT, 'assets', 'js')
css = os.path.join(OUT, 'assets', 'css')
print('pages:', html_count, '| localhost refs left:', loc)
print('assets/js files:', len(os.listdir(js)) if os.path.isdir(js) else 0,
      '| assets/css files:', len(os.listdir(css)) if os.path.isdir(css) else 0)
nxt_ok = os.path.isdir(os.path.join(OUT, '_next', 'static', 'chunks'))
print('_next chunks present:', nxt_ok)
