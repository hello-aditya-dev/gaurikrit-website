#!/usr/bin/env python3
"""V94 — two client image replacements (2026-12-08 instruction).

1) story-farmer-cow-14 <- "Golden Morning Cattle Yard.png" (1672x941, 16:9
   landscape). Used by the About page S2 figure ("A moment of compassion").
   The previous photo derived to a portrait-ish ladder (640x700 / 864x945);
   the new photo is landscape, so the ladder re-derives at the native
   16:9 aspect: 640x360, 864x486 — no crop, no upscaling. Code mirrors
   updated to width=864 height=486; srcset widths [640, 864] unchanged.

2) cow-dung-pile1 <- "Natural waste processing.png" (1254x1254, square).
   Same square aspect as the existing ladder — straight swap of the rungs
   at 640/960/1254. Serves two pages: sustainability hero (fetchpriority
   high) and About S4.

Client originals are archived byte-for-byte at
  source-assets/client-originals/2026-12-08-update/
and intermediates at source-assets/client-derived/2026-12-08-v94-updates/.
"""
import os
import shutil
import sys

from PIL import Image

REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEMS = {
    "story-farmer-cow-14": ("Golden Morning Cattle Yard.png", [(640, 360), (864, 486)]),
    "cow-dung-pile1": ("Natural waste processing.png", [(640, 640), (960, 960), (1254, 1254)]),
}
ORIG_DIR = os.path.join(REPO, "source-assets/client-originals/2026-12-08-update")
DERIVED_DIR = os.path.join(REPO, "source-assets/client-derived/2026-12-08-v94-updates")
OUT_DIRS = [
    os.path.join(REPO, "dist-hostinger/assets/images/ecosystem"),
    os.path.join(REPO, "docs/assets/images/ecosystem"),
]
QUALITY = {"avif": 60, "webp": 82, "jpg": 85}


def main():
    os.makedirs(ORIG_DIR, exist_ok=True)
    os.makedirs(DERIVED_DIR, exist_ok=True)

    for stem, (src_name, sizes) in STEMS.items():
        src_path = os.path.join(ORIG_DIR, src_name)
        if not os.path.exists(src_path):
            shutil.copy2(os.path.join("/home/z/my-project/upload", src_name), src_path)
        src = Image.open(src_path).convert("RGB")
        print(f"{stem} <- {src_name} {src.size}")
        for w, h in sizes:
            im = src.resize((w, h), Image.LANCZOS)
            for ext, q in QUALITY.items():
                name = f"{stem}-{w}.{ext}"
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

    for stem, (_, sizes) in STEMS.items():
        for w, h in sizes:
            for ext in QUALITY:
                p = os.path.join(DERIVED_DIR, f"{stem}-{w}.{ext}")
                im = Image.open(p).convert("RGB")
                assert im.size == (w, h), f"{p} wrong size {im.size}"
                arr = np.asarray(im.resize((64, 64)))
                non_white = float((arr.min(axis=2) < 245).mean())
                assert non_white > 0.05, f"{p} looks blank ({non_white:.3f})"
    print("sanity checks passed")


if __name__ == "__main__":
    main()
