#!/usr/bin/env python3
"""Dead-code scan for the gaurikrit-website repo (pre-launch).

Reference universe = every byte that could use a symbol:
  dist-hostinger/**  (the deploy package)
  docs/**            (Vercel mirror — conservative extra source)
  build-static.mjs   (generator data)
Anything not referenced ANYWHERE there is a removal candidate.

Scans:
  1. PHP functions defined in includes/ + api/ but never called.
  2. Top-level JS functions in assets/js never referenced.
  3. CSS class tokens defined in assets/css but never present in any source.
  4. Assets never referenced (rung-aware: stem-640.avif counts as used if
     the stem string appears anywhere — the srcset builder is dynamic).
  5. Orphan php/js/css FILES never linked/required/included.
Prints a report; --json for machine output.
"""
import json
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
AS_JSON = "--json" in sys.argv

SRC_DIRS = ["dist-hostinger", "docs"]
TEXT_EXTS = (".php", ".html", ".js", ".css", ".svg")
SOURCE_FILES = []
for d in SRC_DIRS:
    for dp, dns, fns in os.walk(os.path.join(ROOT, d)):
        dns[:] = [x for x in dns if x not in (".git", "node_modules")]
        for f in fns:
            if f.endswith(TEXT_EXTS):
                SOURCE_FILES.append(os.path.join(dp, f))
for extra in ("build-static.mjs",):
    p = os.path.join(ROOT, extra)
    if os.path.exists(p):
        SOURCE_FILES.append(p)

CACHE = {}
def text_of(path):
    if path not in CACHE:
        CACHE[path] = open(path, encoding="utf-8", errors="replace").read()
    return CACHE[path]

BIG_TEXT = "\n".join(text_of(p) for p in SOURCE_FILES)
# non-CSS sources: php/html/js — where class/function USAGE can occur
NONCSS_TEXT = "\n".join(
    text_of(p) for p in SOURCE_FILES if not p.endswith(".css"))

report = {}

# ---- 1. PHP functions ------------------------------------------------------
def php_files():
    out = []
    for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger")):
        for f in fns:
            if f.endswith(".php"):
                out.append(os.path.join(dp, f))
    return out

def php_funcs_in(path):
    src = text_of(path)
    # skip content inside heredocs? unlikely here; plain regex is fine
    return set(re.findall(r"\bfunction\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(", src))

defs = {}  # name -> [files]
for p in php_files():
    if "/api/" in p.replace(os.sep, "/") or "/includes/" in p.replace(os.sep, "/"):
        for n in php_funcs_in(p):
            defs.setdefault(n, []).append(os.path.relpath(p, ROOT))

def usage_count(name):
    # calls like name( anywhere php/html/js can reference; subtract the
    # definition occurrences themselves.
    pat = re.compile(r"\b" + re.escape(name) + r"\s*\(")
    return len(pat.findall(NONCSS_TEXT)) - len(defs.get(name, []))

dead_php = []
for name, files in sorted(defs.items()):
    if usage_count(name) <= 0:
        dead_php.append((name, files))
report["php_functions_dead"] = [
    {"name": n, "defined_in": f} for n, f in dead_php]
print(f"php functions defined: {len(defs)}, dead candidates: {len(dead_php)}", flush=True)

# ---- 2. JS top-level functions --------------------------------------------
js_defs = {}
for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger")):
    for f in fns:
        if f.endswith(".js"):
            p = os.path.join(dp, f)
            for n in re.findall(r"^function\s+([A-Za-z_$][\w$]*)\s*\(", text_of(p), re.M):
                js_defs.setdefault(n, []).append(os.path.relpath(p, ROOT))
dead_js = []
for n, files in sorted(js_defs.items()):
    pat = re.compile(r"\b" + re.escape(n) + r"\b")
    uses = len(pat.findall(NONCSS_TEXT))
    if uses <= len(files):
        dead_js.append((n, files))
report["js_functions_dead"] = [{"name": n, "defined_in": f} for n, f in dead_js]
print(f"js top-level functions: {len(js_defs)}, dead candidates: {len(dead_js)}", flush=True)

# ---- 3. CSS class tokens ---------------------------------------------------
css_files = []
for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger")):
    for f in fns:
        if f.endswith(".css"):
            css_files.append(os.path.join(dp, f))
css_text = "\n".join(text_of(p) for p in css_files)
# strip comments first
css_nc = re.sub(r"/\*.*?\*/", "", css_text, flags=re.S)
sel_tokens = set(re.findall(r"\.([A-Za-z_][\w-]*)", css_nc))
dead_css = []
for tok in sorted(sel_tokens):
    pat = re.compile(r"\b" + re.escape(tok) + r"\b")
    uses = len(pat.findall(NONCSS_TEXT))
    defocc = len(re.findall(r"\." + re.escape(tok) + r"\b", css_nc))
    if uses - defocc <= 0:
        dead_css.append(tok)
report["css_classes_dead"] = dead_css
print(f"css class tokens: {len(sel_tokens)}, dead candidates: {len(dead_css)}", flush=True)

# ---- 4. Orphan assets ------------------------------------------------------
RUNG_RE = re.compile(r"^(?P<stem>.+?)-(?P<w>\d{3,4})\.(?P<ext>avif|webp|jpg|jpeg|png)$")
asset_files = []
for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger", "assets")):
    for f in fns:
        asset_files.append(os.path.relpath(os.path.join(dp, f), os.path.join(ROOT, "dist-hostinger")))

def referenced(path):
    # verbatim path?
    if path in BIG_TEXT or path.replace("/", "\\/") in BIG_TEXT:
        return True
    # rung → stem reference?
    m = RUNG_RE.match(os.path.basename(path))
    if m:
        if m.group("stem") in BIG_TEXT:
            return True
    # basename verbatim?
    return os.path.basename(path) in BIG_TEXT

orphans = []
for i, a in enumerate(asset_files):
    if not referenced(a):
        orphans.append(a)
    if i % 300 == 0:
        print(f"  assets {i}/{len(asset_files)}", flush=True)
report["assets_orphan"] = sorted(orphans)
print(f"assets: {len(asset_files)}, orphans: {len(orphans)}")

# ---- 5. Orphan page/script/style FILES ------------------------------------
orph_files = []
for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger")):
    dns[:] = [x for x in dns if x != "assets"]
    for f in fns:
        if not f.endswith((".php", ".html", ".js", ".css")):
            continue
        rel = os.path.relpath(os.path.join(dp, f), os.path.join(ROOT, "dist-hostinger"))
        base = os.path.basename(f)
        dirpart = os.path.dirname(rel)
        # pages: check dir name; assets under includes/illustrations are php funcs
        hit = False
        for cand in (f"/{rel}", f"/{dirpart}/", f"{base}",
                     f"/{dirpart}" if dirpart else None):
            if cand and cand in BIG_TEXT:
                hit = True
                break
        # php includes resolved via bootstrap/data — check base name
        if not hit and base in BIG_TEXT:
            hit = True
        if not hit:
            orph_files.append(rel)
report["files_orphan"] = sorted(orph_files)
print(f"non-asset files checked, orphans: {len(orph_files)}")

print()
for k, v in report.items():
    if v:
        print(f"== {k} ==")
        for item in v[:40]:
            print("  ", item if isinstance(item, str) else json.dumps(item))
if AS_JSON:
    print(json.dumps(report, indent=1))
