# How to Update Your Website (No Coding Needed)

Your website has a built-in **Visual Admin Panel** powered by **Sveltia CMS** — free forever, with zero subscriptions. Every time you click **Publish**, the website updates itself automatically in about 1 minute.

> **Watch the Animated Step-by-Step Video Tutorial:**
> - On GitHub Pages: `https://wasifpr.github.io/fady-amin-construction/tutorial/`
> - On Cloudflare Workers: `https://<your-worker-url>/tutorial/`

---

## 1. Open the Admin Panel & Sign In

1. Open your browser and go to:
   - **GitHub Pages:** `https://wasifpr.github.io/fady-amin-construction/admin/`
   - **Cloudflare Workers:** `https://<your-worker-url>/admin/`
   - *(Once connected to your custom domain, it will be `https://fadyamin.com/admin/`.)*
2. Click **Sign In with GitHub** (or paste your **GitHub Personal Access Token** — ask your developer once to generate a token scoped only to `wasifpr/fady-amin-construction`).

---

## 2. How to Add a New Project (4 Clicks)

1. Click **Projects & Subcontracting** on the left menu.
2. Click **New Project**.
3. Fill in the simple form:
   - **Project Title** (English & Arabic)
   - **Category** (`Subcontracting` or `Residential & Interior`)
   - **Location** & **Short Work Label** (e.g., `Mokattam` / `Painting Works`)
   - **General Contractor** *(optional — only for subcontracting works)*
   - **Cover Image** — drag and drop your main photo
   - **Photo Gallery** — upload as many project photos as you want
   - **Scope of Work** *(optional)* — add bullet points in English & Arabic
4. Click **Publish** → Done! In ~60 seconds, the new card and its full photo gallery page appear live on the website automatically.

---

## 3. How to Add, Remove, Reorder, or Replace Project Gallery Photos

1. Open **https://fadyamin.com/admin/** and click **Projects & Subcontracting**.
2. Click any project (for example, *Artoc Auto Club* or *St. Anba Mousa Church*).
3. Scroll to **Photo Gallery (Add, Remove, Reorder or Replace)**:
   - **Remove unnecessary photos:** Click the **✕ / trash icon** beside any photo you don't want.
   - **Replace a photo:** Click **Replace / Choose an image** and drop the new file.
   - **Add new photos:** Click **Add Gallery Photo** and upload one or multiple images.
   - **Reorder photos:** Drag the photo rows up or down to put the best shots first.
4. Click **Publish** — the updated gallery goes live automatically on `fadyamin.com` in ~60 seconds.

*(You can also change the **Cover Image** or Hero image the same way from `/admin/`.)*

---

## 4. How to Edit Services

1. Click **Services** on the left menu.
2. Select any service (e.g., *Complete Interior Finishing*).
3. Edit the **Title**, **Description**, **Icon**, or **Tags** in English and Arabic.
4. Click **Publish**.

---

## 5. How to Change Your WhatsApp Number, Phone, Email, or Address

1. Click **Site Settings & Contact** → **Site Settings & Contact Info**.
2. Open **Contact Details**.
3. Update:
   - **Phone & WhatsApp Number** (e.g., `+20 122 287 6836`)
   - **WhatsApp Digits Only** (e.g., `201222876836`)
   - **Email Address**
   - **Office Address** (English & Arabic)
4. Click **Publish** — the header, footer, CTA banner, and automated WhatsApp message widget all update everywhere at once!

---

## 6. How Cloudflare Workers / GitHub Pages Auto-Deploy Works

This repository includes **`wrangler.jsonc`**, ready for **one-click Cloudflare Workers** deployment:

| Cloudflare Setting | Value |
| --- | --- |
| **Repository** | `wasifpr/fady-amin-construction` |
| **Project name** | `fady-amin-construction` |
| **Build command** | `npm run build` |
| **Deploy command** | `npx wrangler deploy` |
| **Preview command** | `npx wrangler preview` |

- Whenever you click **Publish** in `/admin`, Sveltia CMS commits your change to `content/` on GitHub.
- Both **Cloudflare Workers** (root URL `/`) and **GitHub Pages** (`/fady-amin-construction/`) automatically run `npm run build` (which triggers `scripts/sync-content.mjs`) and publish the updated site in ~1 minute.

### Tip: One-Click "Sign in with GitHub" Popup on Cloudflare
If you want editors to sign in with a normal GitHub login popup instead of a token, deploy the free `sveltia-cms-auth` Cloudflare Worker and uncomment the `base_url:` line in `public/admin/config.yml`.
