# Asset Provenance — Gaurikrit Website

Maps each client original to its public derivatives. Client originals in
`source-assets/client-originals/` are immutable — never modify them.

Last verified: **V111/V112 (2026-12-13)** — client removed the "Prakritik"
product name from the whole site. Every product artwork file was
regenerated: the pack-shot cutouts, ecosystem compositions and hero
carousel now read "Gaurikrit Paint" (label headline), the red cow head
on the distemper label was redrawn with natural proportions, and the
Devanagari side strip reads गौरीकृत पेंट. The AI edit was applied to
derivative masters only — the client originals (which still contain the
old printed name) were NOT modified and remain the historical record.
Files renamed: `prakritik-*-single-cut.*` → `{distemper,emulsion}-single-cut.*`,
`ecosystem/prakritik-*` → `ecosystem/{distemper,emulsion}-*`,
`prakritik-paint-brochure.*` → `gaurikrit-paint-brochure.*`,
`og-why-prakritik.jpg` → `og-why-eco-paint.jpg`; unused
`products/prakritik-group.jpg` deleted. NOTE: the brochure PDF content
itself is the client document and still prints the old name — replace it
when the client issues a reprinted brochure.

Previous verification: V10 pass — zebu-study retired from all pages; five new
surface-study editorial derivatives added (raw-material / finished-surface /
interior-finish / exterior-finish / colour-wall). Commit of record for the
originals: `215f5df47d41fc18c332ff3505a5ab0e16126741`.

## 10 Client Originals — inspected & classified

| # | File | Dimensions | Classification (V7 inspection) | Public use? |
|---|------|------------|----------------|-------------|
| 1 | `Broucher-paint(2).pdf` | 4 pages, A4 portrait | Official product brochure: cover (Gaurikrit logo + "Prakritik Paint" + "Colours of INDIA"), product details (both formats + specs + BIS note + coverage disclaimer), about paint (Ashta Laabh 8-benefit infographic + cows), back cover (12 Aug 2023 launch, BIS 15489:2013 / 428:2013 mention, contact details). No prices. | Yes — brochure PDF + cover |
| 2 | `Company Board3(2).pdf` | 1 page, A4 | Company signboard: legal name, गौरीकृत, address, GSTIN, email, phones. Highest-quality source of the legal/contact data. | No — internal reference (data only) |
| 3 | `Gaurikrit_Black & White(2).pdf` | 1 page, A4 landscape | Official logo, B&W vector variant (scalloped badge + cow head + laurel + "Gaurikrit" serif wordmark). | No — internal reference |
| 4 | `Gaurikrit_Haldi & Black(2).pdf` | 1 page, A4 landscape | Official logo, haldi+black vector variant. Best-quality logo source (vector). | Yes — logo extracted |
| 5 | `WhatsApp …10.11.56 PM(2).jpeg` | 853×1280 | Official Gaurikrit logo raster (badge + wordmark, portrait) on transparent-style background. | Yes — logo reference |
| 6 | `WhatsApp …10.14.15 PM(2).jpeg` | 853×1280 | Single Prakritik paint can (Khadi India branding, red cow icon, "ECO-FRIENDLY COW DUNG PAINT"), transparent-style background. | Yes — product photo (single-can reference) |
| 7 | `WhatsApp …10.15.03 PM(2).jpeg` | 1280×1024 | Gaurikrit kraft-box packaging shot with official logo ("NATURAL • PURE • SUSTAINABLE", www.gaurikrit.com) on blurred plant background. | No — packaging reference only |
| 8 | `WhatsApp …10.20.10 PM(2).jpeg` | 1024×1024 | **Collage with UNSUPPORTED future products** (cow dung logs, bio-fertilizer mix, "Future Line" utility products: diyas, cups, mosquito coils). | **NO — contains unconfirmed products; never publish** |
| 9 | `WhatsApp …10.21.44 PM(2).jpeg` | 800×400 | Two-bucket comparison graphic ("INDIA'S FIRST KHADI PRAKRITIK PAINT", Distemper left + Emulsion right) on light pink ground. | Yes — **V11 canonical pair source**: products-page hero pair, Distemper single, Emulsion single |
| 10 | `WhatsApp …10.22.06 PM(2).jpeg` | 1280×621 | **Three-bucket group photo** (2 Emulsion + 1 Distemper centre) on wooden surface, white ground. Highest-quality current hero product image. | Yes — hero product image |

## Derivative mapping

| Public file | Source original | Notes |
|-------------|-----------------|-------|
| `assets/brand/gaurikrit-logo-full.png` | #4 Gaurikrit_Haldi & Black.pdf | Extracted via pdftoppm + alpha |
| `assets/brand/gaurikrit-logo-mark.png` | #4 Gaurikrit_Haldi & Black.pdf | Cropped from full logo |
| `assets/products/prakritik-group.jpg` | #10 WhatsApp 10.22.06 | Full 3-bucket group photo (1280×621) |
| `assets/products/prakritik-distemper.jpg` | #10 WhatsApp 10.22.06 | **V8 complete-bucket crop** (395,0,885,621) = 490×621 — full photo height kept; centre Distemper bucket complete (lid, handle, base, sides); narrow neighbour slivers at both edges are part of the original shelf photo (never slice the main bucket to remove them) |
| `assets/products/prakritik-emulsion.jpg` | #10 WhatsApp 10.22.06 | **V8 complete-bucket crop** (830,0,1280,621) = 450×621 — right Emulsion bucket complete to the photo's natural right edge (wood); centre-bucket sliver at left is occlusion present in the original photo |
| `assets/products/prakritik-pair.webp` / `.jpg` | #9 WhatsApp 10.21.44 | **V11 canonical pair crop** (46,48,756,357) = 710×309 → 2× Lanczos = 1420×618 — both buckets complete + natural cast shadows on the client's pink ground; red headline (y 12–40) and bottom name bars (y 358+) cropped away. Products-page hero ("Two formats"). Script: `scripts/derive_pair_assets.py` |
| `assets/products/prakritik-distemper-from-pair.webp` / `.png` | #9 WhatsApp 10.21.44 | **V11 clean single cutout** — LEFT bucket crop (37,45,383,356) = 346×311 → 2× Lanczos → transparent matte: border flood-fill pink key (incl. pink cast shadows + enclosed handle pockets), 4px alpha ramp + pink unmix defringe. Trimmed to matte + 14px. **Replaces `prakritik-distemper.jpg` as `officialImage` everywhere.** |
| `assets/products/prakritik-emulsion-from-pair.webp` / `.png` | #9 WhatsApp 10.21.44 | **V11 clean single cutout** — RIGHT bucket crop (429,45,765,356), same pipeline. **Replaces `prakritik-emulsion.jpg` as `officialImage` everywhere.** |
| `assets/social/og-distemper.jpg` | #9 via cutout | V11 regeneration of the distemper share card with the new clean single (same card template as `scripts/prepare_assets.py`) |
| `assets/social/og-emulsion.jpg` | #9 via cutout | V11 regeneration of the emulsion share card with the new clean single |
| `assets/documents/prakritik-paint-brochure.pdf` | #1 Broucher-paint.pdf | Direct copy |
| `assets/documents/prakritik-paint-brochure-cover.jpg` | #1 Broucher-paint.pdf | Rendered page 1 at 120 DPI |
| `assets/editorial/zebu-study.webp` | `source-assets/zebu-study.png` (1536×1024) | Generated editorial artwork — **RETIRED from all pages in V10** (decorative cow illustration removed; files kept on disk for history) |
| `assets/editorial/raw-material-study.webp` | `source-assets/editorial/raw-material-study.png` (1344×768) | V10 generated editorial artwork — raw lime-plaster wall surface (home material statement, material step 01, why-prakritik 01, about direction) |
| `assets/editorial/finished-surface-study.webp` | `source-assets/editorial/finished-surface-study.png` (1344×768) | V10 generated editorial artwork — finished matte wall surface (material step 03, why-prakritik 03) |
| `assets/editorial/interior-finish-study.webp` | `source-assets/editorial/interior-finish-study.png` (1344×768) | V10 generated editorial artwork — interior wall-finish strip (Distemper chapter/detail plates) |
| `assets/editorial/exterior-finish-study.webp` | `source-assets/editorial/exterior-finish-study.png` (1344×768) | V10 generated editorial artwork — exterior wall-finish strip (Emulsion chapter/detail plates) |
| `assets/editorial/colour-wall-study.webp` | `source-assets/editorial/colour-wall-study.png` (1344×768) | V10 generated editorial artwork — purpose-built wall elevation for the Colours of India SVG paint mask (wall-plane geometry CV-verified: wall y 104–724, door x 80–304 y 370–768, window x 894–1180 y 346–654) |
| `assets/editorial/courtyard-study.webp` | `source-assets/courtyard-study.png` (1942×809) | Generated editorial artwork |
| `assets/editorial/interior-wall-study.webp` | `source-assets/editorial/interior-wall-study.png` | Generated editorial artwork |
| `assets/editorial/exterior-wall-study-v2.webp` | `source-assets/editorial/exterior-wall-study-v2.png` | Generated editorial artwork |
| `assets/editorial/finished-wall-study.webp` | `source-assets/editorial/finished-wall-study.png` | Generated editorial artwork |
| `assets/editorial/business-context-study.webp` | `source-assets/editorial/business-context-study.png` | Generated editorial artwork |
| `assets/editorial/rural-landscape.webp` | `source-assets/editorial/rural-landscape.png` | Generated editorial artwork |

