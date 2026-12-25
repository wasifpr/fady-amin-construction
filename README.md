# Fady Amin | Construction & Finishing

Modern, bilingual (**EN / AR with RTL**), architectural construction & finishing website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Configured for **static export (`output: "export"`)** so it deploys directly to **Cloudflare Pages/Workers**, **Vercel**, or any static host with zero external image hotlinking.

---

## Quick Maintenance Guide (3 Steps)

### 1. Add a New Project
1. Create a folder under `/public/images/projects/<your-slug>/` (or `/public/images/subcontracting/<your-slug>/`) and drop in your images (e.g. `main.webp`, `image-1.webp`, `image-2.webp`).
2. Open [`src/data/projects.ts`](src/data/projects.ts) and duplicate one existing entry — update `id`, `slug`, `type` (`"residential"` or `"subcontracting"`), `title` (`en` / `ar`), `location`, `tag`, `coverImage`, and `images`.
3. Rebuild with `npm run build` — the card, filter count, and dedicated `/projects/<your-slug>/` gallery page generate automatically.

### 2. Swap an Image
1. Replace the image file inside `/public/images/hero/`, `/public/images/about/`, `/public/images/projects/<slug>/`, or `/public/images/subcontracting/<slug>/` using the **same filename**.
2. Or use a new filename and update the matching path in `src/data/projects.ts` or `src/data/siteConfig.ts`.

### 3. Update Contact Details, Services, or Copy
- **Phone, WhatsApp, Email, Address, Navigation, Hero, Philosophy & CTA**: edit [`src/data/siteConfig.ts`](src/data/siteConfig.ts).
- **The 4 Core Services**: edit [`src/data/services.ts`](src/data/services.ts).

---

## Local Development & Build

```bash
npm install
npm run dev      # Local dev server at http://localhost:3000
npm run build    # Static export generated into /out
```

---

## Migrated Assets & Structure

- `public/images/hero/` — Hero visual (`hero-optimized.webp`)
- `public/images/about/` — About section architectural visual (`about.webp`)
- `public/images/subcontracting/` — All **7 subcontracting works** (`94` local images)
- `public/images/projects/` — All **8 residential & interior portfolio projects** (`48` local images)
- **Total migrated images**: **144 images** stored locally (zero external hotlinks)
