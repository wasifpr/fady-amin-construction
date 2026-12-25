# Fady Amin | Construction & Finishing

Modern, bilingual (**EN / AR with RTL**), architectural construction & finishing website built with **Next.js (App Router, static export)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Sveltia CMS (`/admin`)**. Ready for **Cloudflare Workers** (`wrangler.jsonc` included) and **GitHub Pages**.

---

## Live Links & Guides
- **Live Website (GitHub Pages):** https://wasifpr.github.io/fady-amin-construction/
- **Visual Admin Panel (No-Code CMS):** https://wasifpr.github.io/fady-amin-construction/admin/
- **Animated Video Tutorial:** https://wasifpr.github.io/fady-amin-construction/tutorial/
- **Plain-English User Guide:** [HOW_TO_UPDATE.md](HOW_TO_UPDATE.md)

---

## Quick Maintenance Guide (No Coding Required)

1. Open `/admin/` in your browser and sign in with GitHub.
2. Add or edit **Projects & Subcontracting**, **Services**, **WhatsApp Service Buttons**, or **Contact Info** visually.
3. Click **Publish** — changes commit to `/content/` on GitHub and trigger an automatic rebuild on **Cloudflare Workers** and **GitHub Pages**.

---

## Local Development & Build

```bash
npm install
npm run dev      # Auto-syncs /content/ and starts http://localhost:3000
npm run build    # Auto-syncs /content/ and exports static site into /out
```

---

## Cloudflare Workers Deployment (Zero Config)

This repo includes [`wrangler.jsonc`](wrangler.jsonc) configured for `./out`:
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Preview command:** `npx wrangler preview`

---

## Repository Layout

- `content/projects/` — All **15 projects** as CMS-managed JSON files
- `content/services/` — All **4 core services** as CMS-managed JSON files
- `content/settings/` — Contact info, Hero, About, CTA, and WhatsApp service menu
- `public/admin/` — Sveltia CMS visual editor (`index.html` + `config.yml`)
- `public/tutorial/` — Self-playing animated tutorial video walkthrough
- `public/images/` — **144 migrated local images** (`hero/`, `about/`, `subcontracting/`, `projects/`)
- `scripts/sync-content.mjs` — Prebuild sync script feeding `src/data/generated/*.json`
