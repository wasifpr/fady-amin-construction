/**
 * ============================================================================
 * PROJECTS & SUBCONTRACTING — Single Source of Truth
 * ----------------------------------------------------------------------------
 * Contains 100% of migrated content from the parent website:
 *   - 7 Subcontracting Works (Artoc Auto Club -> St. Anba Mousa Church)
 *   - 8 Selected Portfolio Projects (project-1 -> project-8)
 *
 * HOW TO ADD A NEW PROJECT:
 *   1. Drop your images into /public/images/projects/<your-slug>/
 *      (or /public/images/subcontracting/<your-slug>/).
 *   2. Copy one entry below, update slug, title, location, coverImage, images.
 *   3. Run `npm run build` — the project page generates automatically!
 * ============================================================================
 */

import type { LocalizedText } from "./siteConfig";

export type ProjectCategoryType = "subcontracting" | "residential";

export interface ScopeGroup {
  heading?: LocalizedText;
  items: { en: string[]; ar: string[] };
}

export interface ProjectItem {
  /** Unique numeric ID matching parent website project-X.html */
  id: number;
  /** URL slug: /projects/<slug>/ */
  slug: string;
  /** Filter category: "subcontracting" | "residential" */
  type: ProjectCategoryType;
  /** Highlight on homepage featured section */
  featured?: boolean;
  /** Short title displayed on cards and detail page */
  title: LocalizedText;
  /** Full architectural heading from original project detail page */
  detailHeading: LocalizedText;
  /** Short category tag displayed alongside location */
  tag: LocalizedText;
  /** Location shown on card & project detail metadata */
  location: LocalizedText;
  /** General Contractor (Subcontracting projects only) */
  generalContractor?: LocalizedText;
  /** Structured scope of work bullet groups */
  scope?: ScopeGroup[];
  /** Optional note displayed beneath scope */
  scopeNote?: LocalizedText;
  /** Card cover thumbnail path (local under /public/images/) */
  coverImage: string;
  /** All gallery image paths (local under /public/images/) */
  images: string[];
}

/**
 * Helper to generate ordered local image lists cleanly without repetition.
 */
function buildImageList(
  folder: "projects" | "subcontracting",
  slug: string,
  mainFile: string,
  imageNumbers: number[],
  extMap: Record<number, string> = {}
): string[] {
  const base = `/images/${folder}/${slug}`;
  return [
    `${base}/${mainFile}`,
    ...imageNumbers.map((n) => `${base}/image-${n}.${extMap[n] ?? "webp"}`),
  ];
}

