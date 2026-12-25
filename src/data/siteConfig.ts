/**
 * ============================================================================
 * SITE CONFIGURATION — Single Source of Truth
 * ----------------------------------------------------------------------------
 * Update brand info, phone/WhatsApp, email, office address, navigation links,
 * hero copy, marquee items, philosophy pillars, and UI labels here.
 * Every text field supports both English (en) and Arabic (ar / RTL).
 * ============================================================================
 */

export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export const siteConfig = {
  brand: {
    name: { en: "FADY AMIN", ar: "فادي أمين" },
    shortName: { en: "FA", ar: "فا" },
    tagline: {
      en: "CONSTRUCTION & FINISHING",
      ar: "للمقاولات والتشطيبات",
    },
    fullTitle: {
      en: "FADY AMIN | Construction & Finishing in Egypt",
      ar: "فادي أمين | للمقاولات والتشطيبات المعمارية في مصر",
    },
    description: {
      en: "FADY AMIN is a construction and finishing office in Egypt, delivering distinctive architectural design, turnkey execution, and specialized subcontracting with modern precision.",
      ar: "مكتب فادي أمين متخصص في أعمال المقاولات والتشطيبات المعمارية في مصر، نقدم حلولاً متكاملة وتنفيذاً احترافياً للمشاريع السكنية وأعمال المقاولات من الباطن.",
    },
    copyright: {
      en: "© 2026 FADY AMIN. ALL RIGHTS RESERVED.",
      ar: "© 2026 فادي أمين. جميع الحقوق محفوظة.",
    },
  },

  /** Update contact details in one place — reflected across Header, CTA & Footer */
  contact: {
    phoneDisplay: "+20 122 287 6836",
    phoneHref: "tel:+201222876836",
    whatsappNumber: "201222876836",
    whatsappHref: "https://wa.me/201222876836",
    email: "fady.g.amin89@gmail.com",
    emailHref: "mailto:fady.g.amin89@gmail.com",
    address: {
      en: "Mokattam, Middle Plateau, 3rd District, Florenta Project, Building 11, Cairo, Egypt",
      ar: "المقطم، الهضبة الوسطى، الحي الثالث، مشروع فلورنتا، عمارة 11، القاهرة، مصر",
    },
    addressLines: {
      en: [
        "Mokattam, Middle Plateau, 3rd District,",
        "Florenta Project, Building 11,",
        "Cairo, Egypt",
      ],
      ar: [
        "المقطم، الهضبة الوسطى، الحي الثالث،",
        "مشروع فلورنتا، عمارة 11،",
        "القاهرة، مصر",
      ],
    },
    city: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  },

  /** Navigation links used in Header and Footer */
  navigation: [
    { href: "/#projects", label: { en: "Projects", ar: "مشاريعنا" } },
    {
      href: "/#subcontracting",
      label: { en: "Subcontracting", ar: "المقاولات من الباطن" },
    },
    { href: "/#services", label: { en: "Services", ar: "خدماتنا" } },
    { href: "/#about", label: { en: "About", ar: "من نحن" } },
    { href: "/#contact", label: { en: "Contact", ar: "تواصل معنا" } },
  ],

  /** Hero section configuration */
  hero: {
    image: "/images/hero/hero-optimized.webp",
    eyebrow: {
      en: "CONSTRUCTION & FINISHING — CAIRO, EGYPT",
      ar: "مقاولات وتشطيبات معمارية — القاهرة، مصر",
    },
    headlineLine1: {
      en: "Designing Spaces.",
      ar: "نصمم المساحات.",
    },
    headlineLine2: {
      en: "Creating Value.",
      ar: "ونحقق رؤيتك.",
    },
    subheadline: {
      en: "We create distinctive architectural spaces through thoughtful design, precision subcontracting, and professional execution.",
      ar: "نقدم حلولاً متكاملة في أعمال المقاولات والتشطيبات، من الفكرة وحتى التنفيذ، باهتمام بأدق التفاصيل وجودة في كل خطوة.",
    },
    primaryCta: {
      en: "Explore Projects",
      ar: "اكتشف مشاريعنا",
    },
    secondaryCta: {
      en: "Start a Project",
      ar: "ابدأ مشروعك",
    },
  },

  /** About section configuration */
  about: {
    image: "/images/about/about.webp",
    eyebrow: { en: "WHO WE ARE", ar: "من نحن" },
    heading: {
      en: "Building Quality That Lasts",
      ar: "فادي أمين للمقاولات والتشطيبات",
    },
    description: {
      en: "We are an architectural design and finishing office dedicated to creating distinctive spaces through thoughtful design, attention to detail, and professional execution.",
      ar: "مكتب متخصص في أعمال المقاولات والتشطيبات المعمارية، نعمل على تقديم حلول متكاملة لتحويل المساحات إلى أماكن مميزة، من خلال الاهتمام بالتفاصيل، وجودة الخامات، والاحترافية في التنفيذ.",
    },
    extendedNote: {
      en: "Partnering with leading general contractors and discerning private clients across Greater Cairo, Sheikh Zayed, New Cairo, Badr City, 6th of October, and New Fayoum.",
      ar: "ننفذ أعمالنا بالتعاون مع كبرى شركات المقاولات العمومية وأصحاب المشاريع السكنية في القاهرة الكبرى، الشيخ زايد، التجمع الخامس، مدينة بدر، 6 أكتوبر، والفيوم الجديدة.",
    },
    cta: { en: "Explore Our Work", ar: "تصفح أعمالنا" },
    stats: [
      { value: "15+", label: { en: "Featured Projects", ar: "مشروع مميز" } },
      { value: "7", label: { en: "Major Subcontracts", ar: "مشاريع مقاولات باطن" } },
      { value: "50,000+", label: { en: "m² Finishing Works", ar: "م² أعمال تشطيبات" } },
      { value: "4", label: { en: "Core Disciplines", ar: "تخصصات رئيسية" } },
    ],
  },

  /** Dual-row kinetic capabilities marquee */
  marquee: {
    row1: [
      { en: "Interior Finishing", ar: "التشطيبات الداخلية" },
      { en: "External & Site Works", ar: "أعمال الموقع العام" },
      { en: "Subcontracting", ar: "المقاولات من الباطن" },
    ],
    row2: [
      { en: "Landscaping", ar: "تنسيق المواقع واللاندسكيب" },
      { en: "Smart Homes", ar: "المنازل الذكية" },
      { en: "Custom Furniture", ar: "تصنيع الأثاث" },
    ],
  },

  /** The Fady Amin Philosophy — 5 SnyderCG-inspired core pillars */
  philosophy: {
    eyebrow: { en: "OUR STANDARD", ar: "معايير العمل" },
    heading: { en: "The Fady Amin Philosophy", ar: "فلسفة فادي أمين" },
    description: {
      en: "Every residential unit and large-scale subcontracting package is built on five non-negotiable standards that keep projects sharp, durable, and on schedule.",
      ar: "كل وحدة سكنية وكل بند مقاولات ننفذه يرتكز على خمسة معايير أساسية تضمن الدقة والجودة والالتزام بالجدول الزمني.",
    },
    pillars: [
      {
        number: "01",
        icon: "ruler" as const,
        title: { en: "Precision Finishing", ar: "دقة التشطيب" },
        description: {
          en: "Clean alignments, calibrated surfaces, and disciplined craftsmanship across masonry, plastering, tiling, painting, and suspended ceilings.",
          ar: "ضبط دقيق للمقاسات والأسطح وتنفيذ متقن في أعمال المباني والمحارة والسيراميك والدهانات والأسقف المعلقة.",
        },
      },
      {
        number: "02",
        icon: "clock" as const,
        title: { en: "On-Schedule Delivery", ar: "الالتزام بالمواعيد" },
        description: {
          en: "Clear stage planning, proactive site coordination, and reliable handover timelines respected for both homeowners and corporate contractors.",
          ar: "تخطيط واضح للمراحل وتنسيق ميداني فعال لضمان تسليم الأعمال في مواعيدها المحددة للعملاء والشركات.",
        },
      },
      {
        number: "03",
        icon: "layers" as const,
        title: { en: "Turnkey Execution", ar: "تنفيذ متكامل" },
        description: {
          en: "From architectural modifications and MEP coordination to exterior hardscaping, landscaping, smart homes, and custom furniture under one roof.",
          ar: "من التعديلات المعمارية والتأسيس وحتى أعمال الموقع العام واللاندسكيب والمنازل الذكية وتصنيع الأثاث.",
        },
      },
      {
        number: "04",
        icon: "handshake" as const,
        title: {
          en: "Trusted by General Contractors",
          ar: "شريك موثوق للمقاولين",
        },
        description: {
          en: "Proven track record delivering specialized subcontracting packages for El Badawy, Canddira, EEC Group, and Dream Contracting Company.",
          ar: "سجل حافل في تنفيذ بنود متخصصة لصالح شركات البديوي، كانديرا، EEC، ودريم للمقاولات.",
        },
      },
      {
        number: "05",
        icon: "shield" as const,
        title: { en: "Attention to Detail", ar: "الاهتمام بالتفاصيل" },
        description: {
          en: "Careful material selection, rigorous site supervision, and enduring quality checks from foundation waterproofing to the final coat of paint.",
          ar: "اختيار مدروس للخامات وإشراف هندسي مستمر ومراجعة جودة شاملة من أعمال العزل وحتى اللمسات النهائية.",
        },
      },
    ],
  },

  /** High-contrast CTA Banner */
  ctaBanner: {
    eyebrow: { en: "START A CONVERSATION", ar: "لنعمل معاً" },
    heading: {
      en: "Ready to Start Your Project?",
      ar: "هل أنت مستعد لبدء مشروعك؟",
    },
    description: {
      en: "Have a residential finishing project or subcontracting package in mind? Reach out directly via WhatsApp, phone, or email.",
      ar: "هل لديك مشروع تشطيب سكني أو أعمال مقاولات من الباطن؟ تواصل معنا مباشرة عبر واتساب أو الهاتف أو البريد الإلكتروني.",
    },
    whatsappBtn: { en: "Chat on WhatsApp", ar: "تواصل عبر واتساب" },
    callBtn: { en: "Call Now", ar: "اتصل الآن" },
    emailBtn: { en: "Email Us", ar: "راسلنا بالإيميل" },
  },

  /** Shared UI labels */
  ui: {
    utilityWhatsApp: { en: "WhatsApp Quick Chat", ar: "محادثة واتساب سريعة" },
    utilityLocation: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    navCta: { en: "Start a Project", ar: "ابدأ مشروعك" },
    featuredEyebrow: { en: "SELECTED WORKS", ar: "معرض الأعمال" },
    featuredHeading: { en: "Featured Projects", ar: "مشاريع مختارة" },
    featuredGhost: { en: "PROJECTS", ar: "مشاريعنا" },
    featuredSub: {
      en: "Explore our specialized subcontracting works for major contractors alongside our selected residential and custom interior portfolio.",
      ar: "استعرض أعمالنا مع الشركات والمقاولين العموميين إلى جانب مختارات من المشاريع السكنية والتصميم الداخلي.",
    },
    subcontractingEyebrow: {
      en: "SUBCONTRACTING WORKS",
      ar: "أعمال التنفيذ من الباطن",
    },
    subcontractingHeading: {
      en: "Our Work With Companies & Contractors",
      ar: "أعمالنا مع الشركات والمقاولين",
    },
    subcontractingSub: {
      en: "Specialized finishing works executed by FADY AMIN for companies and general contractors.",
      ar: "تنفيذ بنود متخصصة في أعمال المقاولات والتشطيبات لصالح الشركات والمقاولين العموميين، مع الالتزام بالجودة ودقة التنفيذ.",
    },
    filterAll: { en: "All Projects", ar: "كل المشاريع" },
    filterSubcontracting: { en: "Subcontracting", ar: "مقاولات من الباطن" },
    filterResidential: {
      en: "Residential & Interior",
      ar: "سكني وتصميم داخلي",
    },
    viewProject: { en: "View Project", ar: "عرض المشروع" },
    generalContractor: { en: "General Contractor", ar: "المقاول العام" },
    scopeOfWork: { en: "Company Scope of Work", ar: "نطاق أعمال الشركة" },
    photosCount: { en: "Photos", ar: "صورة" },
    location: { en: "Location", ar: "الموقع" },
    category: { en: "Category", ar: "التصنيف" },
    backToProjects: { en: "Back to All Projects", ar: "العودة لجميع المشاريع" },
    projectGallery: { en: "Project Gallery", ar: "معرض صور المشروع" },
    nextProject: { en: "Next Project", ar: "المشروع التالي" },
    previousProject: { en: "Previous Project", ar: "المشروع السابق" },
    footerReachOut: { en: "Reach Out", ar: "تواصل معنا" },
    footerOffice: { en: "Office Location", ar: "عنوان المكتب" },
    footerCallOrEmail: {
      en: "Call us at",
      ar: "اتصل بنا على",
    },
    footerOrEmail: {
      en: "or email us at",
      ar: "أو راسلنا عبر البريد الإلكتروني",
    },
  },

  /** Automated WhatsApp Quick-Inquiry Message Builder (EN + AR) */
  whatsappBuilder: {
    fabLabel: { en: "WhatsApp", ar: "واتساب" },
    eyebrow: { en: "INSTANT WHATSAPP INQUIRY", ar: "استفسار فوري عبر واتساب" },
    heading: {
      en: "Select your services & send in one click",
      ar: "اختر الخدمة وأرسل رسالتك بضغطة واحدة",
    },
    subtext: {
      en: "Choose one or more services below — your WhatsApp message is automatically drafted and ready to drop.",
      ar: "اختر خدمة أو أكثر وسنقوم بتجهيز رسالة واتساب جاهزة للإرسال مباشرة.",
    },
    stepServices: { en: "01. Select Service(s)", ar: "01. اختر الخدمة" },
    stepType: { en: "02. Project Type (Optional)", ar: "02. نوع المشروع (اختياري)" },
    stepDetails: { en: "03. Quick Details (Optional)", ar: "03. تفاصيل سريعة (اختياري)" },
    previewLabel: { en: "Ready-to-Send Message", ar: "الرسالة الجاهزة للإرسال" },
    namePlaceholder: { en: "Your name (optional)", ar: "الاسم (اختياري)" },
    locationPlaceholder: {
      en: "Location (e.g. Mokattam, Sheikh Zayed, New Cairo)",
      ar: "الموقع (مثال: المقطم، الشيخ زايد، التجمع الخامس)",
    },
    notesPlaceholder: {
      en: "Area in m², timeline, or extra notes...",
      ar: "المساحة، الموعد المطلوب، أو ملاحظات إضافية...",
    },
    sendButton: { en: "Send on WhatsApp", ar: "إرسال عبر واتساب" },
    copyButton: { en: "Copy Message", ar: "نسخ الرسالة" },
    copiedButton: { en: "Copied!", ar: "تم النسخ!" },
    inquireService: { en: "Request via WhatsApp", ar: "اطلب عبر واتساب" },
    askSimilarProject: {
      en: "Ask About a Similar Project",
      ar: "استفسر عن مشروع مشابه",
    },
    services: [
      {
        id: "interior-finishing",
        label: {
          en: "Complete Interior Finishing",
          ar: "التشطيبات الداخلية الكاملة",
        },
      },
      {
        id: "external-site-works",
        label: {
          en: "External & Site Works",
          ar: "أعمال الموقع العام",
        },
      },
      {
        id: "landscaping-rooftop",
        label: {
          en: "Landscaping & Rooftop Gardens",
          ar: "الزراعة وتنسيق المواقع والأسطح",
        },
      },
      {
        id: "subcontracting",
        label: {
          en: "Subcontracting (Companies / GCs)",
          ar: "مقاولات من الباطن (شركات ومقاولين)",
        },
      },
      {
        id: "specialized-solutions",
        label: {
          en: "Smart Homes & Solar Systems",
          ar: "المنازل الذكية والطاقة الشمسية",
        },
      },
      {
        id: "custom-furniture",
        label: {
          en: "Custom Furniture",
          ar: "تصنيع الأثاث المخصص",
        },
      },
    ],
    projectTypes: [
      { id: "residential", label: { en: "Apartment / Villa", ar: "شقة / فيلا" } },
      { id: "commercial", label: { en: "Commercial / Office", ar: "تجاري / إداري" } },
      { id: "subcontract", label: { en: "Subcontract / Tender", ar: "مقاولة باطن / مناقصة" } },
      { id: "renovation", label: { en: "Renovation", ar: "تجديد وتطوير" } },
    ],
  },
} as const;
