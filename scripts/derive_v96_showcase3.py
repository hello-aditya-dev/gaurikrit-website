#!/usr/bin/env python3
"""V96 — About S3 showcase poster re-pointed to "GBP Futureline Products
Showcase-3.png" (2026-12-10 instruction: replace story-product-showcase).

The V93 poster (Showcase-2, 1024x1536 portrait 2:3) is replaced by the
client's Showcase-3, a square 1254x1254 composition fronting Prakritik
Paint, Dhoop Cups, cow-dung logs/diyas and biodegradable cups.

Ladder re-derives at the native 1:1 aspect at the same srcset widths
[640, 960, 1024]: 640x640, 960x960, 1024x1024 — no crop, no upscaling
(native 1254 > all rungs). img dims updated to 960x960 in the mirrors;
alt/figcaption updated for the new product lineup.

Client original archived byte-for-byte at
  source-assets/client-originals/2026-12-08-update/GBP Futureline Products Showcase-3.png
(UTF-8 name has a space; sha256 recorded in ASSET_PROVENANCE.md V96).
Intermediates: source-assets/client-derived/2026-12-10-v96-showcase3/.
"""
import hashlib
import os
import shutil
import sys

from PIL import Image

REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPLOAD = "/home/z/my-project/upload/GBP Futureline Products Showcase-3.png"
ORIG_DIR = os.path.join(REPO, "source-assets/client-originals/2026-12-08-update")
DERIVED_DIR = os.path.join(REPO, "source-assets/client-derived/2026-12-10-v96-showcase3")
OUT_DIRS = [
    os.path.join(REPO, "dist-hostinger/assets/images/ecosystem"),
    os.path.join(REPO, "docs/assets/images/ecosystem"),
]
STEM = "story-product-showcase"
SIZES = [(640, 640), (960, 960), (1024, 1024)]
QUALITY = {"avif": 60, "webp": 82, "jpg": 85}


def main():
    os.makedirs(ORIG_DIR, exist_ok=True)
    os.makedirs(DERIVED_DIR, exist_ok=True)

    orig_path = os.path.join(ORIG_DIR, "GBP Futureline Products Showcase-3.png")
    if not os.path.exists(orig_path):
        shutil.copy2(UPLOAD, orig_path)
    sha = hashlib.sha256(open(orig_path, "rb").read()).hexdigest()
    print(f"archived original sha256: {sha}")

    src = Image.open(orig_path).convert("RGB")
    print(f"source: {src.size}")
    assert src.size == (1254, 1254), "unexpected source size"

    for w, h in SIZES:
        im = src.resize((w, h), Image.LANCZOS)
        for ext, q in QUALITY.items():
            name = f"{STEM}-{w}.{ext}"
            path = os.path.join(DERIVED_DIR, name)
            if ext == "avif":
                im.save(path, format="AVIF", quality=q)
            elif ext == "webp":
                im.save(path, format="WEBP", quality=q, method=6)
            else:
                im.save(path, format="JPEG", quality=q, progressive=True, optimize=True)
            print(f"  {name}: {w}x{h} {os.path.getsize(path)} bytes")
            for d in OUT_DIRS:
                shutil.copy2(path, os.path.join(d, name))

    # sanity: every output opens, correct dims, not blank
    import numpy as np

    for w, h in SIZES:
        for ext in QUALITY:
            p = os.path.join(DERIVED_DIR, f"{STEM}-{w}.{ext}")
            im = Image.open(p).convert("RGB")
            assert im.size == (w, h), f"{p} wrong size {im.size}"
            arr = np.asarray(im.resize((64, 64)))
            non_white = float((arr.min(axis=2) < 245).mean())
            assert non_white > 0.05, f"{p} looks blank ({non_white:.3f})"
    print("sanity checks passed")


if __name__ == "__main__":
    main()
