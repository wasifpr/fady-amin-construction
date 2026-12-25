/**
 * ============================================================================
 * SITE CONFIGURATION — Powered by /content/settings/site.json (Sveltia CMS)
 * ----------------------------------------------------------------------------
 * Non-technical editors update this visually at /admin.
 * `scripts/sync-content.mjs` syncs /content/settings/site.json into
 * ./generated/site.json automatically before every dev/build run.
 * ============================================================================
 */

import rawSite from "./generated/site.json";

export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface PhilosophyPillar {
  number: string;
  icon: "ruler" | "clock" | "layers" | "handshake" | "shield";
  title: LocalizedText;
  description: LocalizedText;
}

export const siteConfig = rawSite as {
  brand: {
    name: LocalizedText;
    shortName: LocalizedText;
    tagline: LocalizedText;
    fullTitle: LocalizedText;
    description: LocalizedText;
    copyright: LocalizedText;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappHref: string;
    email: string;
    emailHref: string;
    address: LocalizedText;
    addressLines: { en: string[]; ar: string[] };
    city: LocalizedText;
  };
  navigation: { href: string; label: LocalizedText }[];
  hero: {
    image: string;
    eyebrow: LocalizedText;
    headlineLine1: LocalizedText;
    headlineLine2: LocalizedText;
    subheadline: LocalizedText;
    primaryCta: LocalizedText;
    secondaryCta: LocalizedText;
  };
  about: {
    image: string;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    extendedNote: LocalizedText;
    cta: LocalizedText;
    stats: { value: string; label: LocalizedText }[];
  };
  marquee: {
    row1: LocalizedText[];
    row2: LocalizedText[];
  };
  philosophy: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    pillars: PhilosophyPillar[];
  };
  ctaBanner: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    whatsappBtn: LocalizedText;
    callBtn: LocalizedText;
    emailBtn: LocalizedText;
  };
  ui: {
    utilityWhatsApp: LocalizedText;
    utilityLocation: LocalizedText;
    navCta: LocalizedText;
    featuredEyebrow: LocalizedText;
    featuredHeading: LocalizedText;
    featuredGhost: LocalizedText;
    featuredSub: LocalizedText;
    subcontractingEyebrow: LocalizedText;
    subcontractingHeading: LocalizedText;
    subcontractingSub: LocalizedText;
    filterAll: LocalizedText;
    filterSubcontracting: LocalizedText;
    filterResidential: LocalizedText;
    viewProject: LocalizedText;
    generalContractor: LocalizedText;
    scopeOfWork: LocalizedText;
    photosCount: LocalizedText;
    location: LocalizedText;
    category: LocalizedText;
    backToProjects: LocalizedText;
    projectGallery: LocalizedText;
    nextProject: LocalizedText;
    previousProject: LocalizedText;
    footerReachOut: LocalizedText;
    footerOffice: LocalizedText;
    footerCallOrEmail: LocalizedText;
    footerOrEmail: LocalizedText;
  };
  whatsappBuilder: {
    fabLabel: LocalizedText;
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subtext: LocalizedText;
    stepServices: LocalizedText;
    stepType: LocalizedText;
    stepDetails: LocalizedText;
    previewLabel: LocalizedText;
    namePlaceholder: LocalizedText;
    locationPlaceholder: LocalizedText;
    notesPlaceholder: LocalizedText;
    sendButton: LocalizedText;
    copyButton: LocalizedText;
    copiedButton: LocalizedText;
    inquireService: LocalizedText;
    askSimilarProject: LocalizedText;
    services: { id: string; label: LocalizedText }[];
    projectTypes: { id: string; label: LocalizedText }[];
  };
  servicesHeader?: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
  };
};