## V7 usage rules (enforced by this pass)

1. **Real product photography is used for products only** (hero, product
   chapters, detail pages, about hero, formats sections). Never replaced
   with generated art.
2. **Natural-history cow art** (zebu-study) is RETIRED (V10): the home
   material statement, why-prakritik hero + chapter 01, and the about
   material-direction section now use grounded surface studies instead.
   The only remaining bovine imagery is the official brand logo (header/
   footer cow-head mark, a branding element, not decoration).
3. **Architectural art** (business-context / architectural studies) appears
   only as editorial context on For-Business; the Why-Prakritik context
   chapter now uses the neutral rural engraving at 0.08 opacity instead of
   a building that could imply a facility.
4. **The official logo** is used only for branding (header, footer, direct
   contact plate, product plate heads, 404 seal) — never as substitute
   imagery for a section.
5. File #8 (future-products collage) is excluded from all public outputs.

## V11 usage rules (product visuals)

1. **The 10.21.44 pair image (#9) is the canonical two-product visual**: the
   products-page hero carries `prakritik-pair` (the official
   Distemper-vs-Emulsion comparison, headline and name bars cropped away).
2. **Single-product visuals come from the pair-derived cutouts**
   (`prakritik-distemper-from-pair` / `prakritik-emulsion-from-pair`):
   complete buckets, no neighbour slivers, no occlusion — used as
   `officialImage` for product chapters, material steps, format cards,
   about product cards and both detail-page heroes (WebP source + PNG
   fallback inside `<picture>`; `picture{display:contents}` keeps the
   layout identical).
3. **The 10.22.06 three-bucket photo (#10) stays on the home + about
   heroes** (`prakritik-group.jpg`, 1280×621) where the render size wants
   its higher resolution; its V8 single-bucket crops remain on disk as
   higher-resolution fallbacks but are no longer referenced by templates.
4. Derivatives are deterministic: crops + 2× Lanczos resampling + colour-math
   keying only (`scripts/derive_pair_assets.py`). No AI reconstruction, no
   label retouching, no saturation tricks.

## Priority rule

For product/brand imagery:
1. client-originals (highest priority)
2. other high-quality source-assets
3. prepared production derivatives
4. generated editorial art (only when needed)

Never re-compress an already-compressed derivative to make another file.

## V12 finishing pass (visual system)

1. **Illustration partials retired + deleted** (files removed from the repo,
   not just unreferenced): `ashta-laabh-seal` (radial cow seal),
   `calculator-wall-scene` (dormant wall SVG), `indian-cow`, `gaushala-scene`,
   `material-to-wall`, `indian-courtyard`, `paint-brush-stroke`,
   `rural-landscape` (SVG), `prakritik-distemper-bucket`,
   `prakritik-emulsion-bucket`, `architectural-elevation`. Only
   `gaurikrit-cow-mark` (official logo fallback) and `field-botanicals`
   (404 decorative accent) remain. `assets/js/ashta-laabh.js` deleted too.
2. **Ashta Laabh is now the shared typographic `.benefits-grid`** (app.css
   §18) on Home, Products, Why-Prakritik and both detail pages — numbers as
   real text (01–08), haldi numbering, forest names, Hindi secondary lines.
   No seal, no diagram, no interactivity needed.
3. **Product presentation = quiet catalogue panels** (app.css §14 +
   page-local detail-hero styles): hairline border only (no 3px accent
   stripe, no shadow, no gradient), a whisper of the format wash in the
   paper ground, the complete pack anchored toward the panel base, and the
   format's wall-finish study as the panel's base strip. V11 crop geometry
   unchanged (packs stay complete).
4. **Hero plates**: home (prakritik-group) and products (prakritik-pair)
   sit on quiet hairline-bordered paper plates — no accent stripe, no
   shadow, no decorative paint swash (removed). About hero plate: same
   treatment (brand-head strip kept).
5. **Calculator page**: the decorative sticky wall-scene (photo +
   never-driven SVG) was removed — the tool is the page (single column,
   max 60rem). `.calc__result` is now a styled forest panel matching the
   classes calculator.js actually emits.
6. **Why ch06 context**: the rural-landscape now renders as a framed
   editorial band inside the chapter grid (regional context only) — the
   PHP↔static class drift (`why-context-band` vs `-bg`) was fixed.
7. **Editorial imagery unchanged**: raw-material-study, interior/exterior
   finish studies, colour-wall-study, courtyard-study, business-context-
   study, rural-landscape (raster) all keep their V10 roles; zebu-study,
   exterior-wall-study, finished-wall-study, architectural-elevation
   (raster) remain on disk but unreferenced.

---

# V18 — Client-Asset Integration (2026-09-27 batch)

Commit of record for the new originals: `7a7b99ed909420c498411f7c567307420db15942`.
Inspection: VLM content analysis + pixel sampling + PDF render (full logs in the
V18 worklog). The 10 new originals below extend the 10 originals above
(now 20 total in `source-assets/client-originals/`).

## 10 New Client Originals — inspected & classified

| # | File | Dimensions | Contents | Classification | Approved website use | Prohibited / misleading use |
|---|------|------------|----------|----------------|----------------------|------------------------------|
| 11 | `WhatsApp Image 2026-09-27 at 4.10.20 PM.jpeg` | 1254×1254 | ~9 hollow cylindrical cow-dung logs stacked in a pyramid beside a clay stove with glowing embers; **"GBP Bio Products" logo + leaf graphic top (y 3.5–27.5%)**, "Cow Dung Logs" banner bottom (y 89–97.5%), faint watermark on top log (y 38–46.5%); soft bokeh background | CLIENT VISUAL REFERENCE | **Derivative crop only** (`gocast-logs-context`): y 55–88.5% band — logs + stove/fire context, branding cropped out. Contextual cow-dung-log imagery | NEVER display full image (GBP wordmark conflicts with the Gaurikrit master brand); never as official Gaurikrit packaging |
| 12 | `WhatsApp Image 2026-09-27 at 4.09.33 PM.jpeg` | 894×723 | Three cylindrical cow-dung logs with central holes on a terracotta plate with straw, clean white studio background, natural contact shadows, **no text/branding** | REAL PRODUCT IMAGE (cleanest log visual) | Primary GoCast / cow-dung-log imagery (`cow-dung-logs-plate`) — deliberate catalogue-plate presentation (white ground is intentional) | Never infer dimensions/weight/burn duration/calorific value/composition; never label as Bio-Coal |
| 13 | `WhatsApp Image 2026-09-27 at 4.09.32 PM (2).jpeg` | 1280×969 | 10 rectangular briquette-style dung logs with central holes, staggered pyramid, clean white background, natural shadows, **no text/branding** | CLIENT VISUAL REFERENCE | Secondary material visual (`cow-dung-logs-stack`) — generic caption "Client-supplied cow-dung log reference" or no caption | **Do NOT label Bio-Coal** until the client confirms this exact image represents Bio-Coal; no invented format names (GoCast Round/Brick etc.) |
| 14 | `WhatsApp Image 2026-09-27 at 4.09.32 PM (1).jpeg` | 1280×1024 | Gaurikrit kraft-box **packaging concept mockup** (3D-render quality): kraft brown, forest-green bands, haldi emblem, botanical engraving linework, rural landscape illustration; printed claims "100% NATURAL / CHEMICAL FREE / ECO FRIENDLY / SUSTAINABLE LIVING", "MADE WITH NATURE'S GOODNESS", "Good for Nature. Good for Life." | MARKETING CONCEPT (packaging visual/mockup) | **Internal design reference ONLY** — art-direction inspiration (kraft warmth, green bands, haldi accent, botanical linework) applied subtly | NEVER as hero product; NEVER as proof of an existing packaged product; do NOT propagate its printed claims site-wide |
| 15 | `WhatsApp Image 2026-09-27 at 4.09.32 PM.jpeg` | 853×1280 | Single Prakritik Paint bucket (blue Distemper configuration), clean isolated white background (verified uniform 243,243,243), sharp label: "Prakritik Paint", प्रकृतिक पेंट, Khadi India oval, cow icon, "ECO-FRIENDLY COW DUNG PAINT", the 8-benefit list, "A Swadeshi Product" | REAL PRODUCT IMAGE (high-value) | Distemper-specific feature presentation (`prakritik-distemper-single`) — product detail page, Eco-Paints feature; keep natural white plate (no redraw, no AI reconstruction, no recolour) | Do not redraw/reconstruct label; do not recolour packaging; do not present as Emulsion |
| 16 | `WhatsApp Image 2026-09-27 at 4.09.31 PM (2).jpeg` | 1280×853 | Wide landscape colour presentation: "Colours Inspired by Nature", 12 Signature Collection shades, 24 Premium Collection shades, interior visual, bucket, marketing language | OFFICIAL FACT SOURCE (colour system) + CLIENT VISUAL REFERENCE | **Shade DATA source** — names/codes/cross-checking + hex sampling for the /colours/ route (real HTML UI, never the poster as an image) | NEVER embed the poster as a website section or as the colour selector; poster marketing language stays out of copy |
| 17 | `WhatsApp Image 2026-09-27 at 4.09.31 PM (1).jpeg` | 853×1280 | Portrait colour-palette poster: Signature + Premium collections, interior + product visuals | OFFICIAL FACT SOURCE (colour system) | Cross-check shade names/codes/grouping + hex sampling | Same as #16 |
| 18 | `WhatsApp Image 2026-09-27 at 4.09.31 PM.jpeg` | 853×1280 | Second portrait colour-palette presentation | OFFICIAL FACT SOURCE (colour system) | Cross-check + hex sampling (36 swatches pixel-verified) | Same as #16 |
| 19 | `GBP Broucher1.pdf` | 1 page, 1152×768 pt | One-page client brochure: "GAURIKRIT KHADI PRAKRITIK PAINT", why-choose section, Distemper + Emulsion range (**specs match the site's locked data exactly**), science panel, 6-step process, chemical-vs-Prakritik comparison, colour direction, contact block. **Address typos: "Khurayawali / Post Amia / Khuruj"** (board #20 spells correctly) | OFFICIAL FACT SOURCE (cross-check) + MARKETING CONCEPT | Positioning/structure reference; confirms existing specs. Extra marketing claims → CLIENT_VERIFICATION_REQUIRED.md only | No fear-marketing comparison; no unverified health/performance claims; do not copy its graphic style |
| 20 | `company hoarding board 2.pdf` | 1 page, A4 portrait | Company identity board: Gaurikrit (गौरीकृत) Bio Products, legal name, **"55, Village Khuriyawali, Post Arniya, Khurja, District Bulandshahr, Uttar Pradesh – 203131, India"**, GSTIN 09AAMCG8400F1ZK, seva@gaurikrit.com, +91-9999624446 / 9837638842, "Good for Nature. Good for Life.", kraft botanical board design | OFFICIAL FACT SOURCE (company data) | Canonical company/contact verification — matches data.php COMPANY exactly. Board aesthetic = internal brand reference | Board marketing badges (100% NATURAL / CHEMICAL FREE) are NOT propagated as site claims |

## V18 brand rules (from this batch)

1. **Master brand stays GAURIKRIT.** The "GBP Bio Products" wordmark on #11 is
   a legacy/sister branding never shown on the site. No second brand identity.
2. **Master tagline stays "Good for Nature. Good for Life."** The palette
   posters' "Nature's Care. India's Future." is campaign artwork only (logged
   for confirmation, never deployed).
3. **Two shade collections.** Signature (12) and Premium (the card
   enumerates 5 groups x 6 = 30 shades, GK-201..GK-230 — while the poster
   headline prints "24 SHADES", a client-side inconsistency). The site
   displays all 30 client-supplied shades and claims no contradicting
   total (see CLIENT_VERIFICATION_REQUIRED.md). Repeated names across
   collections are NOT merged (GK-104 Mango Yellow is a separate catalogue
   entry from GK-207 Mango Yellow).
4. **Digital hex values are pixel-sampled approximations** from posters #16–18
   (median swatch color, cross-checked between VLM reading and programmatic
   sampling). The /colours/ page carries a permanent quiet disclaimer:
   "Digital previews are indicative. Actual colour may vary with surface,
   application, lighting and display."

## V18 derivative mapping

| Public file | Source | Notes |
|-------------|--------|-------|
| `assets/images/client/gocast-logs-context.webp` / `.jpg` | #11 (4.10.20) | **Branding-free contextual crop**: y 55–88.5% × full width ≈ 1254×419 — stacked logs + stove embers; GBP logo, watermark and "Cow Dung Logs" banner cropped out; VLM-verified clean. Script: `scripts/derive_client_assets_2026_09_27.py` |
| `assets/images/client/cow-dung-logs-plate.webp` / `.jpg` | #12 (4.09.33) | White-margin trim + subtle contrast lift; natural 894×~700 ratio; deliberate catalogue-plate presentation (no cutout — straw/plate shadows preserved) |
| `assets/images/client/cow-dung-logs-stack.webp` / `.jpg` | #13 (4.09.32 (2)) | White-margin trim; generic material visual (never labelled Bio-Coal) |
| `assets/images/client/prakritik-distemper-single.webp` / `.jpg` | #15 (4.09.32) | White-margin trim, natural white plate kept (label has white lid — NO cutout/keying possible); Distemper feature image |
| `assets/social/og-colours.jpg` | shade data | 8 pixel-sampled swatches + mark + "Colours Inspired by Nature" (established OG template) |
| `assets/social/og-products.jpg` | pair + #12 | Regenerated: paint pair + clean log plate — the ecosystem story |
| `assets/social/og-home.jpg` | pair + #12 | Regenerated: two real objects (paint + logs) |

Archival copies of every derivative: `source-assets/derived/2026-09-27/`.

---

## V19 — Master image system + provenance (2026-09-27, this pass)

V19 built ONE art-directed image system: 4K masters in
`source-assets/masters/2026-09-27/`, public responsive derivatives in
`assets/images/ecosystem/` (AVIF + WebP + JPEG, 640–2560 ladder, srcset/sizes
on every placement). Deterministic pipeline: `scripts/build_v19_masters.py`
(+ `scripts/build_v19_derivatives.py`). No AI reconstruction of any factual
product pixel anywhere.

### Master registry (SOURCE / TYPE / PRESERVATION / GENERATIVE AREAS / USE)

| Master | SOURCE | TYPE | FACTUAL PRESERVATION | GENERATIVE AREAS | PUBLIC USE |
|---|---|---|---|---|---|
| `home-hero-ecosystem-4k.jpg` (3840×2560) + `-mobile-4k.jpg` (2000×2500) | V11 pair cutouts (#7→`prakritik-distemper/emulsion-from-pair.png`) + client log plate (#12) | **real-enhanced composite** | Both bucket cutouts pasted pixel-exact (labels, colours, rims untouched); plate mirrored + edge-unmixed only | background sweep (procedural limewash, no AI), contact shadows, grain | home hero (LCP, fetchpriority=high; mobile portrait variant ≤899px) |
| `eco-paints-pair-4k.jpg` (3840×2400) | same pair cutouts | **real-enhanced composite** | identical factual treatment | same procedural background | home four-directions 01 + documented family, products hero/eco-family, about stage 02, sustainability pair contexts |
| `prakritik-distemper-4k.jpg` (2160×2640) | #15 blue-bucket cutout (`prakritik-distemper-single-cut.png`, V18 flood-key) | **real-enhanced composite** | bucket pixels exact (label/colours unchanged; capped ±6% WB on near-whites only) | procedural sweep + shadow | distemper detail hero (cover-fit panel), sustainability wall-coating outcome |
| `prakritik-emulsion-4k.jpg` (2160×2640) | `prakritik-emulsion-from-pair.png` | **real-enhanced composite** | same | same | emulsion detail hero |
| `material-development-4k.jpg` (2880×1920) | #15 cutout | **real-enhanced composite** | same | same | home stage 02 (product WITH context — never a giant label crop) |
| `gocast-editorial-4k.jpg` (3200×2400) | #12 plate (flood-key cutout, shadow-junk keying) | **real-cropped composite** | plate/logs/straw pixels exact; mirrored for lighting match | sweep + shadow | home four-directions 02, products GoCast feature, partners strip |
| `gocast-material-4k.jpg` (3840×2560) | #13 stack (end-grain crop 30–94% × 18–82%) | **real-cropped** | crop + contrast only | none | about stage 03, sustainability fuel outcome |
| `gocast-context-4k.jpg` (3840×1286) | #11 GBP-free band (V18 crop) | **real-cropped** | contrast lift only | none | reserved (not placed in V19 pages) |
| `innovation-research-4k.jpg` (3840×2400) | rawmat (#gen) + #13 log crop + wall (#gen) as three sample slabs | **hybrid composition** | log chip pixels real; other two chips are from generated category images (below) | slab frame + sweep | home innovation teaser, innovation hero, about idea chapter |
| `biocoal-editorial-4k.jpg` (3840×2880) | z-ai generation (basis: `/tmp/v19-gen/biocoal-1.png`, prompt archived below) | **representative-generated** | n/a — contains NO Gaurikrit product, NO packaging, NO text, NO logo (VLM-verified) | whole scene | home four-directions 03, products Bio-Coal section, partners strip |
| `utility-material-direction-4k.jpg` (3840×2880) | z-ai generation (basis `/tmp/v19-gen/utility-1.png`, 5% edge crop) | **representative-generated** | n/a — unbranded moulded natural forms; NO text/logos (VLM-verified) | whole scene | home four-directions 04, products Utility section, partners strip |
| `colours-wall-4k.jpg` (3840×2192) | z-ai generation (basis `/tmp/v19-gen/wall-2.png`) | **representative-generated** | n/a — generic interior; wall-only SVG tint mask M101,115 H1236 V645 + bench hole | whole scene | /colours/ visualizer, home stage 03, calculator hero plate |
| `rawmat-4k.jpg` (3840×2192) | z-ai generation (basis `/tmp/v19-gen/rawmat-1.png`) | **representative-generated** | n/a — generic biomass/straw surface, no text | whole scene | home stage 01, about resource chapter, sustainability hero, why-prakritik flow |

### Generation bases (prompts summarised; masters carry the unmix/relight/grain pipeline)

- **Bio-Coal**: "dense dark biomass bio-coal fuel briquettes… matte black/deep
  charcoal… 3/4 view ~30° above, 55mm, soft side light, warm limestone/paper
  background, no text/logos/fire/leaves." Dark + dense + industrial vs GoCast's
  brown fibrous natural logs — the required visual distinction (VLM-verified).
- **Utility**: "unbranded moulded natural-material forms — trays, discs,
  pressed tiles, plant-fibre textures, warm tan/kraft/clay, 35° elevated,
  soft daylight, no text/labels/packaging." Reads as material prototypes,
  NOT commercial tableware (VLM comparison: utility-1 beat utility-2 which
  read as dinnerware).
- **Wall**: "bright minimal room, very large flat warm ivory limewash wall,
  soft daylight from left, bench + jute rug corner, 50mm, no text/people."
  Chosen for tintability (9/10 VLM) — wall-1 rejected (props broke the wall).
- **Raw material**: "raw biomass patty with golden straw fibre drying on warm
  clay, macro, warm sunlight." Chosen for organic believability (rawmat-2
  rejected: cloned-straw artifacts).

### V19 alt-text discipline (§58)

Real product images say "Prakritik Distemper/Emulsion paint pack…";
representative visuals say "Representative biomass briquette material study
for the Bio-Coal category" / "Representative moulded natural-material utility
forms…" and carry an on-image "Category visual" tag on home + explicit
figcaptions on products. No generated image is ever described as a
documented Gaurikrit product.

### Removed from public assets (§71; originals/masters retained in source-assets/)

`products/prakritik-pair.{jpg,webp}` (superseded by the pair master),
`products/prakritik-{single-can,two-buckets,distemper,emulsion}.jpg` (legacy
low-res), `editorial/{colour-wall,finished-wall,interior-wall,exterior-wall,
exterior-wall-v2,architectural-elevation,business-context,zebu}-study.{jpg,webp}`
(unreferenced), `illustrations/` folder (legacy). The from-pair cutout PNGs
(+ webp serving copies) stay: they are live pipeline inputs and are still
served on the products page catalogue chapters.

---

## V20 — hero transitioning showcase + Bio-Coal/Utility client-poster upgrade (2026-10-16 originals)

### New client originals (untouched, in `source-assets/client-originals/`)

| File | Product direction | VLM-verified contents |
|---|---|---|
| `WhatsApp Image 2026-10-16 at 7.45.04 AM.jpeg` (1280×853) | Eco-Paints | Three Prakritik Paint buckets (Emulsion, Emulsion, Distemper); Gaurikrit + Khadi India branding; "प्रकृतिक पेंट"; anti-bacterial/anti-fungal/eco-friendly claims |
| `WhatsApp Image 2026-10-16 at 7.45.05 AM.jpeg` (1024×1024) | Bio-Coal Logs | Gaurikrit BIO-BRIQUETTES poster — "Premium Renewable Biomass Fuel"; cylindrical hollow briquettes; high-calorific / low-moisture / low-ash claims |
| `WhatsApp Image 2026-10-16 at 7.45.05 AM (1).jpeg` (1024×1024) | Cow-Dung Logs | Gaurikrit COW-DUNG LOGS poster — "Premium Biomass Fuel"; made from processed cow dung; havan/crematorium/boiler/industrial use |
| `WhatsApp Image 2026-10-16 at 7.45.05 AM (2).jpeg` (853×1280) | Eco Utility Products | Gaurikrit ECO UTILITY PRODUCTS poster — Dhoop Cups, Cow-Dung Diyas, Biodegradable Disposable Plates, Eco Glasses/Cups |

### Derived hero carousel ladders (`scripts/prepare_hero_carousel_assets.py`)

Pillow avif+webp+jpg, 2 rungs per slide (long-edge 640 + native-max capped at
1280; NO upscaling). Files named by ACTUAL pixel width so the `<source srcset
Ww>` descriptor is truthful (the portrait utility poster therefore advertises
426w / 853w). Lives in both `dist-hostinger/assets/images/ecosystem/` (public)
and `source-assets/client-derived/hero/` (archive + `manifest.json`).

| Slide stem | Rungs (px w) | Intrinsic | Used in |
|---|---|---|---|
| `hero-eco-paints` | 640, 1280 | 1280×853 | hero slide 1 |
| `hero-bio-coal-logs` | 640, 1024 | 1024×1024 | hero slide 2 |
| `hero-cow-dung-logs` | 640, 1024 | 1024×1024 | hero slide 3 |
| `hero-eco-utility-products` | 426, 853 | 853×1280 | hero slide 4 |

### Derived family-card crops (`scripts/prepare_family_card_assets.py`)

3/2 crops that preserve product identity + label text (Part 6 upgrade of the
homepage "Four directions" grid and the Products page direction sections).

| Stem | Source | Crop anchor | Intrinsic crop | Rungs | Replaces |
|---|---|---|---|---|---|
| `family-bio-coal-logs` | bio-briquettes poster | center | 1024×683 | 640, 960, 1024 | `biocoal-editorial` (representative-generated) |
| `family-eco-utility-products` | utility poster | top | 853×569 | 640, 853 | `utility-material-direction` (representative-generated) |

### Factual-discipline changes

The homepage 4-card grid and the Products page Bio-Coal + Utility direction
sections previously labelled these two as "Category visual" / "Representative …
visual — not a documented product photograph" because the imagery was
unbranded generated material studies. With the 2026-10-16 client product
posters now integrated, those disclaimers are removed and the alt text /
figcaptions / aria-labels now read "Client-supplied Gaurikrit … product
poster". No invented claims/specs/certifications were added — all claims
visible on screen are the client's own poster copy. The `biocoal-editorial`
and `utility-material-direction` masters are retained on disk (still used by
the For-Business `biz-hero__ecosystem` tile mosaic); only the homepage grid
and Products direction sections switched to client imagery.

### Components / files touched

- `dist-hostinger/index.php` — hero `<style>` + markup + `$HERO_SLIDES` data;
  `$familyMedia` array (Bio-Coal/Utility stems + representative=false); family
  card `<img>` fallback now uses `max($m['ladder'])`.
- `build-static.mjs` — JS twin of all the above (HERO_SLIDES, heroSlides,
  heroDots, `.hero-showcase*` CSS, carousel markup, mediaSpec with widths/fb,
  familySection photoSpec with w/h/fb/real, accurate figcaptions); added
  `hero-carousel.js` script tag.
- `dist-hostinger/products/index.php` — Bio-Coal + Utility direction-section
  figures upgraded to client crops (accurate width/height, no CLS).
- `dist-hostinger/includes/footer.php` — `hero-carousel.js` script tag.
- `dist-hostinger/assets/js/hero-carousel.js` — NEW vanilla-JS carousel module.
- `dist-hostinger/assets/js/app.js` — `HeroCarousel` added to boot `mods`.
- `scripts/prepare_hero_carousel_assets.py` + `prepare_family_card_assets.py`
  — NEW reproducible asset pipelines (Pillow).

---

## V22 — 2026-10-29 client batch (OneDrive ZIP): final carousel artworks + four-stage flow imagery

**Source originals (preserved verbatim, never modified):**
`source-assets/client-originals/2026-10-29-update/` — 19 files from the client's
OneDrive ZIP (`OneDrive_2026-10-29.zip`). Full inventory with SHA-256 hashes
recorded at intake; every file visually inspected (VLM) before selection.

### Selected and used on the site

| Original | Dimensions | Type | Used for |
|---|---|---|---|
| `Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Eco_Paints_1920x1080.webp` | 1920×1080 | Client artwork (paint buckets) | Hero slide 1 + Eco-Paints portfolio card |
| `Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Bio_Briquettes_1920x1080.webp` | 1920×1080 | Client artwork (briquettes) | Hero slide 2 + Bio-Briquettes portfolio card + Products page |
| `Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Cow_Dung_Logs.png` | 1672×941 | Client artwork (logs) | Hero slide 3 + Cow-Dung Logs portfolio card + Products page |
| `Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Eco_Utility_Products_1920x1080.webp` | 1920×1080 | Client artwork (utility) | Hero slide 4 + Utility portfolio card + Products page |
| `Cow-Dung pile-3.png` | 1672×941 | Photograph (no text) | Four-stage flow — Stage 01 Cow Dung |
| `Natural waste processing.png` | 1254×1254 | Conceptual 3D render | Four-stage flow — Stage 02 Processing & Innovation (caption stays neutral: "conceptual visual", NOT claimed as Gaurikrit's facility) |
| `Earth globe with green leaf arrows-4.png` | 1254×1254 | 3D render (no text) | Four-stage flow — Stage 04 Environmental Impact |

### Preserved but not embedded on the site

| Original | Notes |
|---|---|
| `Cow-Dung pile-1/2/4.png` | Alternative raw-material photography (pile-3 selected — clearest composition). Available for future use. |
| `From Cow Dung to a Greener Future.png` | Wide lifecycle illustration — used as a visual reference for the four-stage flow; NOT embedded (embedded words would be unreadable at card size; the flow is recreated in accessible HTML per client instruction). |
| `From Cow Dung to Sustainable Solutions-1.png` | Wide four-stage flow graphic (1983×793) — same treatment: reference only. |
| `GBP Paint Bucket.png`, `GBP Products Banner.png` | Older promotional materials — superseded by the Final-4 carousel artworks. |
| `GBP Bio-Briquettes.jpeg`, `GBP Cow-Dung Logs.jpeg` | Square poster variants — superseded by the landscape carousel artworks. |
| `GBP Futureline Products Showcase-1/2/3.png` | Older utility showcase materials — superseded. |

### Derived responsive ladders (`scripts/derive_client_assets_2026_10_29.py`)

Pillow avif (q58/s6) + webp (q82/m6) + jpg (q87 progressive), resized from the
preserved originals only (never from other derivatives), never upscaled, files
named by ACTUAL pixel width. Archive copies + `manifest.json` in
`source-assets/client-derived/2026-10-29/`.

| Stem | Source | Rungs | Used on |
|---|---|---|---|
| `carousel-eco-paints` | Eco-Paints artwork | 640, 960, 1280, 1920 | Homepage hero + portfolio + mini-grid |
| `carousel-bio-briquettes` | Bio-Briquettes artwork | 640, 960, 1280, 1920 | Homepage hero + portfolio + mini-grid + /products/ |
| `carousel-cow-dung-logs` | Cow-Dung Logs artwork | 640, 960, 1280 | Homepage hero + portfolio + mini-grid + /products/ |
| `carousel-eco-utility-products` | Eco Utility artwork | 640, 960, 1280, 1920 | Homepage hero + portfolio + mini-grid + /products/ |
| `flow-cow-dung` | Cow-Dung pile-3.png | 640, 960, 1280 | Homepage flow Stage 01 |
| `flow-processing` | Natural waste processing.png | 640, 960 | Homepage flow Stage 02 |
| `flow-impact` | Earth globe PNG | 640, 960 | Homepage flow Stage 04 |

### Terminology change (recorded per client instruction, V22)

- **"GoCast Logs" → "Cow-Dung Logs"** — the name printed on the client's
  supplied product artwork. Family ID `gocast-logs` → `cow-dung-logs`;
  legacy anchor `/products/#gocast-logs` preserved as an invisible alias.
- **"Bio-Coal Logs" → "Bio-Briquettes"** — same reason. Family ID
  `bio-coal-logs` → `bio-briquettes`; legacy anchor
  `/products/#bio-coal-logs` preserved as an invisible alias.
- Form field VALUES (`gocast-logs`, `bio-coal-logs` in `$INTEREST_OPTIONS`)
  deliberately kept stable so existing enquiry deep links and backend
  validation continue to work; only the visible LABELS changed.

### Components / files touched (V22)

- `dist-hostinger/index.php` — `$HERO_SLIDES` (4 landscape artworks, 16/9
  frame), flow stages 01/02/03/04 (new imagery + 2×2 mini-grid for Stage 03),
  `$familyMedia` (carousel stems), circular section condensed to a summary +
  link to /sustainability/, innovation section restored to
  `innovation-research`.
- `dist-hostinger/includes/data.php` — `$FAMILIES` renamed entries, menus,
  footer links, form labels, application groups.
- `dist-hostinger/products/index.php` — direction sections renamed with new
  anchors + legacy alias spans; figures switched to client artworks.
- `dist-hostinger/assets/css/app.css` — `.family__media--photo` frame 3:2→16:9
  with `object-fit: contain`.
- `dist-hostinger/contact|for-business|sustainability/index.php` — wording.
- Mirrors of all of the above under `docs/`.
- Retired from use (files kept on disk): `hero-*` carousel ladders (V20),
  `family-bio-coal-logs`, `family-eco-utility-products`, `rawmat` /
  `innovation-research` on the flow (innovation-research still used in the
  Research & Innovation section), `colours-wall` on the flow.

### V22.1 — Biodegradable Product Showcase (Stage 03, 2026-10-29)

The client requested replacing the homepage Stage 03 (Product Portfolio)
image with `Biodegradable Product Showcase.png` from the shared folder.

**Filename resolution**: The exact filename `Biodegradable Product
Showcase.png` is not present in any shared folder or client-originals
archive we can access. The closest content match — a comprehensive 2×2
biodegradable utility-products showcase (Dhoop Cups, Cow-Dung Diyas,
Biodegradable Disposable Plates, Eco Glasses) under the
"GAURIKRIT® ECO UTILITY PRODUCTS / Sustainable Solutions from Nature"
header — is `GBP Futureline Products Showcase-2.png` from the
2026-10-29 OneDrive batch. This substitution is documented here and in
the final report; the client should confirm it is the intended artwork.

- **Source (preserved byte-for-byte)**:
  `source-assets/client-originals/2026-10-29-update/GBP Futureline Products Showcase-2.png`
- **Intrinsic dimensions**: 1024 × 1536 (portrait, 2:3)
- **SHA-256**: `2539773079f6a8f42b33b1ea7ff7342e442f8f3c7c7024d4de86856df0569917`
- **File size**: 2,275,653 bytes
- **Archived original**: `source-assets/client-derived/2026-10-29-fixes/biodegradable-product-showcase-original.png`
- **Derivatives** (generated by `scripts/derive_portfolio_showcase.py`,
  capped at native width, never upscaled; avif q=58 / webp q=82 / jpg q=87):
  - `flow-portfolio-640.{avif,webp,jpg}` (640 × 960)
  - `flow-portfolio-960.{avif,webp,jpg}` (960 × 1440)
- **Placement**: Homepage Stage 03 (Product Portfolio) in both
  `dist-hostinger/index.php` and `docs/index.html` (generated from
  `build-static.mjs`). Uses `resource-step__figure--poster` with
  `object-fit: contain` so the complete poster — embedded labels, logos,
  product imagery — is never cropped.
- **Alt text**: "Gaurikrit biodegradable product showcase — dhoop cups,
  cow-dung diyas, biodegradable plates and eco glasses"

The previous Stage 03 implementation (a 2×2 mini-grid of four separate
carousel artworks) is retired. The four individual product directions are
still represented in the hero carousel and the families section below.

### V22.1 — Emulsion image reconciliation

The PHP product data previously declared `prakritik-emulsion-from-pair.png`
(638 × 612) as the official Emulsion image, while the generated static
page used `prakritik-emulsion-1280.jpg` (1280 × 1564). Both builds now
use a single consistent source: a clean cutout derived from
`source-assets/client-originals/WhatsApp Image 2026-10-16 at 7.45.04 AM.jpeg`,
produced by `scripts/fix_emulsion_and_rawmat.py`.

- **Source**: `WhatsApp Image 2026-10-16 at 7.45.04 AM.jpeg`
- **Derivatives**: `prakritik-emulsion-{640,960,1280,1600}.{avif,webp,jpg}`
  (intrinsic 1280 × 960, 4:3) + `prakritik-emulsion-single-cut.png/.webp`
  (client image archive) + `og-emulsion.jpg` (social card).
- **Framing**: `.product-detail__panel` uses `aspect-ratio: 4/3` with
  `object-fit: contain` so the complete bucket, lid, handle and label
  are always visible.
- VLM-verified: no pink remnants, no halos, clean base, complete label.

### V22.1 — Raw-material photograph reconciliation

The About and Sustainability pages previously referenced the old `rawmat`
ladder and descriptions referring to "generic biomass or straw fibre".
Replaced with genuine cow-dung pile photographs from the 2026-10-29
client originals:

| Placement | Stem | Source original |
|---|---|---|
| Homepage Stage 01 (Cow Dung) | `flow-cow-dung` | `Cow-Dung pile-3.png` |
| About / Our Story (hero + Stage 01) | `rawmat-shed` | `Cow-Dung pile-2.png` |
| Sustainability (hero) | `rawmat-cakes` | `Cow-Dung pile-4.png` |
| Why Prakritik (Chapter 01) | `rawmat-tree` | `Cow-Dung pile-1.png` |

All four sources are genuine photographs of cow-dung piles supplied by
the client on 2026-10-29. No generated straw images remain in active use.

### V22.1 — For Business page parity

Both `dist-hostinger/for-business/index.php` and `docs/for-business/index.html`
now use the same 2×2 tile hero composition featuring the four approved
client-supplied carousel artworks:
`carousel-eco-paints`, `carousel-cow-dung-logs`, `carousel-bio-briquettes`,
`carousel-eco-utility-products` (each 1280 × 720, `object-fit: cover`).
The old four-tile grid using `eco-paints-pair`, `gocast-editorial`,
`biocoal-editorial` and `utility-material-direction` is retired.

### V22.1 — build-static.mjs as authoritative source

`build-static.mjs` is corrected so that running `node build-static.mjs`
reproduces the approved current website in `docs/` without restoring old
wording or old image stems. All obsolete public-facing product names
(`GoCast Logs`, `Bio-Coal Logs`, `Utility Products` as a direction name)
and the heading `One resource. Four directions.` have been removed from
active templates and data definitions. Legacy HTML IDs, URL anchors and
form submission values (`gocast-logs`, `bio-coal-logs`, `utility-products`)
are preserved for compatibility; only visible labels changed.

### V22.2 — Futureline product status (client-confirmed, 2026-10-29)

The client confirmed that Bio-Briquettes and Eco Utility Products are
Futureline products, not yet in production. The `FAMILIES` data in both
`build-static.mjs` and `dist-hostinger/includes/data.php` now carries a
`statusVariant` field with three values: `documented` (Eco-Paints),
`development` (Cow-Dung Logs), and `futureline` (Bio-Briquettes and
Eco Utility Products).

The `status` display text for the two Futureline directions is
"Futureline · Not yet in production". CSS variants
`.family__status--futureline` and `.status-badge--futureline` render
this with the haldi accent and forest-green text — consistent with the
existing design system, legible on desktop and mobile, and accessible
via `title` attributes on the badges.

The hero carousel sub-captions for Bio-Briquettes and Eco Utility
Products now read "Futureline · Not yet in production"; Cow-Dung Logs
reads "Development direction"; Eco-Paints reads "Prakritik Paint
family".

All availability-implying language has been removed. The client-supplied
artwork for both directions is preserved byte-for-byte; status wording
appears only as separate HTML text, never edited into the images.

### V22.3 — Emulsion image correction + Stage 02 conceptual qualifier

**Emulsion image**: The previous V22.1 cutout (from WhatsApp Image
2026-10-16 at 7.45.04 AM.jpeg) had defective bottom edges — jagged
outline, torn/peeling label remnants, and cutout artifacts confirmed
by VLM inspection. Per the audit requirement to "stop iterating on a
defective cutout" and "prefer a clean intact product photograph," the
Emulsion image is now derived from `GBP Paint Bucket.png` (1536×1024)
from the 2026-10-29 OneDrive archive.

- **Source**: `source-assets/client-originals/2026-10-29-update/GBP Paint Bucket.png`
- **SHA-256**: `69d2c6e0ba3fc0d2...` (full hash in client-originals)
- **Intrinsic dimensions**: 1536 × 1024 (3:2 landscape)
- **Content**: Professional photograph showing the Prakritik Paint range
  (Emulsion, Distemper, Emulsion) on a wooden surface with white brick
  wall background. Clean natural bottom edges — no cutout artifacts.
- **Derivatives**: `prakritik-emulsion-{640,960,1280,1536}.{avif,webp,jpg}`
- **Panel**: 4:3 aspect-ratio with `object-fit: contain` (image is 3:2,
  so small top/bottom letterboxing appears — acceptable as a matted look)
- **Alt text**: "Prakritik Emulsion paint pack — the Prakritik Paint
  range with the Emulsion bucket visible on the right"
- **VLM-verified**: Clean professional photograph, no defects, complete
  buckets with clean edges, no cutout artifacts.

The Distemper image remains unchanged (clean cutout from the 2026-09-27
pair photo, VLM-verified as clean with no defects).

**Stage 02 Processing & Innovation**: Added a visible italic qualifier
caption "Illustrative processing concept — not a photograph of Gaurikrit's
facility." below the stage description. This ensures the conceptual
`Natural waste processing.png` artwork cannot be mistaken for a
photograph of Gaurikrit's actual operations. The alt text already said
"Conceptual visual" but the audit required a visible qualifier.
CSS: `.resource-step__qualifier` (0.6875rem, italic, muted, opacity 0.8).

### V23 — Complete client asset integration

All 19 original assets from OneDrive_2026-10-29.zip are now accounted
for and implemented. This section records the 7 assets that were
previously unused or underused and have now been integrated.

| # | Original file | Stem | Placement | Derivatives |
|---|---|---|---|---|
| 8 | GBP Bio-Briquettes.jpeg | `gbp-bio-briquettes` | Products page, Bio-Briquettes section poster | 640, 960, 1024 |
| 9 | GBP Cow-Dung Logs.jpeg | `gbp-cow-dung-logs` | Products page, Cow-Dung Logs section poster | 640, 960, 1024 |
| 10 | GBP Futureline Products Showcase-1.png | `showcase-utility` | Products page, Eco Utility Products section poster | 640, 960, 1022 |
| 12 | GBP Futureline Products Showcase-3.png | `showcase-innovation` | Innovation page, documented-outcome section | 640, 960, 1254 |
| 14 | GBP Products Banner.png | `products-banner` | Products page, ecosystem banner after hero | 640, 960, 1280, 1536 |
| 7 | From Cow Dung to a Greener Future.png | `journey-greener` | Sustainability page, after circular-economy section | 640, 960, 1280, 1672 |
| 6 | From Cow Dung to Sustainable Solutions-1.png | `journey-sustainable` | About page, after company-info section | 640, 960, 1280, 1600, 1983 |

All infographics and banners carry visible italic qualifiers:
"Illustrative direction — not a verified production process or measured
environmental outcome." The GBP Products Banner caption explicitly
states "Bio-Briquettes and Eco Utility Products are Futureline products,
not yet in production."

**Logo transparency**: The existing logo files
(`gaurikrit-logo-mark.png`, `gaurikrit-logo-mark-sm.png`,
`gaurikrit-logo-full.png`) already have genuine alpha-channel
transparency (verified: corner pixels alpha=0, edge samples 95%+
transparent). No background-removal was needed. The header's
`.brand__mark` uses `background: var(--paper)` which matches the site's
paper background, so the logo blends naturally without a visible
rectangular tile. VLM-confirmed: "blends naturally into the page
background... no visible white or off-white rectangular background
tile."

**Asset coverage summary (all 19)**:
- 4 cow-dung pile photos: Home (pile-3), About (pile-2), Sustainability (pile-4), Why Prakritik (pile-1)
- 4 carousel artworks: Homepage hero carousel (all 4)
- Earth globe: Homepage Stage 04 (flow-impact)
- Natural waste processing: Homepage Stage 02 (flow-processing)
- GBP Paint Bucket: Emulsion product page (prakritik-emulsion)
- GBP Futureline Products Showcase-2: Homepage Stage 03 (flow-portfolio)
- GBP Bio-Briquettes: Products page Bio-Briquettes poster
- GBP Cow-Dung Logs: Products page Cow-Dung Logs poster
- GBP Futureline Products Showcase-1: Products page Eco Utility poster
- GBP Futureline Products Showcase-3: Innovation page material study
- GBP Products Banner: Products page ecosystem banner
- From Cow Dung to a Greener Future: Sustainability page infographic
- From Cow Dung to Sustainable Solutions-1: About page infographic

### V29 — Complete client asset integration + Story1.1 Our Story page

**New client assets (2026-11-14 archive)**: 27 entries verified (25 images +
2 docx). The delivered pack contains WebP quality-95 derivatives of the
original PNG files (not byte-identical originals). The original PNG byte
streams are NOT in this repository. Original filenames and SHA-256 hashes
are recorded in `source-assets/client-originals/2026-11-14-update/ASSET_MANIFEST.csv`
(copied from the client pack). JPEG and existing WebP files were copied
byte-for-byte unchanged. Both DOCX files were copied byte-for-byte unchanged.
The WebP derivatives in `source-assets/client-originals/2026-11-14-update/`
are the highest-quality available sources for the new standalone images;
they are optimized derivatives, not original PNGs.

**Homepage changes**:
- Removed "Eco-Paints, documented end to end" section (homepage only)
- Removed "Where Tradition Meets Technology" section (homepage only)
- Section order: Hero → From Waste to Resource → One Resource, Four Solutions
  → Circular → Vision/Mission → Partnership
- Stage 03 image replaced: `flow-portfolio` now uses Biodegradable Product
  Showcase (was Showcase-2). The Biodegradable Product Showcase is
  byte-identical to GBP Futureline Products Showcase-3 (confirmed by SHA-256).
- All heading terminal full stops removed across all 14 routes.

**Our Story page** (`/about/`): Completely rebuilt with Story1.1 content:
- Opening: "When Reverence Becomes Responsibility" + Gir cow/calf image
- Section 1: Restoring the Dignity of Gau Mata + Tender Moment image
- Section 2: Giving Farmers a Reason to Care + Product Showcase image
- Section 3: Saving Trees by Rethinking Fuel + cattle-shelter image (extracted
  from Story1.1.docx, no standalone equivalent)
- Section 4: Cleaner Streets + campus image (embedded image5 from docx,
  qualified as "Concept visual — artist's impression")
- Section 5: From India's Traditions to India's Tomorrow (forest section)
- Closing: "She Gave Us a Lifetime of Nourishment. We Owe Her a Lifetime of
  Dignity" (Story1.1's closing, NOT Story2's alternate quote)
- Product statuses preserved: Bio-Briquettes + Eco Utility = Futureline;
  Cow-Dung Logs = development direction
- Grammar fixes: "bi-products" → "by-products"; "becoming" → "becomes"
- Go-Cast naming: used neutral "Cow-Dung Logs" (pending client confirmation)
- Story2 purchasing claim NOT included
- Company-info section preserved at bottom

**Story image derivatives**:
- `story-gir-cow-calf` ← Golden-Hour Gir Cow and Calf-2.webp (1254×1254)
- `story-tender-moment` ← Tender Moment with a Resting Cow.webp (1224×1285)
- `story-product-showcase` ← Biodegradable Product Showcase.webp (1254×1254)
- `story-cattle-shelter` ← image4.png extracted from Story1.1.docx (1028×1188)
- `story-campus` ← image5.jpeg extracted from Story1.1.docx (1101×618)
- `flow-portfolio` ← Biodegradable Product Showcase.webp (1254×1254, replaces
  old Showcase-2 derivatives)

**Unused but inventoried assets**:
- `Golden-Hour Gir Cow and Calf.webp` (portrait, 1122×1402) — alternate shot,
  not used (avoid duplicate of the -2 variant)
- `Gaurikrit Bio Products at Sunrise.webp` — distinct from Campus at Sunrise,
  no Story1.1 section references it; placement TBD
- `GBP Futureline Products Showcase-2.webp` — retired from homepage Stage 03;
  still exists in repo for provenance

---

## V81 — client WhatsApp review corrections (batch 1)

Client review screenshots (10 WhatsApp images, 2026-11-30 batch) requested
image changes; every derivative below comes from client-supplied originals
only. Script of record: `scripts/derive_v81_client_corrections.py`.

| Stem / change | Source original | Notes |
|---------------|-----------------|-------|
| `story-product-showcase` (re-derived, 1254×1254 native ladder) | `2026-11-14-update/Biodegradable Product Showcase.webp` | Client: "this is not the updated image" (About S3). Updated grass/hut rendition replaces the older flat-ground one; same 1254×1254 native ladder (no upscaling). |
| `bio-briquettes-full` (new, 1024×1024 ladder) | `2026-10-29-update/GBP Bio-Briquettes.jpeg` | Client: "why one image is full and another one is zoomed in?" — Bio-Briquettes now shows the FULL official artwork, matching Cow-Dung Logs. Futureline status stays in copy + caption. |
| `utility-box-cut` (new, transparent webp+png) | cutout of `eco-utility-box-1280.jpg` (client 2026-11 ZIP photograph) | Client: "place image of eco utility products." + "only product" pattern. Kraft box cut out (hand-marked silhouette polygon, 2px feather) — no tabletop/plants background. **V88: retired from both placements** (see V88 note below); the files remain in `assets/images/ecosystem/` unused. |
| Hero/Stage imagery rotation (no new pixels) | existing client-supplied stems | Client: "this image needs to be change" / "this one also" / "this one too" — the three dung-pile placements rotate distinct client photographs: Home Stage 01 → `rawmat-tree` (pile-1), About S4 → `rawmat-shed` (pile-2), Sustainability hero → `cow-dung-pile3` (pile-3). *(Superseded by V82–V86: all three placements now use pile-1 per explicit client corrections.)* |
| Product detail heroes | existing `assets/images/client/prakritik-distemper-single-cut.png` / `prakritik-emulsion-single-cut.png` | Client: "only bucket image without background" — transparent cutouts replace the flattened solo JPGs on both detail pages; panels sit on the limewash page ground (client: "make it same as home page BG color"). |

## V88 — Eco Utility Products artwork placement (supersedes the V81 `utility-box-cut` mapping)

Client instruction (December 2026): use the official
`Gaurikrit_Eco_Utility_Products_1920x1080 (1)` artwork in place of the
kraft-box cutout (`utility-box-cut-*.webp`), keeping the viewing layout
intact.

- **Source original (immutable):**
  `source-assets/client-originals/2026-10-29-update/Gaurikrit_Final_4_Carousel_Images/Gaurikrit_Eco_Utility_Products_1920x1080.webp`
- **Deployed derivatives (no new derivation needed):** the existing
  `carousel-eco-utility-products-{640,960,1280,1920}` avif/webp/jpg ladder in
  `dist-hostinger/assets/images/ecosystem/` — the 2026-10-29 derivative set of
  that exact original (verified visually identical artwork; 1280×720 at the
  1280 step).
- **Placements changed (PHP + build-static.mjs mirrors together):**
  - Products page §9 (Eco Utility Products family section) — full 16:9
    artwork at natural ratio on the standard paper plate; `--cutout`
    modifier removed.
  - Sustainability page §2 resource-utilisation, Eco Utility Products card —
    `resource-step__figure--contain` added (same treatment as Bio-Briquettes,
    V83 "don't zoom this image"): the 16:9 poster shows in full inside the
    4/3 plate on the limewash ground, no crop.
- The V81 `utility-box-cut` files are no longer referenced by any page.

No fabricated imagery. All masters remain untouched client originals.

## V93 — About S3 story-product-showcase → client Eco Utility Products poster (2026-12-08)

- **Client instruction:** "use this image" — replace the About S3
  (`/about/`, Section 3 "Saving Trees by Rethinking Fuel") figure with the
  Eco Utility Products poster.
- **Source original (immutable, already archived):**
  `source-assets/client-originals/2026-10-29-update/GBP Futureline Products Showcase-2.png`
  — SHA-256 `2539773079f6a8f42b33b1ea7ff7342e442f8f3c7c7024d4de86856df0569917`,
  1024×1536 (portrait 2:3), 2,275,653 bytes. The file supplied by the client
  on 2026-12-08 was verified byte-identical to this archived copy, so no new
  client-original entry is needed.
- **Derivation:** `scripts/derive_story_showcase_v93.py` (Lanczos, no crop,
  no upscaling — the poster's header/footer banners must stay intact):
  `story-product-showcase-{640,960,1024}.{avif,webp,jpg}` deployed to
  `dist-hostinger/assets/images/ecosystem/` and mirrored in
  `docs/assets/images/ecosystem/` (Vercel serves docs/). Intermediates
  archived under `source-assets/client-derived/2026-12-08-showcase2-story-showcase/`.
- **Ladder change:** the square 1254 rung (from the 2026-11-14 Biodegradable
  Product Showcase, byte-identical to Showcase-3) is removed; the PHP srcset,
  the docs mirror and `build-static.mjs` now request widths [640, 960, 1024]
  with img dimensions 960×1440 (2:3).
- **Alt/figcaption updated** to describe the utility-products poster.
- **Open flag for client confirmation:** corrections(3) p7 had pasted a
  Khadi India co-branded lifestyle scene for this slot; Showcase-2 is the
  Eco Utility Products poster instead. Committed per the developer's
  explicit 2026-12-08 instruction; revert or re-derive if the client
  confirms a different target image.

No fabricated imagery. All masters remain untouched client originals.

## V94 — farmer-cow + pile1 replaced; About S5 highlight removed (2026-12-08)

- **Client instruction (three edits in one message):**
  1. "use this image" for `story-farmer-cow-14` → Golden Morning Cattle Yard.png
  2. `cow-dung-pile1` → Natural waste processing.png
  3. remove the highlight behind "Not merely by manufacturing products…" (About S5)

- **story-farmer-cow-14 (About S2 figure "Golden morning in the cattle yard")**:
  - Source original (new client file, archived byte-for-byte):
    `source-assets/client-originals/2026-12-08-update/Golden Morning Cattle Yard.png`
    — 1672×941 (16:9 landscape), 3,518,898 bytes,
    SHA-256 `1948d4a0ab2969f007f343997edd9e8b7d7de52d118f144f7e00e0e4822b273d`.
  - Ladder re-derived at the native aspect (no crop, no upscaling):
    640×360 / 864×486 (avif/webp/jpg). The previous portrait-ish
    640×700 / 864×945 rungs (derived from the earlier "man caring for a cow"
    photo) are replaced; srcset widths [640, 864] unchanged; img dims
    updated to 864×486 in the php / docs / build-static mirrors. Alt and
    figcaption updated for the new subject.
- **cow-dung-pile1 (sustainability hero + About S4)**:
  - Source original (new client file, archived byte-for-byte):
    `source-assets/client-originals/2026-12-08-update/Natural waste processing.png`
    — 1254×1254 square, 2,715,406 bytes,
    SHA-256 `56129614739ce62c7df4220654809ee3b88d349f350bbbe96d22cf7ad08ea5f2`.
  - Same square aspect as the existing ladder → straight swap of the rungs
    at 640/960/1254 (avif/webp/jpg) in dist-hostinger + docs; intermediates
    archived under `source-assets/client-derived/2026-12-08-v94-updates/`.
    Alts updated on both usage sites; About figcaption updated.
  - Derivation: `scripts/derive_v94_updates.py`.
- **About S5 highlight removal**: the `--forest` closing rule (V81) gained a
  `--plain` modifier applied only to the "Not merely by manufacturing…"
  paragraph (php + docs mirror + build-static.mjs): background none,
  border none, no padding; closing weight and paper colour retained. All
  other story closings keep their existing treatment.
- The client also pasted a screenshot (`pasted_image_1796725495864.png`)
  marking the highlighted line — used as the visual reference for edit 3,
  not deployed.

No fabricated imagery. All masters remain untouched client originals.

## V95 — About S2 figure re-pointed to Gir cow & calf portrait (2026-12-08)

- **Client instruction:** "use this image" for
  `https://gaurikrit-website.vercel.app/assets/images/ecosystem/story-farmer-cow-14-640.avif`
  → Golden-Hour Gir Cow and Calf.png (supplied 2026-12-08).
- **Source original (already archived):** the supplied PNG is byte-identical
  to the original recorded in the 2026-11-14 pack's ASSET_MANIFEST.csv —
  `Golden-Hour Gir Cow and Calf.png`, 1122×1402 (4:5 portrait), 2,676,997
  bytes, SHA-256
  `a06bb71103755e5df2371e677190f35fc01a687db89d126a6920cfec1c125a0e`.
  The pack's archived q95 conversion
  `source-assets/client-originals/2026-11-14-update/Golden-Hour Gir Cow and Calf.webp`
  (SHA-256 `55484239360943e4f6728f1d70e255d9ae11d6cad9d4397084d0a5ef667da678`)
  is the derivation source. No new client-original entry needed.
- **Derivation:** `scripts/derive_v95_gir_cow.py` — the V94 ladder was 16:9
  landscape (640×360 / 864×486, cattle-yard photo); this portrait re-derives
  at the native 4:5 aspect: 640×800 / 864×1080 (avif/webp/jpg), no crop, no
  upscaling. srcset widths [640, 864] unchanged; img dims updated to
  864×1080 in php / docs mirror / build-static.mjs; alt + figcaption updated
  ("Golden hour with a Gir cow and her calf…"). Replaces the V94 cattle-yard
  photo on About S2.
- Intermediates: `source-assets/client-derived/2026-12-08-v95-gir-cow/`.
- Note: the sibling square image (Golden-Hour Gir Cow and Calf-2) remains the
  S1 `story-gir-cow-calf` opening figure; this V95 change affects only the
  S2 `story-farmer-cow-14` slot.

No fabricated imagery. All masters remain untouched client originals.

## V96 — About S3 showcase poster re-pointed to Showcase-3 (2026-12-10)

- **Client instruction:** "replace this image"
  (`story-product-showcase-640.avif`, About S3) → GBP Futureline Products
  Showcase-3.
- **Source original (new client file, archived byte-for-byte):**
  `source-assets/client-originals/2026-12-08-update/GBP Futureline Products Showcase-3.png`
  — 1254×1254 square, 2,343,232 bytes, SHA-256
  `4ae26176560eeb035f7d74812149470edae1ababa1424cad7c560bc34f0e6c62`.
- **Derivation:** `scripts/derive_v96_showcase3.py` — the V93 ladder was
  2:3 portrait (640×960 / 960×1440 / 1024×1536, Showcase-2 poster); this
  square re-derives at the native 1:1 aspect at the same srcset widths:
  640×640 / 960×960 / 1024×1024 (avif/webp/jpg), no crop, no upscaling.
  img dims updated to 960×960 in php / docs mirror / build-static.mjs.
- **Copy updated:** the new poster fronts Prakritik Paint (eco-friendly
  cow-dung paint) alongside Dhoop Cups, cow-dung logs/diyas and
  biodegradable cups — alt and figcaption rewritten to match
  ("Gaurikrit natural products — from cow-dung paint to everyday
  biodegradable alternatives.").
- Replaces the V93 Showcase-2 poster in this slot (V93 poster remains in
  git history; its original stays archived in the 2026-10-29 pack).
- Intermediates: `source-assets/client-derived/2026-12-10-v96-showcase3/`.
- Note: the sandbox recycle had wiped the local clone; this change was
  made on a fresh clone at HEAD `21ce797` (all V93–V95 work intact on
  origin).

No fabricated imagery. All masters remain untouched client originals.

## V103 — About S3 + Home Stage 03 showcase re-derived from corrected client artwork (2026-12-12)

- **Client instruction (launch-prep):** replace
  `story-product-showcase-640.avif` (About S3) with the corrected
  `Biodegradable Product Showcase.png` supplied in the 2026-12-12 OneDrive
  pack (1254×1254 square, SHA-256 recorded below). This is the rendition the
  client has been pointing at since the earlier "this is not the updated
  image" feedback; it differs from the previously implemented
  `GBP Futureline Products Showcase-3` conversion (brighter sky, extended
  foliage, repositioned marigolds/logs/basket, cup moved right — same
  composition, same products).
- **Source original (archived byte-for-byte):**
  `source-assets/client-originals/2026-12-12-update/Biodegradable Product Showcase.png`
  — 1254×1254, 2,323,608 bytes,
  SHA-256 `58540b2f4c1412643939274674983d9fc901c8908eac3a8fa3d4080b25cce51f`.
- **Derivation:** `scripts/derive_v103_showcase.py` (working-scripts copy;
  repo keeps the ladder only) — native 1:1 aspect, no crop, no upscaling.
  Both usage stems re-derived at the same srcset widths:
  - `story-product-showcase` → 640×640 / 960×960 / 1024×1024 (avif/webp/jpg)
  - `flow-portfolio` (Home Stage 03, same artwork) → 640×640 / 960×960 /
    1254×1254 (avif/webp/jpg)
  Filenames and srcset widths unchanged; intermediate rungs archived under
  `source-assets/client-derived/2026-12-12-v103-showcase/`.
- **Alt text corrected:** the Home Stage 03 `alt` ended with a truncated
  fragment ("…shown as "); both usage sites now share one complete alt
  ("Gaurikrit Biodegradable Product Showcase — Prakritik Paint (eco-friendly
  cow-dung paint), Dhoop Cups, cow-dung logs and diyas, and biodegradable
  cups made from natural materials") — the artwork content is unchanged
  (paint bucket, dhoop-cup box, logs, diyas, biodegradable cup), so the
  description stays factual.
- **Story copy check:** the revised `GBP Story1.1.docx` (2026-12-12,
  archived) matches the copy already published on Our Story — the wording
  revisions (millions-of-trees framing, "essential ecological benefits",
  "Cow-Dung Logs" naming) were applied in earlier passes. No copy change
  needed.

No fabricated imagery. All masters remain untouched client originals.

## V123 — distemper single cutout replaced with client upload (2026-12-13)

The client supplied a new Prakritik Paint bucket render (WhatsApp/web
upload, `pasted_image_1797169496067.png`) and instructed that it replace
the distemper single-bucket cutout on main.

- **Source original (archived byte-for-byte):**
  `source-assets/client-originals/2026-12-13-update/Prakritik Paint Bucket client upload.png`
  — 1122×1402, RGBA, 1,248,774 bytes,
  SHA-256 `3b1f19e12402b3b7802e99e2caeae833ad44c406689e60441c5a5f18f3c00fc1`.
- **Usage stems replaced in place, filenames unchanged:**
  - `client/distemper-single-cut.png` — the client master copied verbatim
    (was the 1269×1240 GBP Paint Bucket-4 render)
  - `client/distemper-single-cut.webp` — re-encoded from the same master
    at quality 95, full resolution (213,830 bytes); over-white mean diff
    vs the PNG 0.797/255 (V122 tolerance ≤1.5/255)
- **Intrinsic-size references updated** (1269×1240 → 1122×1402):
  `app/products/page.tsx` (chapter `<img>` width/height),
  `app/products/distemper/page.tsx` (hero `<img>` width/height),
  `lib/data.ts` (distemper `officialImageW/H`),
  `public/llms-full.txt` (asset list). Layout is safe: both usage panels
  absolute-fill + `object-fit: contain` (app.css §14, V119), so the new
  4:5 portrait aspect renders uncropped.
- **Observation recorded:** the uploaded render is the EMULSION-labelled
  yellow bucket artwork — pixel-near-identical to the current
  `emulsion-single-cut.png` master (mean channel diff 2.15/255 over the
  same 1122×1402 canvas, identical alpha silhouette). The client named
  the distemper asset explicitly, so it was applied there as instructed.

No fabricated imagery. All masters remain untouched client originals.
