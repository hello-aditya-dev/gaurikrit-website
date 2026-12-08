#!/usr/bin/env python3
"""V93 — derive the story-product-showcase ladder from the client Eco Utility
Products poster (GBP Futureline Products Showcase-2.png, 1024x1536, 2:3).

Client instruction (2026-12-08): replace the About S3 image with this poster.
Source is preserved byte-for-byte at
  source-assets/client-originals/2026-10-29-update/GBP Futureline Products Showcase-2.png
(SHA-256 2539773079f6a8f42b33b1ea7ff7342e442f8f3c7c7024d4de86856df0569917).

The poster is portrait (2:3) and its header/footer banners must not be cropped,
so the ladder keeps the native aspect ratio and stays at or below the native
1024px width (no upscaling): 640x960, 960x1440, 1024x1536. The old square
1254 rung is removed; about/index.php + docs mirror + build-static.mjs now
request widths [640, 960, 1024].

Outputs:
  dist-hostinger/assets/images/ecosystem/story-product-showcase-{640,960,1024}.{avif,webp,jpg}
  docs/assets/images/ecosystem/story-product-showcase-{640,960,1024}.{avif,webp,jpg}
  source-assets/client-derived/2026-12-08-showcase2-story-showcase/ (intermediates)
"""
import os
import shutil
import sys

from PIL import Image

REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(REPO, "source-assets/client-originals/2026-10-29-update/GBP Futureline Products Showcase-2.png")
STEM = "story-product-showcase"
WIDTHS = [640, 960, 1024]
DERIVED_DIR = os.path.join(REPO, "source-assets/client-derived/2026-12-08-showcase2-story-showcase")

QUALITY = {"avif": 60, "webp": 82, "jpg": 85}


def main():
    src = Image.open(SRC).convert("RGB")
    w0, h0 = src.size
    print(f"source: {w0}x{h0}")
    assert (w0, h0) == (1024, 1536), "unexpected source size"

    out_dirs = [
        os.path.join(REPO, "dist-hostinger/assets/images/ecosystem"),
        os.path.join(REPO, "docs/assets/images/ecosystem"),
        DERIVED_DIR,
    ]
    for d in out_dirs:
        os.makedirs(d, exist_ok=True)

    for w in WIDTHS:
        h = round(h0 * w / w0)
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
            size = os.path.getsize(path)
            print(f"{name}: {w}x{h} {size} bytes")
            for d in out_dirs[:2]:
                shutil.copy2(path, os.path.join(d, name))

    # sanity: every output opens, is not blank
    import numpy as np

    for w in WIDTHS:
        for ext in QUALITY:
            p = os.path.join(DERIVED_DIR, f"{STEM}-{w}.{ext}")
            im = Image.open(p).convert("RGB")
            arr = np.asarray(im.resize((64, 96)))
            non_white = float((arr.min(axis=2) < 245).mean())
            assert non_white > 0.05, f"{p} looks blank ({non_white:.3f})"
    print("sanity checks passed")


if __name__ == "__main__":
    main()
