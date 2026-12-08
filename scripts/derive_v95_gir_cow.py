#!/usr/bin/env python3
"""V95 — About S2 figure re-pointed to the client Gir cow & calf portrait
(2026-12-08 instruction: "use this image" for story-farmer-cow-14).

Source: source-assets/client-originals/2026-11-14-update/
        "Golden-Hour Gir Cow and Calf.webp" (1122x1402, 4:5 portrait).
The PNG supplied by the client on 2026-12-08 is byte-identical to the
original recorded in that pack's ASSET_MANIFEST.csv
(PNG SHA-256 a06bb71103755e5df2371e677190f35fc01a687db89d126a6920cfec1c125a0e;
the archived .webp is the pack's q95 conversion,
SHA-256 55484239360943e4f6728f1d70e255d9ae11d6cad9d4397084d0a5ef667da678),
so no new client-original entry is needed.

The previous V94 cattle-yard ladder was 16:9 landscape (640x360 / 864x486);
this portrait re-derives at the native 4:5 aspect: 640x800 / 864x1080 —
no crop, no upscaling (native width 1122 > both rungs). srcset widths
[640, 864] unchanged; img dims updated to 864x1080 in the mirrors.
"""
import os
import shutil
import sys

from PIL import Image

REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(REPO, "source-assets/client-originals/2026-11-14-update/Golden-Hour Gir Cow and Calf.webp")
STEM = "story-farmer-cow-14"
SIZES = [(640, 800), (864, 1080)]
DERIVED_DIR = os.path.join(REPO, "source-assets/client-derived/2026-12-08-v95-gir-cow")
OUT_DIRS = [
    os.path.join(REPO, "dist-hostinger/assets/images/ecosystem"),
    os.path.join(REPO, "docs/assets/images/ecosystem"),
]
QUALITY = {"avif": 60, "webp": 82, "jpg": 85}


def main():
    os.makedirs(DERIVED_DIR, exist_ok=True)
    src = Image.open(SRC).convert("RGB")
    w0, h0 = src.size
    print(f"source: {w0}x{h0}")
    assert (w0, h0) == (1122, 1402), "unexpected source size"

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
            arr = np.asarray(im.resize((64, 80)))
            non_white = float((arr.min(axis=2) < 245).mean())
            assert non_white > 0.05, f"{p} looks blank ({non_white:.3f})"
    print("sanity checks passed")


if __name__ == "__main__":
    main()
