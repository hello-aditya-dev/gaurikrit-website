# Gaurikrit Website

Production website for **Gaurikrit Bio Products (OPC) Private Limited** —
maker of Prakritik Paint (cow dung-based natural paint in Distemper and
Emulsion formats).

## Stack

- **Next.js 16** (App Router, TypeScript) — server-rendered pages + API routes
- **React 19**
- **Authored CSS** (`public/assets/css/app.css`, no build step, locked design tokens — unchanged from the previous PHP build)
- **Vanilla JavaScript modules** (unchanged from the previous build): `app`, `navigation`, `animations`, `hero-carousel`, `colour-study`, `forms`, `calculator`, `story`
- **SMTP** via nodemailer (env-configured) + **optional MySQL** enquiry storage
- Node.js 20+ (tested on Node 22/24)

This project is a 1:1 port of the previous PHP production build. The design,
markup, copy, SEO metadata and behaviour are identical — the port was verified
against a rendered copy of the PHP site (12 routes, DOM-level diff +
full-page pixel comparison at 1440/768/390 widths — all identical).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Configuration lives in environment variables (see `.env.example`); none are
required to run the site — forms return an honest error until SMTP is
configured.

## Deploy on Hostinger (Web App / Node.js hosting)

Hostinger supports Node.js web applications on all web hosting and cloud
plans, with automatic builds and deployments for Next.js.

1. **hPanel → Websites → Create site → Web App** and connect your domain.
2. Choose **Import your Git repository** and connect GitHub
   (authorize Hostinger, then select `hello-aditya-dev/gaurikrit-website`).
   Every push to `main` now redeploys automatically.
   (Alternatively, **Upload your files** with a ZIP of this repository.)
3. On the **Build and output settings** card confirm:
   - **Framework preset:** Next.js (auto-detected)
   - **Build Node version:** 22.x
   - **Root directory:** `/`
   - **Build command:** `npm run build` (preset default)
4. **Environment variables** — add them in the build settings card (and under
   *Environment variables* in the app sidebar so later changes don't need a
   rebuild for server-side values):

   | Variable | Example / default | Purpose |
   |---|---|---|
   | `SITE_URL` | `https://gaurikrit.com` | canonical/OG URLs |
   | `SMTP_HOST` | `smtp.gmail.com` or your Hostinger mail server | enquiry emails |
   | `SMTP_PORT` | `587` | |
   | `SMTP_USERNAME` | `seva@gaurikrit.com` | |
   | `SMTP_PASSWORD` | app password | **never commit this** |
   | `SMTP_ENCRYPTION` | `tls` (or `ssl` / `none`) | |
   | `MAIL_FROM` | `seva@gaurikrit.com` | |
   | `MAIL_FROM_NAME` | `Gaurikrit Bio Products` | |
   | `MAIL_TO` | `seva@gaurikrit.com` | where enquiries arrive |
   | `DB_HOST` `DB_NAME` `DB_USER` `DB_PASS` | *(optional)* | MySQL enquiry storage — leave unset to disable; forms still email |

5. Click **Deploy**. Hostinger installs dependencies, builds, and serves the
   app; a free SSL is issued for the domain.
6. **Test the contact form** on `https://<your-domain>/contact/` and confirm
   the email arrives at `MAIL_TO`.

### Optional MySQL storage

If you enable the DB variables, create the two tables (same schema as the
previous PHP build):

```sql
CREATE TABLE contact_enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80), email VARCHAR(254), phone VARCHAR(20),
  interest VARCHAR(60), message TEXT, ip VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE business_enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80), organisation VARCHAR(120), role VARCHAR(80),
  phone VARCHAR(20), email VARCHAR(254), city VARCHAR(80),
  project_type VARCHAR(80), approximate_requirement VARCHAR(100),
  message TEXT, ip VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Routes

```
/                                   Home
/about/                             Our Story
/colours/                           Prakritik Paint Colours
/contact/                           Contact (enquiry form; ?interest= prefill)
/downloads/                         Product Documents (brochure)
/for-business/                      Partners & Business Enquiries (business form)
/innovation/                        Research & Innovation
/paint-calculator/                  Painting Calculator
/products/                          Product Ecosystem
/products/prakritik-distemper/      Prakritik Distemper
/products/prakritik-emulsion/       Prakritik Emulsion
/sustainability/                    Sustainability & Circular Economy
/why-prakritik/                     Why Prakritik
404                                 Custom branded 404
/api/contact                        form endpoint (CSRF + honeypot + rate limit)
/api/business-enquiry               business form endpoint
```

## Architecture notes

- **Plain `<a>` navigation.** Internal links are ordinary anchors, so every
  navigation is a full page load — exactly how the previous PHP site behaved.
- **`proxy.ts`** (the Next.js middleware) maps each pathname to its
  `page-*` body class (`PAGE_CLASSES`) and issues the `gk_csrf`
  double-submit cookie used by the forms.
- **`components/BootScripts.tsx`** loads the eight vanilla JS modules after
  React hydration (in the original order, `async=false` = `defer`
  semantics). This keeps modules that build DOM (calculator UI, marquee
  duplication) from racing hydration.
- **`components/SealImage.tsx`** — the only React event handler in the port
  (the 404 logo-seal's `onerror` fallback, previously an inline attribute).
- **Static assets** are served from `public/` at the same paths as the PHP
  build (`/assets/...`), so the stylesheet and font URLs are unchanged.
- **`lib/data.ts`** is the port of the PHP "locked factual brand data"
  (`includes/data.php`) — single source of truth for company/product data.
- The old `?v=<filemtime>` cache-busting query was dropped; assets are
  long-cached via `Cache-Control: immutable` headers (see `next.config.ts`).

## Visual assets

The official logo, exact-label product packaging images and client brochure
are unchanged. Local font files cover Latin and Devanagari text without a
third-party font request. See `ASSET_PROVENANCE.md` for the
source-to-output mapping (original client files live in `source-assets/`).

## Documentation

- `ASSET_PROVENANCE.md` — source-to-output asset mapping
- `CLIENT_VERIFICATION_REQUIRED.md` — items pending client confirmation
- `SECURITY_ACTION_REQUIRED.md` — credential rotation notes
- `IMAGE_HANDOFF.md` — public asset paths
- `design.md` — design language notes
