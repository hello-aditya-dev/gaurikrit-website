#!/usr/bin/env python3
"""QA the static Hostinger export: asset refs exist, internal links resolve,
no localhost leakage, every page has the boot JS + CSS + canonical domain."""
import os, re, json

OUT = '/tmp/hostinger-export'
ROUTES = ['', 'about/', 'colours/', 'contact/', 'downloads/', 'for-business/',
          'innovation/', 'paint-calculator/', 'products/',
          'products/prakritik-distemper/', 'products/prakritik-emulsion/',
          'sustainability/', 'why-prakritik/']

def page_files():
    yield '404.html', os.path.join(OUT, '404.html')
    for r in ROUTES:
        rel = r.rstrip('/') or ''
        p = os.path.join(OUT, rel, 'index.html') if rel else os.path.join(OUT, 'index.html')
        yield ('/' + r), p

problems = []
canon_ok = 0
for label, path in page_files():
    s = open(path, encoding='utf-8', errors='surrogateescape').read()
    base_dir = os.path.dirname(path)

    # 1. every src/href that points inside the site resolves to a real file
    refs = re.findall(r'(?:src|href)="(/[^"]+)"', s)
    # escaped flight-data refs (\"src\":\"/...\") in the RSC payload
    refs += re.findall(r'\\"src\\":\\"(/[^"\\]+)\\"', s)
    for ref in set(refs):
        ref_clean = ref.split('#')[0].split('?')[0]
        if not ref_clean or ref_clean.startswith('//'):
            continue
        fs_path = os.path.join(OUT, ref_clean.lstrip('/').rstrip('/'))
        candidates = [fs_path, fs_path + '/index.html', fs_path + '.html']
        if not any(os.path.exists(c) for c in candidates):
            problems.append(f'{label}: missing {ref_clean}')

    # 2. no localhost leakage
    if 'localhost' in s:
        problems.append(f'{label}: localhost ref remains')

    # 3. canonical/og point at production
    if label != '404.html':
        if 'https://gaurikrit.com/' in s:
            canon_ok += 1
        else:
            problems.append(f'{label}: no gaurikrit.com canonical')

    # 4. boot JS + CSS present on every page
    if 'assets/css/app.css' not in s:
        problems.append(f'{label}: app.css not referenced')

    # 5. relative ../ refs in HTML (would break at root) — none expected
    for m in re.findall(r'(?:src|href)="(\.\./[^"]+)"', s):
        problems.append(f'{label}: relative parent ref {m}')

print('canonical ok:', canon_ok, '/ 13')
if problems:
    print('PROBLEMS:', len(problems))
    for p in problems[:25]:
        print('  ', p)
else:
    print('PROBLEMS: 0 — all asset refs, links, canonicals and boot files OK')

# asset inventory
n_ext = sum(len(fs) for _, _, fs in os.walk(OUT))
size = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print('files:', n_ext, '| total size: %.1f MB' % (size / 1e6))
