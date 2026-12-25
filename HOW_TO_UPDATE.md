# How to Update Your Website (No Coding Needed)

Your website has a built-in **Visual Admin Panel** powered by **Sveltia CMS** — free forever, with zero subscriptions. Every time you click **Publish**, the website updates itself automatically in about 1 minute.

---

## 1. Open the Admin Panel & Sign In

1. Open your browser and go to:
   - **Live Admin URL:** `https://wasifpr.github.io/fady-amin-construction/admin/`
   - *(Once connected to your custom domain, it will be `https://fadyamin.com/admin/`.)*
2. Click **Sign In with GitHub** (or paste your **GitHub Personal Access Token** — ask your developer once to generate a token with access to `wasifpr/fady-amin-construction` only).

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

## 3. How to Replace or Upload Photos

1. Open any project (or **Site Settings & Contact Info** for the Hero / About photo).
2. Drag and drop your new photo directly onto the image box (or click **Choose an image**).
3. Click **Publish**.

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

## How Automatic Publishing Works

- When you click **Publish** in `/admin`, Sveltia CMS saves your edit straight to GitHub (`content/` folder).
- **GitHub Actions** (today) — or **Cloudflare Pages** (if connected later) — detects the change, rebuilds the static site cleanly in ~1 minute, and pushes the live update with zero downtime.

### Tip: One-Click "Sign in with GitHub" on Cloudflare
If you later move hosting to **Cloudflare Pages / Workers**, deploy the free `sveltia-cms-auth` Cloudflare Worker and uncomment the `base_url:` line in `public/admin/config.yml` so editors can sign in with a normal GitHub login popup instead of pasting a token.
