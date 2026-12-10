#!/usr/bin/env python3
"""Pre-launch preflight check for the gaurikrit-website Hostinger package.

Verifies, over dist-hostinger/ (the exact folder the deploy zip is built
from):
  1. Every asset referenced by PHP/HTML/CSS/JS exists (asset_url paths,
     src/srcset/srcset-URLs, url(...) in CSS, hrefs to local pages).
  2. Every PHP include/require target exists.
  3. No leftover placeholders (TODO / XXX / lorem / 【】 / FIXME / undefined).
  4. sitemap.xml URLs map to real pages/dirs.
  5. api endpoints + includes present; config.example.php has the keys the
     api code reads.
  6. docs/ (Vercel mirror) and dist-hostinger/ carry identical asset sets
     (no divergence).
Exit code 0 = clean; prints a report either way.
"""
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
PKG = os.path.join(ROOT, "dist-hostinger")
DOCS = os.path.join(ROOT, "docs")

ASSET_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg", ".ico",
              ".pdf", ".css", ".js", ".woff2", ".woff", ".json"}
issues = []
notes = []


def pkg_files():
    out = []
    for dirpath, dirnames, filenames in os.walk(PKG):
        dirnames[:] = [d for d in dirnames if d != ".git"]
        for f in filenames:
            out.append(os.path.relpath(os.path.join(dirpath, f), PKG))
    return out


FILES = pkg_files()
FILE_SET = set(FILES)
print(f"deploy tree: {len(FILES)} files")


def exists_in_pkg(rel):
    rel = rel.lstrip("/")
    return rel in FILE_SET


# ---- 1. asset + page references -------------------------------------------
ref_re = re.compile(
    r"""(?:asset_url\(\s*['"]([^'"]+)['"]\s*\)          # asset_url('/assets/..')
        |(?:src|srcset|href)\s*=\s*["']([^"']+\.(?:avif|webp|jpg|jpeg|png|svg|ico|pdf|css|js))["']
        |url\(\s*['"]?([^'")]+\.(?:woff2?|ttf|svg|png|jpg))['"]?\s*\)
        )""",
    re.X | re.I,
)
PAGE_HREF_RE = re.compile(r"""href\s*=\s*["'](/[^"']*)["']""")

missing_assets = set()
checked_assets = 0
for rel in FILES:
    if not rel.endswith((".php", ".html", ".css", ".js")):
        continue
    text = open(os.path.join(PKG, rel), encoding="utf-8", errors="replace").read()
    for m in ref_re.finditer(text):
        raw = next(g for g in m.groups() if g)
        raw = raw.split(" ")[0].split(",")[0]  # srcset "a 640w, b 864w"
        if raw.startswith(("http://", "https://", "//", "data:", "mailto:", "tel:", "#")):
            continue
        checked_assets += 1
        # strip query/fragment; resolve relative to the file's dir
        path = raw.split("?")[0].split("#")[0]
        if path.startswith("/"):
            cand = path.lstrip("/")
        else:
            cand = os.path.normpath(os.path.join(os.path.dirname(rel), path))
        if not exists_in_pkg(cand):
            missing_assets.add(f"{rel} -> {raw}")

if missing_assets:
    issues.append(f"MISSING ASSET TARGETS ({len(missing_assets)}):")
    issues += ["  " + m for m in sorted(missing_assets)[:30]]
print(f"asset refs checked: {checked_assets}, missing: {len(missing_assets)}")

# local page hrefs -> real php/html targets
bad_pages = set()
for rel in FILES:
    if not rel.endswith((".php", ".html")):
        continue
    text = open(os.path.join(PKG, rel), encoding="utf-8", errors="replace").read()
    for m in PAGE_HREF_RE.finditer(text):
        p = m.group(1).split("?")[0].split("#")[0]
        if p.startswith(("http", "mailto:", "tel:", "//")):
            continue
        p = p.lstrip("/")
        if p == "":
            continue
        if not any(e in FILE_SET for e in (
                p, p + "index.php", p + "/index.php", p + ".php",
                p + "index.html", p + "/index.html")):
            bad_pages.add(f"{rel} -> {m.group(1)}")
if bad_pages:
    issues.append(f"BROKEN LOCAL PAGE LINKS ({len(bad_pages)}):")
    issues += ["  " + b for b in sorted(bad_pages)[:30]]
print(f"local page links broken: {len(bad_pages)}")

