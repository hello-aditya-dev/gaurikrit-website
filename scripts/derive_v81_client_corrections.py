#!/usr/bin/env python3
"""V81 — Client WhatsApp review corrections (batch 1, "go" authorised).

Asset work required by the client's verbatim annotations:

1. About S3 "Saving Trees by Rethinking Fuel" — client: "this is not the
   updated image".
   -> story-product-showcase is RE-DERIVED from the updated client master
      source-assets/client-originals/2026-11-14-update/Biodegradable Product
      Showcase.webp (the grass/hut/diya rendition, 1280x1280), replacing the
      older flat-ground rendition. Same stem, new pixels.

2. Products page Bio-Briquettes section — client: "why one image is full and
   another one is zoomed in? it has to be same for both. Either Zoomed in or
   full image" (Cow-Dung Logs shows the full official artwork; Bio-Briquettes
   showed a zoomed crop).
   -> new stem bio-briquettes-full from the client's official artwork
      2026-10-29-update/GBP Bio-Briquettes.jpeg (1024x1024), used full-bleed
      exactly like GBP Cow-Dung Logs.

3. Utility product imagery — client: "place image of eco utility products."
   + "only product" pattern. The kraft box is cut out from the supplied
   photograph (eco-utility-box-1280.jpg, client 2026-11 ZIP) so the box
   appears WITHOUT its tabletop/plants background.
   -> new stem utility-box-cut: GrabCut alpha cutout, transparent webp+png.

No other imagery is generated; every master is a client-supplied original.
Outputs follow the standard ladder (native width, never upscaled):
  dist-hostinger/assets/images/ecosystem/<stem>-<W>.{avif,webp,jpg}
  docs/assets/images/ecosystem/<stem>-<W>.{avif,webp,jpg}
"""
from pathlib import Path
import json

import numpy as np
import cv2
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ORIG = ROOT / 'source-assets' / 'client-originals'
ECO = ROOT / 'dist-hostinger' / 'assets' / 'images' / 'ecosystem'
ECO_DOCS = ROOT / 'docs' / 'assets' / 'images' / 'ecosystem'
DERIVED = ROOT / 'source-assets' / 'client-derived' / '2026-11-v81-client-corrections'
DERIVED.mkdir(parents=True, exist_ok=True)

LADDER_BIO = [640, 960, 1024]
LADDER_STORY = [640, 960, 1254]  # native master is 1254x1254 — never upscaled
LADDER_BOX = [640, 960, 1280]


def save_ladder(img: Image.Image, stem: str, widths, transparent: bool = False) -> list:
    """Save avif+webp+jpg ladder (or webp+png when transparent) at each width."""
    out = []
    for w in widths:
        if img.width <= w:
            rung = img.copy()
        else:
            h = round(img.height * w / img.width)
            rung = img.resize((w, h), Image.LANCZOS)
        actual_w, actual_h = rung.size
        base = ECO / f'{stem}-{actual_w}'
        base_docs = ECO_DOCS / f'{stem}-{actual_w}'
        if transparent:
            rung.save(base.with_suffix('.webp'), 'WEBP', quality=88, method=6)
            rung.save(base.with_suffix('.png'), 'PNG', optimize=True)
            for b in (base, base_docs):
                b.with_suffix('.webp').parent.mkdir(parents=True, exist_ok=True)
                if not b.with_suffix('.webp').exists():
                    rung.save(b.with_suffix('.webp'), 'WEBP', quality=88, method=6)
                if not b.with_suffix('.png').exists():
                    rung.save(b.with_suffix('.png'), 'PNG', optimize=True)
            out.append({'stem': stem, 'w': actual_w, 'h': actual_h,
                        'files': [f'{stem}-{actual_w}.webp', f'{stem}-{actual_w}.png']})
        else:
            rgb = rung.convert('RGB')
            for b in (base, base_docs):
                b.parent.mkdir(parents=True, exist_ok=True)
                rgb.save(b.with_suffix('.avif'), quality=62)
                rgb.save(b.with_suffix('.webp'), 'WEBP', quality=82, method=6)
                rgb.save(b.with_suffix('.jpg'), 'JPEG', quality=88, optimize=True, progressive=True)
            out.append({'stem': stem, 'w': actual_w, 'h': actual_h,
                        'files': [f'{stem}-{actual_w}.{f}' for f in ('avif', 'webp', 'jpg')]})
        rung.save(DERIVED / f'{stem}-{actual_w}.png')
    return out


def cutout_kraft_box(src: Path) -> Image.Image:
    """Cut the kraft utility box out of the supplied tabletop photograph.

    GrabCut is unreliable here (kraft brown ~= tabletop brown), so the box
    silhouette is marked by hand against the client photograph: a 6-point
    polygon following the perspective box outline, filled, hole-free and
    feathered 2px. Coordinates measured on the 1280x1024 master.
    """
    im = Image.open(src).convert('RGB')
    arr = np.asarray(im)
    h, w = arr.shape[:2]
    polygon = [(358, 52), (1087, 90), (1080, 932), (368, 988), (200, 892), (196, 116)]
    m = np.zeros((h, w), np.uint8)
    cv2.fillPoly(m, [np.array(polygon, np.int32)], 1)

    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k, iterations=2)
    m = cv2.GaussianBlur(m.astype(np.float32), (5, 5), 0)
    alpha = np.clip(m * 255.0, 0, 255).astype(np.uint8)

    rgba = np.dstack([arr, alpha])
    return Image.fromarray(rgba, 'RGBA')


def main() -> None:
    manifest = {'v81': []}

    # 1. Bio-Briquettes — FULL official artwork (client master, never upscaled).
    bio_src = ORIG / '2026-10-29-update' / 'GBP Bio-Briquettes.jpeg'
    bio = Image.open(bio_src)
    manifest['v81'] += save_ladder(bio, 'bio-briquettes-full', LADDER_BIO)

    # 2. story-product-showcase — re-derived from the UPDATED client master.
    story_src = ORIG / '2026-11-14-update' / 'Biodegradable Product Showcase.webp'
    story = Image.open(story_src)
    manifest['v81'] += save_ladder(story, 'story-product-showcase', LADDER_STORY)

    # 3. Utility kraft box — transparent cutout (client: product without background).
    box_src = ECO / 'eco-utility-box-1280.jpg'
    box = cutout_kraft_box(box_src)
    manifest['v81'] += save_ladder(box, 'utility-box-cut', LADDER_BOX, transparent=True)

    (DERIVED / 'manifest.json').write_text(json.dumps(manifest, indent=2))
    print(json.dumps(manifest, indent=2))


if __name__ == '__main__':
    main()
