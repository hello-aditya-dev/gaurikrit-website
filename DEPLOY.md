# Gaurikrit — Hostinger deployment guide (v108.1, 2026-12-12)

## 1. What I found when diagnosing "animations are not working"

`https://gaurikrit.com/` did not respond to **any** probe from this
session — plain `curl`, a full Chrome instance, and an independent
external uptime monitor (isitdownrightnow.com) which reports the domain
**DOWN for everyone, "no response", for more than a week**. DNS resolves
correctly to Hostinger (145.79.29.214 / 145.79.24.11), so the server
itself is hanging or refusing connections — this is a **hosting-side
outage**, not a code bug.

Why it can still look like "the site works but nothing animates": the
site's motion (hero choreography, scroll reveals, carousel) is vanilla
JS in `/assets/js/*.js` that boots **after Next.js hydration**. If the
server delivers HTML but the JS/CSS requests time out or 404, every page
renders styled and readable — with zero animation. That graceful
no-JS fallback is by design (`html.anim` gating + reduced-motion
support), so a partially-failing deploy looks exactly like your report.

If you can still open the site in your browser: try a hard refresh
(Ctrl+Shift+R), then open DevTools → Network and check whether
`/assets/js/animations.js` and `/_next/static/...` finish with **200**.
Any red/timeout entries there = same root cause.

## 2. The deploy bundle (verified ready)

**File:** `gaurikrit-hostinger-deploy-v108.1.zip` (71 MB, 523 files)

Built from `main` @ `358d435` (v108.1) and **verified in a real browser
against a static server simulating Hostinger**:

- 13 pages + on-brand 404 ("This wall hasn't been painted yet") — all styled
- Boot JS runs on 13/13 pages (`html.anim.reveal-ready` set)
- Hero choreography completes on every page (all children opacity 1)
- Scroll reveals fire via IntersectionObserver as sections enter view
- Zero broken images; zero asset 404s; canonical/og URLs all point at
  `https://gaurikrit.com/` (no localhost leakage in 14/14 HTML files)
- H1 ladder uniform (56px desktop / 32px mid / 27.3px mobile)

## 3. Upload steps (hPanel → File Manager, or FTP)

1. In hPanel open **Files → File Manager** → enter `public_html`
   (or the domain's document root).
2. Delete the **contents** currently there (keep nothing — the old
   partial deploy is the broken one). Download a backup copy first if
   you want one.
3. Upload the zip, then **Extract** it in place. The archive has
   `index.html` at its top level — after extraction, `public_html`
   must directly contain `index.html`, `about/`, `assets/`, `_next/`,
   `404.html` and `.htaccess` (the dotfile is easy to miss — confirm
   "show hidden files" is on).
4. Done. No Node.js, no database — it is a pure static site.

## 4. What the included `.htaccess` does (and why it changed)

- Security headers ported from the previous build (nosniff, SAMEORIGIN,
  referrer policy, XSS, permissions).
- `/about → /about/` 301 redirects (Next's trailing-slash URLs).
- `ErrorDocument 404 /404.html`.
- **Cache rule fixed:** the old rule pinned `/assets/*` for one year
  *immutable* while the HTML references `app.css` without a version
  query — so every redeploy would leave returning visitors on a
  year-old stylesheet. Now: HTML no-cache, site assets 1 day,
  content-hashed `/_next` chunks long. This removes the stale-CSS
  landmine that can make post-update deploys look broken.

## 5. Post-deploy checklist (2 minutes)

1. Open `https://gaurikrit.com/` in a private window — the hero should
   fade/rise in, then the carousel should advance.
2. DevTools → Network: `animations.js`, `app.css`, one `_next` chunk —
   all **200**.
3. Scroll any long page — sections should ease in as they enter.
4. Open `https://gaurikrit.com/does-not-exist/` — styled 404 page.
5. Mobile spot-check (or DevTools device mode at 390px).

## 6. If the server still won't respond

That is the Hostinger plan/server failing — contact Hostinger support
with: "HTTP requests to the domain time out (no TLS handshake), DNS
resolves correctly to 145.79.29.214 / 145.79.24.11". No code change
fixes that; the bundle above makes the redeploy a five-minute job once
the server answers again.

## 7. Rebuilding this artifact later

From the repo root: `npm run build && npm start`, then
`python3 scripts/build_static_export.py` (committed with this release)
— it crawls the running server, rewrites localhost → production domain,
writes `.htaccess`, and prints its own sanity checks. QA helper:
`scripts/qa_static_export.py`.
