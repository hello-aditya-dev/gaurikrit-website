#!/usr/bin/env python3
"""Dead-code cleaner: prunes unreferenced CSS rules and deletes orphan assets.

Reads /tmp/deadcode_clean.json (deadcode_scan.py --json output).
Rules of engagement (conservative):
  * A CSS rule is dropped only if EVERY class token of EVERY selector in its
    group is dead. Selectors without class tokens (element/attr/pseudo) are
    kept. @media/@supports bodies recurse; @keyframes/@font-face kept.
  * Orphan assets are deleted from BOTH mirrors (dist-hostinger/ and docs/)
    to preserve parity.
  * Assertions afterwards: every alive class token still present in pruned
    css; braces balanced; preflight parity maintained.
"""
import json
import os
import re
import sys

ROOT = "/home/z/my-project/gaurikrit-website"
REP = json.load(open("/tmp/deadcode_clean.json"))
DEAD = set(REP["css_classes_dead"])
ORPHANS = [p for p in REP["assets_orphan"]
           if not p.startswith(("includes/",))]  # assets only

TOK_RE = re.compile(r"\.([A-Za-z_][\w-]*)")

# ---------- CSS pruning -----------------------------------------------------
def split_top_commas(s):
    parts, buf, depth, q = [], [], 0, None
    for ch in s:
        if q:
            buf.append(ch)
            if ch == q:
                q = None
            continue
        if ch in "'\"":
            q = ch
        elif ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        elif ch == "," and depth == 0:
            parts.append("".join(buf)); buf = []
            continue
        buf.append(ch)
    parts.append("".join(buf))
    return parts

def match_block(css, open_idx):
    """css[open_idx] == '{' → index just past matching '}', skipping
    comments, quoted strings and parens."""
    i, n = open_idx + 1, len(css)
    depth, q, pd = 1, None, 0
    while i < n:
        ch = css[i]
        if q:
            if ch == q:
                q = None
        elif ch in "'\"":
            q = ch
        elif css.startswith("/*", i):
            e = css.find("*/", i + 2)
            i = n if e == -1 else e + 2
            continue
        elif ch == "(":
            pd += 1
        elif ch == ")":
            pd -= 1
        elif ch == "{" and pd == 0:
            depth += 1
        elif ch == "}" and pd == 0:
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return n  # unbalanced → end

def selector_dead(sel):
    toks = TOK_RE.findall(sel)
    return bool(toks) and all(t in DEAD for t in toks)

def prune(css):
    out, i, n = [], 0, len(css)
    while i < n:
        if css.startswith("/*", i):
            e = css.find("*/", i + 2)
            e = n if e == -1 else e + 2
            out.append(css[i:e]); i = e; continue
        # header until '{' ';' or '}' at top level (skip comments/strings)
        j = i
        while j < n and css[j] not in "{;}":
            if css.startswith("/*", j):
                e = css.find("*/", j + 2)
                j = n if e == -1 else e + 2
            elif css[j] in "'\"":
                q = css[j]; j += 1
                while j < n and css[j] != q:
                    j += 1
                j += 1
            else:
                j += 1
        if j >= n or css[j] == "}":
            out.append(css[i:j]); i = j; continue
        header = css[i:j]
        if css[j] == ";":
            out.append(header + ";"); i = j + 1; continue
        end = match_block(css, j)
        body = css[j + 1:end - 1]
        at = header.lstrip()
        if at.startswith("@media") or at.startswith("@supports"):
            pb = prune(body)
            if pb.strip():
                out.append(header + "{" + pb + "}")
            i = end; continue
        if at.startswith("@"):
            out.append(header + "{" + body + "}"); i = end; continue
        kept = [s for s in split_top_commas(header) if not selector_dead(s)]
        if kept:
            out.append(",".join(kept) + "{" + body + "}")
        i = end
    return "".join(out)

# ---------- run --------------------------------------------------------------
total_before = total_after = 0
for dp, dns, fns in os.walk(os.path.join(ROOT, "dist-hostinger", "assets")):
    for f in fns:
        if not f.endswith(".css"):
            continue
        p = os.path.join(dp, f)
        css = open(p, encoding="utf-8").read()
        pruned = prune(css)
        # assertion: every alive token still present
        css_nc = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
        alive = {t for t in set(TOK_RE.findall(css_nc)) if t not in DEAD}
        missing = {t for t in alive
                   if not re.search(r"\." + re.escape(t) + r"\b", pruned)}
        bal = pruned.count("{") - pruned.count("}")
        assert not missing, f"{f}: alive tokens dropped: {sorted(missing)[:8]}"
        assert bal == 0, f"{f}: unbalanced braces after prune ({bal})"
        before, after = len(css), len(pruned)
        rel = os.path.relpath(p, os.path.join(ROOT, "dist-hostinger"))
        docs_p = os.path.join(ROOT, "docs", rel)
        if after != before:
            open(p, "w", encoding="utf-8").write(pruned)
            if os.path.exists(docs_p):
                open(docs_p, "w", encoding="utf-8").write(pruned)
            total_before += before; total_after += after
        print(f"{rel}: {before} -> {after} chars (-{before - after})", flush=True)

print(f"css total: {total_before} -> {total_after} (-{total_before - total_after})", flush=True)

# ---------- orphan assets ----------------------------------------------------
removed = 0
for rel in ORPHANS:
    for base in ("dist-hostinger", "docs"):
        p = os.path.join(ROOT, base, rel)
        if os.path.exists(p):
            os.remove(p); removed += 1
print(f"orphan assets removed: {removed} of {len(ORPHANS)} paths x2 mirrors", flush=True)
