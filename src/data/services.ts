/**
 * ============================================================================
 * SERVICES — Single Source of Truth
 * ----------------------------------------------------------------------------
 * The 4 core disciplines of Fady Amin Construction & Finishing.
 * Migrated verbatim from the parent website (EN + AR).
 * ============================================================================
 */

import type { LocalizedText } from "./siteConfig";

export interface ServiceItem {
  id: string;
  number: string;
  icon: "home" | "hard-hat" | "trees" | "cpu";
  title: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; ar: string[] };
}

export const servicesHeader = {
  eyebrow: { en: "WHAT WE DO", ar: "ماذا نقدم" },
  heading: { en: "Our Services", ar: "خدماتنا" },
  description: {
    en: "Comprehensive architectural solutions from concept to execution.",
    ar: "حلول متكاملة في أعمال المقاولات والتشطيبات من التصميم وحتى التنفيذ.",
  },
};

export const services: ServiceItem[] = [
  {
    id: "interior-finishing",
    number: "01",
    icon: "home",
    title: {
      en: "Complete Interior Finishing",
      ar: "التشطيبات الداخلية الكاملة",
    },
    description: {
      en: "Complete finishing works including masonry, plastering, tiling, painting, suspended ceilings and interior decoration.",
      ar: "جميع أعمال التشطيب الداخلي، وتشمل المباني والمحارة والسيراميك والدهانات والأسقف المعلقة والديكورات الداخلية.",
    },
    highlights: {
      en: ["Masonry & Plastering", "Tiling & Flooring", "Painting & Ceilings"],
      ar: ["المباني والمحارة", "الأرضيات والسيراميك", "الدهانات والأسقف المعلقة"],
    },
  },
  {
    id: "external-site-works",
    number: "02",
    icon: "hard-hat",
    title: {
      en: "External & Site Works",
      ar: "أعمال الموقع العام",
    },
    description: {
      en: "Kerbstones, interlock paving and helicopter, broom-finished and stamped concrete works.",
      ar: "تنفيذ البلدورات والإنترلوك وأعمال الخرسانة الهليكوبتر والخرسانة الممشطة والمطبوعة.",
    },
    highlights: {
      en: ["Curbstones & Interlock", "Helicopter Concrete", "Stamped & Broom Concrete"],
      ar: ["البلدورات والإنترلوك", "الخرسانة الهليكوبتر", "الخرسانة المطبوعة والممشطة"],
    },
  },
  {
    id: "landscaping-rooftop",
    number: "03",
    icon: "trees",
    title: {
      en: "Landscaping & Rooftop Gardens",
      ar: "أعمال الزراعة وتنسيق المواقع",
    },
    description: {
      en: "Supply and installation of plants for outdoor areas and rooftop gardens.",
      ar: "توريد الزراعات للمواقع العامة وتنفيذ أعمال زراعة وتنسيق الأسطح.",
    },
    highlights: {
      en: ["Plant Supply", "Outdoor Softscape", "Rooftop Gardens"],
      ar: ["توريد الزراعات", "تنسيق المساحات الخارجية", "حدائق الأسطح"],
    },
  },
  {
    id: "specialized-solutions",
    number: "04",
    icon: "cpu",
    title: {
      en: "Specialized Solutions",
      ar: "حلول وأنظمة متخصصة",
    },
    description: {
      en: "Smart home systems, solar energy systems and custom furniture manufacturing.",
      ar: "توفير فرق عمل متخصصة في أنظمة المنازل الذكية والطاقة الشمسية وتصنيع الأثاث.",
    },
    highlights: {
      en: ["Smart Home Systems", "Solar Energy Systems", "Custom Furniture"],
      ar: ["أنظمة المنازل الذكية", "الطاقة الشمسية", "تصنيع الأثاث المخصص"],
    },
  },
];