# ---- 2. PHP includes ------------------------------------------------------
inc_re = re.compile(r"""(?:include|require)(?:_once)?\s*\(?\s*__DIR__\s*\.\s*['"]([^'"]+)['"]""")
missing_inc = set()
for rel in FILES:
    if not rel.endswith(".php"):
        continue
    text = open(os.path.join(PKG, rel), encoding="utf-8", errors="replace").read()
    for m in inc_re.finditer(text):
        cand = os.path.normpath(os.path.join(os.path.dirname(rel), m.group(1).lstrip("/")))
        if not exists_in_pkg(cand):
            missing_inc.add(f"{rel} -> {m.group(1)}")
if missing_inc:
    issues.append(f"MISSING PHP INCLUDES: {sorted(missing_inc)}")
print(f"php includes missing: {len(missing_inc)}")

# ---- 3. placeholders ------------------------------------------------------
PLACE_RE = re.compile(r"TODO|FIXME|XXX|lorem ipsum|【|undefined variable|placeholder-text", re.I)
phits = []
for rel in FILES:
    if not rel.endswith((".php", ".html", ".css", ".js")):
        continue
    for i, line in enumerate(open(os.path.join(PKG, rel), encoding="utf-8", errors="replace"), 1):
        if PLACE_RE.search(line):
            phits.append(f"{rel}:{i}: {line.strip()[:90]}")
if phits:
    issues.append(f"PLACEHOLDER/DEBUG STRINGS ({len(phits)}):")
    issues += ["  " + p for p in phits[:20]]
print(f"placeholder hits: {len(phits)}")

# ---- 4. sitemap vs pages --------------------------------------------------
sm = os.path.join(PKG, "sitemap.xml")
if os.path.exists(sm):
    urls = re.findall(r"<loc>\s*([^<]+)</loc>", open(sm, encoding="utf-8").read())
    bad = []
    for u in urls:
        path = re.sub(r"^https?://[^/]+", "", u).lstrip("/")
        if path and not any(e in FILE_SET for e in (
                path, path + "/index.php", path + "index.php", path + "index.html", path + "/index.html")):
            bad.append(u)
    if bad:
        issues.append(f"SITEMAP URLS WITHOUT PAGES: {bad}")
    print(f"sitemap urls: {len(urls)}, unmapped: {len(bad)}")
else:
    issues.append("sitemap.xml missing")

# ---- 5. api + config ------------------------------------------------------
for need in ("api/contact.php", "api/business-enquiry.php", "config.example.php",
             ".htaccess", "404.php", "index.php", "robots.txt", "sitemap.xml",
             "includes/bootstrap.php", "includes/mailer.php", "includes/data.php"):
    if not exists_in_pkg(need):
        issues.append(f"REQUIRED FILE MISSING: {need}")
cfg = open(os.path.join(PKG, "config.example.php"), encoding="utf-8").read()
for key in ("smtp_host", "smtp_port", "smtp_username", "smtp_password",
            "mail_from", "mail_to", "site_url"):
    if f"'{key}'" not in cfg:
        issues.append(f"config.example.php lacks key: {key}")
print("api/config checks done")

# ---- 6. docs vs dist-hostinger asset parity -------------------------------
def asset_set(base):
    s = {}
    for dirpath, _, filenames in os.walk(base):
        for f in filenames:
            ext = os.path.splitext(f)[1].lower()
            if ext in ASSET_EXTS:
                rel = os.path.relpath(os.path.join(dirpath, f), base)
                s[rel.replace(os.sep, "/")] = os.path.getsize(os.path.join(dirpath, f))
    return s

a_pkg, a_docs = asset_set(PKG), asset_set(DOCS)
only_pkg = set(a_pkg) - set(a_docs)
only_docs = set(a_docs) - set(a_pkg)
sizediff = {k for k in set(a_pkg) & set(a_docs) if a_pkg[k] != a_docs[k]}
if only_pkg:
    notes.append(f"assets only in dist-hostinger: {len(only_pkg)} (e.g. {sorted(only_pkg)[:5]})")
if only_docs:
    issues.append(f"assets only in docs (missing from deploy!): {len(only_docs)}: {sorted(only_docs)[:10]}")
if sizediff:
    issues.append(f"assets with differing size between mirrors: {len(sizediff)}: {sorted(sizediff)[:10]}")
print(f"asset parity: pkg={len(a_pkg)} docs={len(a_docs)} only-docs={len(only_docs)} sizediff={len(sizediff)}")

# ---- report ----------------------------------------------------------------
print("\n" + "=" * 60)
if issues:
    print(f"PREFLIGHT: {len(issues)} ISSUE BLOCK(S)")
    for i in issues:
        print(i)
else:
    print("PREFLIGHT: ALL CHECKS PASSED ✓")
for n in notes:
    print("NOTE:", n)
sys.exit(1 if issues else 0)