export const projects: ProjectItem[] = [
  /* ========================================================================
   * SUBCONTRACTING WORKS (7 Projects — originally project-9 to project-15)
   * ======================================================================== */
  {
    id: 9,
    slug: "artoc-auto-club-mokattam",
    type: "subcontracting",
    featured: true,
    title: {
      en: "Artoc Auto Club – Mokattam",
      ar: "نادي أرتوك أوتو – المقطم",
    },
    detailHeading: {
      en: "ARTOC AUTO CLUB – MOKATTAM",
      ar: "نادي أرتوك أوتو – المقطم",
    },
    tag: {
      en: "Subcontracting",
      ar: "مقاولات من الباطن",
    },
    location: {
      en: "Mokattam",
      ar: "المقطم",
    },
    generalContractor: {
      en: "El Badawy Contracting Company",
      ar: "شركة البديوي للمقاولات",
    },
    scope: [
      {
        heading: {
          en: "Architectural & Finishing Works",
          ar: "أعمال المباني والتشطيبات",
        },
        items: {
          en: [
            "Construction of two sports stands using limestone.",
            "Stand finishing using Hashemite stone, marble and basalt skirting.",
            "Masonry, internal and external plastering, facade painting and roof tiling for the services building.",
            "Masonry, internal and external plastering, facade painting and roof tiling for 6 restaurant buildings.",
            "Stone pitching for approximately 250 linear meters of boundary wall.",
          ],
          ar: [
            "تنفيذ وتشطيب مدرجين للملاعب بالحجر الجيري والحجر الهاشمي والرخام وسفل البازلت.",
            "مباني ومحارة ودهانات واجهات وبلاط أسطح مبنى الخدمات.",
            "مباني ومحارة ودهانات وبلاط أسطح 6 مباني مطاعم.",
            "تدبيش سور حول الملاعب بطول 250 مترًا طوليًا تقريبًا.",
          ],
        },
      },
      {
        heading: {
          en: "External Works",
          ar: "أعمال الموقع العام",
        },
        items: {
          en: [
            "Installation of 2,000 linear meters of curbstones.",
            "Execution of 4,600 m² of helicopter-finished concrete flooring.",
            "Execution of 1,650 m² of stamped concrete flooring.",
            "Installation of 700 m² of interlock paving.",
          ],
          ar: [
            "تركيب 2,000 متر طولي بلدورات.",
            "تنفيذ 4,600 م² أرضيات خرسانة هليكوبتر.",
            "تنفيذ 1,650 م² خرسانة مطبوعة.",
            "تركيب 700 م² إنترلوك.",
          ],
        },
      },
    ],
    coverImage: "/images/subcontracting/artoc-auto-club-mokattam/main.webp",
    // Note: image-7 does not exist on the parent website (25 images total).
    images: buildImageList(
      "subcontracting",
      "artoc-auto-club-mokattam",
      "main.webp",
      [
        1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
        22, 23, 24, 25,
      ]
    ),
  },

  {
    id: 10,
    slug: "military-entity-admin-wall",
    type: "subcontracting",
    featured: true,
    title: {
      en: "Military Entity Administrative Area Wall",
      ar: "سور المنطقة الإدارية – الكيان العسكري",
    },
    detailHeading: {
      en: "MILITARY ENTITY ADMINISTRATIVE AREA WALL",
      ar: "سور المنطقة الإدارية – الكيان العسكري",
    },
    tag: {
      en: "Subcontracting",
      ar: "مقاولات من الباطن",
    },
    location: {
      en: "Administrative Area",
      ar: "المنطقة الإدارية",
    },
    generalContractor: {
      en: "El Badawy Contracting Company",
      ar: "شركة البديوي للمقاولات",
    },
    scope: [
      {
        heading: {
          en: "Boundary Wall Construction & Finishing",
          ar: "أعمال إنشاء وتشطيب السور",
        },
        items: {
          en: [
            "Construction of a boundary wall measuring 550 linear meters in length and 4 meters in height.",
            "Waterproofing of concrete foundations and backfill upstands.",
            "Plastering and painting of the wall.",
            "Construction of the sidewalk beneath the wall using curbstones and interlock paving.",
          ],
          ar: [
            "تنفيذ مباني السور بطول 550 مترًا وارتفاع 4 أمتار.",
            "عزل القواعد الخرسانية وأعمال الردم.",
            "تنفيذ أعمال المحارة والدهانات.",
            "تنفيذ الرصيف باستخدام البلدورات والإنترلوك أسفل السور.",
          ],
        },
      },
    ],
    coverImage: "/images/subcontracting/military-entity-admin-wall/main.webp",
    images: buildImageList(
      "subcontracting",
      "military-entity-admin-wall",
      "main.webp",
      [1, 2, 3, 4, 5, 6, 7, 8]
    ),
  },

  {
    id: 11,
    slug: "marabet-el-khoyool-entrance",
    type: "subcontracting",
    featured: false,
    title: {
      en: "Marabet El Khoyool City Entrance Development",
      ar: "تطوير مدخل مدينة مرابط الخيول – نفق الجندلي",
    },
    detailHeading: {
      en: "MARABET EL KHOYOOL CITY ENTRANCE DEVELOPMENT – GENDALI TUNNEL",
      ar: "تطوير مدخل مدينة مرابط الخيول – نفق الجندلي",
    },
    tag: {
      en: "Site Works",
      ar: "أعمال الموقع العام",
    },
    location: {
      en: "Gendali Tunnel",
      ar: "نفق الجندلي",
    },
    generalContractor: {
      en: "El Badawy Contracting Company",
      ar: "شركة البديوي للمقاولات",
    },
    scope: [
      {
        heading: {
          en: "External Works & Road Development",
          ar: "أعمال الموقع العام وتطوير الطرق",
        },
        items: {
          en: [
            "Installation of 500 linear meters of curbstones.",
            "Installation of 1,000 m² of interlock paving.",
            "Execution of 300 m² of helicopter-finished concrete flooring with polyurethane coating.",
            "Renovation, rehabilitation and painting of approximately 7,500 linear meters of curbstones.",
          ],
          ar: [
            "تركيب 500 متر طولي من البلدورات.",
            "تنفيذ 1,000 م² إنترلوك.",
            "تنفيذ 300 م² أرضيات هليكوبتر وتشطيبها بدهانات البولي يوريثان.",
            "تجديد ورفع كفاءة ودهان حوالي 7,500 متر طولي من البلدورات.",
          ],
        },
      },
    ],
    coverImage: "/images/subcontracting/marabet-el-khoyool-entrance/main.webp",
    images: buildImageList(
      "subcontracting",
      "marabet-el-khoyool-entrance",
      "main.webp",
      [1, 2]
    ),
  },

  {
    id: 12,
    slug: "marabet-el-khoyool-landscaping",
    type: "subcontracting",
    featured: true,
    title: {
      en: "Marabet El Khoyool – Landscaping Works",
      ar: "مرابط الخيول – أعمال الموقع العام",
    },
    detailHeading: {
      en: "MARABET EL KHOYOOL – LANDSCAPING WORKS",
      ar: "مرابط الخيول – أعمال الموقع العام",
    },
    tag: {
      en: "Landscaping Works",
      ar: "أعمال الموقع العام",
    },
    location: {
      en: "Marabet El Khoyool",
      ar: "مرابط الخيول",
    },
    generalContractor: {
      en: "El Badawy Contracting Company",
      ar: "شركة البديوي للمقاولات",
    },
    scope: [
      {
        heading: {
          en: "External Works",
          ar: "أعمال الموقع العام",
        },
        items: {
          en: [
            "Execution of approximately 2,000 m² of stamped concrete flooring within the villa area (completed to date).",
            "Execution of approximately 1,500 m² of brushed concrete flooring along the track surrounding the villas (completed to date).",
          ],
          ar: [
            "تنفيذ حوالي 2,000 م² خرسانة مطبوعة بمنطقة الفيلات.",
            "تنفيذ حوالي 1,500 م² خرسانة ممشطة بمنطقة التراك المحيطة بالفيلات.",
          ],
        },
      },
    ],
    scopeNote: {
      en: "Quantities listed represent works completed to date.",
      ar: "الكميات المذكورة هي الكميات المنفذة حتى تاريخه.",
    },
    coverImage:
      "/images/subcontracting/marabet-el-khoyool-landscaping/main.webp",
    images: buildImageList(
      "subcontracting",
      "marabet-el-khoyool-landscaping",
      "main.webp",
      [1, 2, 3, 4, 5, 6]
    ),
  },

  {
    id: 13,
    slug: "zed-east-fifth-settlement",
    type: "subcontracting",
    featured: true,
    title: {
      en: "ZED East – Fifth Settlement",
      ar: "زيد إيست – التجمع الخامس",
    },
    detailHeading: {
      en: "ZED EAST – RESIDENTIAL BUILDINGS",
      ar: "زيد إيست – التجمع الخامس",
    },
    tag: {
      en: "Painting Works",
      ar: "أعمال دهانات",
    },
    location: {
      en: "Fifth Settlement",
      ar: "التجمع الخامس",
    },
    generalContractor: {
      en: "Canddira Company",
      ar: "شركة كانديرا",
    },
    scope: [
      {
        heading: {
          en: "Internal Painting Preparation Works",
          ar: "أعمال تجهيز الدهانات الداخلية",
        },
        items: {
          en: [
            "Sealer application.",
            "Putty application.",
            "Primer coating.",
            "Execution for two residential buildings (B3 & A1) within Cluster C2.",
            "Total area: 50,000 m².",
          ],
          ar: [
            "تنفيذ أعمال السيلر.",
            "تنفيذ أعمال المعجون.",
            "تنفيذ طبقة البرايمر.",
            "تنفيذ الأعمال بمبنيين سكنيين B3 و A1 داخل Cluster C2.",
            "إجمالي المساحة: 50,000 م².",
          ],
        },
      },
    ],
    coverImage: "/images/subcontracting/zed-east-fifth-settlement/main.webp",
    images: buildImageList(
      "subcontracting",
      "zed-east-fifth-settlement",
      "main.webp",
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    ),
  },

  {
    id: 14,
    slug: "schneider-electric-factory-badr",
    type: "subcontracting",
    featured: false,
    title: {
      en: "Schneider Electric Factory – Badr City",
      ar: "مصنع شنايدر إلكتريك – مدينة بدر",
    },
    detailHeading: {
      en: "SCHNEIDER ELECTRIC FACTORY – BADR CITY",
      ar: "مصنع شنايدر إلكتريك – مدينة بدر",
    },
    tag: {
      en: "Painting Works",
      ar: "أعمال دهانات",
    },
    location: {
      en: "Badr City",
      ar: "مدينة بدر",
    },
    generalContractor: {
      en: "EEC Group",
      ar: "شركة EEC المشروعات الهندسية للإنشاءات المدنية والمعدنية",
    },
    scope: [
      {
        heading: {
          en: "Painting Works",
          ar: "أعمال الدهانات",
        },
        items: {
          en: [
            "External painting works for warehouse boundary wall, 200 linear meters in length and 4.5 meters in height.",
            "Internal painting works for 3 electrical rooms.",
          ],
          ar: [
            "تنفيذ الدهانات الخارجية لسور مخزن بطول 200 متر وارتفاع 4.5 متر.",
            "تنفيذ الدهانات الداخلية لعدد 3 غرف كهرباء.",
          ],
        },
      },
    ],
    coverImage:
      "/images/subcontracting/schneider-electric-factory-badr/main.webp",
    images: buildImageList(
      "subcontracting",
      "schneider-electric-factory-badr",
      "main.webp",
      [1, 2, 3, 4, 5, 6]
    ),
  },

  {
    id: 15,
    slug: "st-anba-mousa-church-fayoum",
    type: "subcontracting",
    featured: true,
    title: {
      en: "St. Anba Mousa Church – New Fayoum",
      ar: "كنيسة الأنبا موسى الأسود – الفيوم الجديدة",
    },
    detailHeading: {
      en: "ST. ANBA MOUSA CHURCH – NEW FAYOUM",
      ar: "كنيسة الأنبا موسى الأسود – الفيوم الجديدة",
    },
    tag: {
      en: "Subcontracting",
      ar: "مقاولات من الباطن",
    },
    location: {
      en: "New Fayoum",
      ar: "الفيوم الجديدة",
    },
    generalContractor: {
      en: "Dream Contracting Company",
      ar: "شركة دريم للمقاولات",
    },
    scope: [
      {
        heading: {
          en: "Interior Architectural Finishing Works",
          ar: "أعمال التشطيبات المعمارية الداخلية",
        },
        items: {
          en: [
            "Supervision of various interior architectural finishing works.",
          ],
          ar: [
            "الإشراف على تنفيذ أعمال التشطيبات المعمارية الداخلية المتنوعة.",
          ],
        },
      },
    ],
    coverImage: "/images/subcontracting/st-anba-mousa-church-fayoum/main.webp",
    images: buildImageList(
      "subcontracting",
      "st-anba-mousa-church-fayoum",
      "main.webp",
      Array.from({ length: 29 }, (_, i) => i + 1)
    ),
  },

  /* ========================================================================
   * SELECTED PORTFOLIO PROJECTS (8 Projects — originally project-1 to 8)
   * ======================================================================== */
  {
    id: 1,
    slug: "sheikh-zayed-residence",
    type: "residential",
    featured: true,
    title: {
      en: "Sheikh Zayed Residence",
      ar: "وحدة سكنية بالشيخ زايد",
    },
    detailHeading: {
      en: "SHEIKH ZAYED CITY – DISTRICT 8",
      ar: "مدينة الشيخ زايد – الحي الثامن",
    },
    tag: {
      en: "Residential Renovation & Finishing",
      ar: "تجديد وتشطيب",
    },
    location: {
      en: "Sheikh Zayed City, District 8",
      ar: "مدينة الشيخ زايد – الحي الثامن",
    },
    coverImage: "/images/projects/sheikh-zayed-residence/main-optimized.webp",
    images: buildImageList(
      "projects",
      "sheikh-zayed-residence",
      "main-optimized.webp",
      [1, 2, 3, 4, 5, 6],
      { 1: "jpg", 2: "jpg", 3: "jpg", 4: "jpg" }
    ),
  },

  {
    id: 2,
    slug: "l-shaped-sofa-madinaty",
    type: "residential",
    featured: false,
    title: {
      en: "L-Shaped Sofa",
      ar: "تصنيع كنبة حرف L",
    },
    detailHeading: {
      en: "MADINATY – B3",
      ar: "مدينتي – B3",
    },
    tag: {
      en: "Custom Furniture",
      ar: "تصنيع أثاث",
    },
    location: {
      en: "Madinaty, B3",
      ar: "مدينتي – B3",
    },
    coverImage: "/images/projects/l-shaped-sofa-madinaty/main.webp",
    images: buildImageList("projects", "l-shaped-sofa-madinaty", "main.webp", [
      1, 2, 3,
    ]),
  },

  {
    id: 3,
    slug: "hadayek-al-ahram-residence",
    type: "residential",
    featured: true,
    title: {
      en: "Gardens of Pyramids Residence",
      ar: "وحدة سكنية بحدائق الأهرام",
    },
    detailHeading: {
      en: "HADAYEK AL AHRAM – GATE 1",
      ar: "حدائق الأهرام – البوابة الأولى",
    },
    tag: {
      en: "Full Apartment Finishing",
      ar: "تشطيب الوحدة بالكامل",
    },
    location: {
      en: "Hadayek Al Ahram, Gate 1",
      ar: "حدائق الأهرام – البوابة الأولى",
    },
    coverImage: "/images/projects/hadayek-al-ahram-residence/main.webp",
    images: buildImageList(
      "projects",
      "hadayek-al-ahram-residence",
      "main.webp",
      [1, 2, 3, 4, 5, 6, 7, 8]
    ),
  },

  {
    id: 4,
    slug: "villa-basement-6th-october",
    type: "residential",
    featured: false,
    title: {
      en: "Villa Basement",
      ar: "بدروم فيلا سكنية",
    },
    detailHeading: {
      en: "ANDALUS DISTRICT – 6TH OF OCTOBER CITY",
      ar: "حي الأندلس – مدينة 6 أكتوبر",
    },
    tag: {
      en: "Basement Floor Finishing",
      ar: "تشطيب أرضيات البدروم",
    },
    location: {
      en: "Andalus District, 6th of October City",
      ar: "حي الأندلس – 6 أكتوبر",
    },
    coverImage: "/images/projects/villa-basement-6th-october/main.webp",
    images: buildImageList(
      "projects",
      "villa-basement-6th-october",
      "main.webp",
      [1, 2, 3, 4]
    ),
  },

  {
    id: 5,
    slug: "el-lebini-residential-renovation",
    type: "residential",
    featured: false,
    title: {
      en: "Residential Renovation",
      ar: "تجديد وحدة سكنية",
    },
    detailHeading: {
      en: "EL LEBINI – FAYSEL – GIZA",
      ar: "اللبيني – فيصل – الجيزة",
    },
    tag: {
      en: "Architectural Modifications & Finishing",
      ar: "تعديلات معمارية وتشطيبات",
    },
    location: {
      en: "El Lebini, Faysel, Giza",
      ar: "اللبيني – فيصل – الجيزة",
    },
    coverImage: "/images/projects/el-lebini-residential-renovation/main.webp",
    images: buildImageList(
      "projects",
      "el-lebini-residential-renovation",
      "main.webp",
      [1, 2, 3]
    ),
  },

  {
    id: 6,
    slug: "apartment-renovation-project-6",
    type: "residential",
    featured: false,
    title: {
      en: "Residential Renovation",
      ar: "تجديد وحدة سكنية",
    },
    detailHeading: {
      en: "HADAYEK EL QOBBA – CAIRO",
      ar: "حدائق القبة – القاهرة",
    },
    tag: {
      en: "Apartment Renovation & Finishing",
      ar: "تجديد وتشطيب الوحدة بالكامل",
    },
    location: {
      en: "Hadayek El Qobba, Cairo",
      ar: "حدائق القبة – القاهرة",
    },
    coverImage: "/images/projects/apartment-renovation-project-6/main.webp",
    images: buildImageList(
      "projects",
      "apartment-renovation-project-6",
      "main.webp",
      [1, 2, 3, 4, 5]
    ),
  },

  {
    id: 7,
    slug: "complete-interior-design",
    type: "residential",
    featured: true,
    title: {
      en: "Complete Interior Design",
      ar: "تصميم داخلي متكامل",
    },
    detailHeading: {
      en: "16TH DISTRICT – SHEIKH ZAYED CITY",
      ar: "الحي السادس عشر – مدينة الشيخ زايد",
    },
    tag: {
      en: "Interior Decoration, Flooring & Furniture",
      ar: "ديكورات وأرضيات وأعمال الأثاث",
    },
    location: {
      en: "16th District, Sheikh Zayed City",
      ar: "الحي 16 – الشيخ زايد",
    },
    coverImage: "/images/projects/complete-interior-design/main.webp",
    images: buildImageList(
      "projects",
      "complete-interior-design",
      "main.webp",
      [1, 2, 3, 4, 5, 6, 7, 8, 9]
    ),
  },

  {
    id: 8,
    slug: "bathroom-renovation",
    type: "residential",
    featured: false,
    title: {
      en: "Bathroom Renovation",
      ar: "تجديد ورفع كفاءة 2 حمام",
    },
    detailHeading: {
      en: "EL MARYOUTIA – FAYSEL – GIZA",
      ar: "المريوطية – فيصل – الجيزة",
    },
    tag: {
      en: "Complete Bathroom Upgrading & Finishing",
      ar: "تطوير ورفع كفاءة وتشطيب كامل",
    },
    location: {
      en: "El Maryoutia, Faysel, Giza",
      ar: "المريوطية – فيصل – الجيزة",
    },
    coverImage: "/images/projects/bathroom-renovation/main.webp",
    images: buildImageList("projects", "bathroom-renovation", "main.webp", [
      1, 2,
    ]),
  },
];

export const subcontractingProjects = projects.filter(
  (p) => p.type === "subcontracting"
);

export const residentialProjects = projects.filter(
  (p) => p.type === "residential"
);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
