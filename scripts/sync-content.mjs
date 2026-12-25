/**
 * sync-content.mjs
 * ----------------------------------------------------------------------------
 * Reads Git-based JSON content managed by Sveltia CMS (/admin):
 *   - content/projects/*.json
 *   - content/services/*.json
 *   - content/settings/site.json
 *
 * Writes clean, normalized JSON bundles into src/data/generated/ so Next.js
 * static export can import them safely with zero runtime fetching.
 *
 * Runs automatically before `npm run dev` and `npm run build`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(ROOT, "content");
const OUT = path.join(ROOT, "src", "data", "generated");

fs.mkdirSync(OUT, { recursive: true });

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function listJsonFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => path.join(dir, f));
}

function normalizeLocalized(val, fallback = "") {
  if (typeof val === "string") return { en: val, ar: val };
  return {
    en: (val?.en ?? fallback).toString(),
    ar: (val?.ar ?? val?.en ?? fallback).toString(),
  };
}

function normalizeStringArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) =>
      typeof item === "string" ? item : item?.image ?? item?.text ?? item?.item ?? ""
    )
    .map((s) => String(s).trim())
    .filter(Boolean);
}

// 1. Projects
const projectFiles = listJsonFiles(path.join(CONTENT, "projects"));
const projects = projectFiles
  .map((filePath, idx) => {
    const raw = readJson(filePath);
    const fileSlug = path.basename(filePath, ".json");
    const slug = (raw.slug || fileSlug)
      .toString()
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const title = normalizeLocalized(raw.title, slug);
    const detailHeading = normalizeLocalized(raw.detailHeading, title.en);
    const coverImage = (raw.coverImage || "").toString().trim();
    const gallery = normalizeStringArray(raw.images);
    const images =
      gallery.length > 0 ? gallery : coverImage ? [coverImage] : [];
    const resolvedCover = coverImage || images[0] || "/images/hero/hero-optimized.webp";

    const gcEn = raw.generalContractor?.en?.trim() || "";
    const gcAr = raw.generalContractor?.ar?.trim() || "";
    const generalContractor =
      gcEn || gcAr ? { en: gcEn || gcAr, ar: gcAr || gcEn } : undefined;

    const noteEn = raw.scopeNote?.en?.trim() || "";
    const noteAr = raw.scopeNote?.ar?.trim() || "";
    const scopeNote =
      noteEn || noteAr ? { en: noteEn || noteAr, ar: noteAr || noteEn } : undefined;

    const scope = Array.isArray(raw.scope)
      ? raw.scope
          .map((group) => {
            const enItems = normalizeStringArray(group?.items?.en);
            const arItems = normalizeStringArray(group?.items?.ar);
            if (enItems.length === 0 && arItems.length === 0) return null;
            const hEn = group?.heading?.en?.trim() || "";
            const hAr = group?.heading?.ar?.trim() || "";
            return {
              ...(hEn || hAr ? { heading: { en: hEn || hAr, ar: hAr || hEn } } : {}),
              items: {
                en: enItems.length > 0 ? enItems : arItems,
                ar: arItems.length > 0 ? arItems : enItems,
              },
            };
          })
          .filter(Boolean)
      : undefined;

    return {
      order: typeof raw.order === "number" ? raw.order : 100 + idx,
      id: typeof raw.id === "number" ? raw.id : idx + 1,
      slug,
      type: raw.type === "subcontracting" ? "subcontracting" : "residential",
      featured: Boolean(raw.featured),
      title,
      detailHeading,
      tag: normalizeLocalized(raw.tag, "Project"),
      location: normalizeLocalized(raw.location, "Cairo, Egypt"),
      ...(generalContractor ? { generalContractor } : {}),
      ...(scope && scope.length > 0 ? { scope } : {}),
      ...(scopeNote ? { scopeNote } : {}),
      coverImage: resolvedCover,
      images: images.length > 0 ? images : [resolvedCover],
    };
  })
  .sort((a, b) => a.order - b.order || a.id - b.id);

// 2. Services
const serviceFiles = listJsonFiles(path.join(CONTENT, "services"));
const services = serviceFiles
  .map((filePath, idx) => {
    const raw = readJson(filePath);
    const id = (raw.id || path.basename(filePath, ".json")).toString().trim();
    const validIcons = new Set(["home", "hard-hat", "trees", "cpu"]);
    const icon = validIcons.has(raw.icon) ? raw.icon : "home";
    return {
      id,
      number: (raw.number || String(idx + 1).padStart(2, "0")).toString().trim(),
      icon,
      title: normalizeLocalized(raw.title, id),
      description: normalizeLocalized(raw.description, ""),
      highlights: {
        en: normalizeStringArray(raw.highlights?.en),
        ar: normalizeStringArray(raw.highlights?.ar),
      },
    };
  })
  .sort((a, b) => a.number.localeCompare(b.number));

// 3. Site Settings (merge base labels.json + CMS-edited general.json + whatsapp.json)
const settingsDir = path.join(CONTENT, "settings");
const labels = readJson(path.join(settingsDir, "labels.json"));
const general = fs.existsSync(path.join(settingsDir, "general.json"))
  ? readJson(path.join(settingsDir, "general.json"))
  : {};
const waSettings = fs.existsSync(path.join(settingsDir, "whatsapp.json"))
  ? readJson(path.join(settingsDir, "whatsapp.json"))
  : {};

const phoneDisplay = (
  general.contact?.phoneDisplay ||
  labels.contact?.phoneDisplay ||
  "+20 122 287 6836"
)
  .toString()
  .trim();
const digitsOnly = phoneDisplay.replace(/\D+/g, "");
const waDigits =
  (general.contact?.whatsappNumber || labels.contact?.whatsappNumber || digitsOnly)
    .toString()
    .replace(/\D+/g, "") || digitsOnly;
const email = (
  general.contact?.email ||
  labels.contact?.email ||
  "fady.g.amin89@gmail.com"
)
  .toString()
  .trim();

const addressEn =
  general.contact?.address?.en || labels.contact?.address?.en || "";
const addressAr =
  general.contact?.address?.ar || labels.contact?.address?.ar || "";
const splitLines = (str, fallback) => {
  if (!str) return fallback;
  return str
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
};

const site = {
  ...labels,
  brand: {
    ...labels.brand,
    ...(general.brand || {}),
  },
  contact: {
    ...labels.contact,
    ...(general.contact || {}),
    phoneDisplay,
    phoneHref: `tel:+${digitsOnly}`,
    whatsappNumber: waDigits,
    whatsappHref: `https://wa.me/${waDigits}`,
    email,
    emailHref: `mailto:${email}`,
    address: { en: addressEn, ar: addressAr },
    city: general.contact?.city || labels.contact?.city,
    addressLines: {
      en: addressEn.includes("\n")
        ? splitLines(addressEn, [])
        : labels.contact?.addressLines?.en?.length && addressEn === labels.contact?.address?.en
        ? labels.contact.addressLines.en
        : [addressEn],
      ar: addressAr.includes("\n")
        ? splitLines(addressAr, [])
        : labels.contact?.addressLines?.ar?.length && addressAr === labels.contact?.address?.ar
        ? labels.contact.addressLines.ar
        : [addressAr],
    },
  },
  hero: {
    ...labels.hero,
    ...(general.hero || {}),
  },
  about: {
    ...labels.about,
    ...(general.about || {}),
  },
  ctaBanner: {
    ...labels.ctaBanner,
    ...(general.ctaBanner || {}),
  },
  whatsappBuilder: {
    ...labels.whatsappBuilder,
    services:
      Array.isArray(waSettings.services) && waSettings.services.length > 0
        ? waSettings.services
        : labels.whatsappBuilder.services,
    projectTypes:
      Array.isArray(waSettings.projectTypes) && waSettings.projectTypes.length > 0
        ? waSettings.projectTypes
        : labels.whatsappBuilder.projectTypes,
  },
};

fs.writeFileSync(
  path.join(OUT, "projects.json"),
  JSON.stringify(projects, null, 2) + "\n",
  "utf8"
);
fs.writeFileSync(
  path.join(OUT, "services.json"),
  JSON.stringify(services, null, 2) + "\n",
  "utf8"
);
fs.writeFileSync(
  path.join(OUT, "site.json"),
  JSON.stringify(site, null, 2) + "\n",
  "utf8"
);

console.log(
  `[sync-content] Synced ${projects.length} projects, ${services.length} services, and site settings -> src/data/generated/`
);
