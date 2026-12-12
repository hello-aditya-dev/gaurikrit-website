#!/usr/bin/env python3
"""Regenerate public/sitemap.xml with lastmod + image sitemap entries.

- Preserves the existing URL order, changefreq and priority.
- Adds <lastmod>2026-12-12</lastmod> (v109 release date).
- Adds image:image entries with the REAL on-site image locations:
  * product pages → the official single-cut pack photographs first
    (PNG + WebP, /assets/images/client/...), then other content images;
  * every page → up to 3 content images (meaningful alt text, in DOM
    order), excluding brand marks, favicons and social OG images.
Run with the site serving on BASE (default http://localhost:3000).
"""
import os, re, urllib.request
import xml.etree.ElementTree as ET

BASE = 'http://localhost:3000'
REPO = '/home/z/my-project/work/gaurikrit-website'
LASTMOD = '2026-12-12'

# (loc, changefreq, priority) — order as in the existing sitemap
URLS = [
    ('/', 'weekly', '1.0'),
    ('/products/', 'weekly', '0.9'),
    ('/products/prakritik-distemper/', 'monthly', '0.8'),
    ('/products/prakritik-emulsion/', 'monthly', '0.8'),
    ('/why-prakritik/', 'monthly', '0.7'),
    ('/about/', 'monthly', '0.7'),
    ('/sustainability/', 'monthly', '0.7'),
    ('/innovation/', 'monthly', '0.7'),
    ('/colours/', 'monthly', '0.8'),
    ('/for-business/', 'monthly', '0.6'),
    ('/paint-calculator/', 'monthly', '0.6'),
    ('/downloads/', 'monthly', '0.5'),
    ('/contact/', 'yearly', '0.6'),
]

# Authoritative image locations per route (exact on-site paths)
PRODUCT_IMAGES = {
    '/products/prakritik-distemper/': [
        '/assets/images/client/prakritik-distemper-single-cut.png',
        '/assets/images/client/prakritik-distemper-single-cut.webp',
    ],
    '/products/prakritik-emulsion/': [
        '/assets/images/client/prakritik-emulsion-single-cut.png',
        '/assets/images/client/prakritik-emulsion-single-cut.webp',
    ],
    '/products/': [
        '/assets/images/client/prakritik-distemper-single-cut.png',
        '/assets/images/client/prakritik-emulsion-single-cut.png',
    ],
}

EXCLUDE = re.compile(r'/assets/(brand|social|icons)/|favicon|apple-touch|android-chrome|/assets/images/ui/')

IMG_RE = re.compile(r'<img [^>]*?src="(/assets/[^"]+)"[^>]*?alt="([^"]*)"')

def page_images(route):
    if route in PRODUCT_IMAGES:
        return PRODUCT_IMAGES[route]
    body = urllib.request.urlopen(BASE + route).read().decode('utf-8')
    out = []
    for src, alt in IMG_RE.findall(body):
        if EXCLUDE.search(src) or not alt.strip():
            continue
        if src not in out:
            out.append(src)
        if len(out) >= 3:
            break
    return out

ns = 'http://www.sitemaps.org/schemas/sitemap/0.9'
img_ns = 'http://www.google.com/schemas/sitemap-image/1.1'
lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    f'<urlset xmlns="{ns}" xmlns:image="{img_ns}">',
]
for route, freq, prio in URLS:
    lines.append('  <url>')
    lines.append(f'    <loc>https://gaurikrit.com{route}</loc>')
    lines.append(f'    <lastmod>{LASTMOD}</lastmod>')
    lines.append(f'    <changefreq>{freq}</changefreq>')
    lines.append(f'    <priority>{prio}</priority>')
    for img in page_images(route):
        lines.append('    <image:image>')
        lines.append(f'      <image:loc>https://gaurikrit.com{img}</image:loc>')
        lines.append('    </image:image>')
    lines.append('  </url>')
lines.append('</urlset>')
xml = '\n'.join(lines) + '\n'

# validate before writing
ET.fromstring(xml)
open(os.path.join(REPO, 'public', 'sitemap.xml'), 'w', encoding='utf-8').write(xml)
n_img = xml.count('<image:image>')
print(f'sitemap.xml written: {len(URLS)} urls, {n_img} images, validated OK')
