/**
 * ============================================================================
 * SERVICES — Powered by /content/services/*.json (Sveltia CMS)
 * ----------------------------------------------------------------------------
 * Non-technical editors update services visually at /admin.
 * ============================================================================
 */

import rawServices from "./generated/services.json";
import { siteConfig, type LocalizedText } from "./siteConfig";

export interface ServiceItem {
  id: string;
  number: string;
  icon: "home" | "hard-hat" | "trees" | "cpu";
  title: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; ar: string[] };
}

export const servicesHeader = siteConfig.servicesHeader ?? {
  eyebrow: { en: "WHAT WE DO", ar: "ماذا نقدم" },
  heading: { en: "Our Services", ar: "خدماتنا" },
  description: {
    en: "Comprehensive architectural solutions from concept to execution.",
    ar: "حلول متكاملة في أعمال المقاولات والتشطيبات من التصميم وحتى التنفيذ.",
  },
};

export const services: ServiceItem[] = rawServices as ServiceItem[];
