"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

const PARTNERS = [
  { en: "El Badawy Contracting", ar: "شركة البديوي للمقاولات" },
  { en: "Canddira Company", ar: "شركة كانديرا" },
  { en: "EEC Group", ar: "مجموعة EEC" },
  { en: "Dream Contracting", ar: "شركة دريم للمقاولات" },
];

/**
 * Curated Luxury Editorial Showcase (replaces raw portfolio cards on homepage):
 *  - Two small, serene, museum-framed architectural plates (colonnade + Fady Amin dusk facade).
 *  - Text-only list of General Contractor partners.
 *  - Discreet single entry point leading to the Private Project Archive (/archive/).
 */
export function EditorialShowcase() {
  const { t, locale, isRTL } = useLanguage();

  return (
    <section
      id="about"
      className="relative bg-brand-canvas border-b border-brand-ink/10 atelier-rails py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Compact Asymmetric Luxury Diptych */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
              {t(siteConfig.about.eyebrow)}
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.4vw,3.9rem)] font-light leading-[1.06] tracking-[-0.025em] text-brand-ink">
              {t(siteConfig.about.heading)}
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.85] text-brand-ink/85">
              {t(siteConfig.about.description)}
            </p>
            <p className="text-sm leading-[1.85] text-brand-muted">
              {t(siteConfig.about.extendedNote)}
            </p>

            {/* Clean Typographic Stat Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-brand-ink/15 pt-7">
              {siteConfig.about.stats.map((stat) => (
                <div key={stat.value}>
                  <p className="font-serif text-3xl font-light text-brand-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-brand-muted">
                    {t(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Two curated, refined, warm limestone editorial plates */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-6 items-end">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              className="col-span-12 sm:col-span-5"
            >
              <div className="overflow-hidden border border-brand-ink/12 bg-brand-paper p-2">
                <img
                  src={assetPath(siteConfig.about.image)}
                  alt="Warm sunlit alabaster interior with linen lounge and walnut table"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                STUDY 02 / LIGHT &amp; LINEN
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="col-span-12 sm:col-span-7 sm:pb-12"
            >
              <div className="overflow-hidden border border-brand-ink/12 bg-brand-paper p-2">
                <img
                  src={assetPath("/images/editorial/editorial-materials.jpg")}
                  alt="Natural honed Egyptian travertine and cream marble veining"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-1000 hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                {locale === "ar"
                  ? "فادي أمين — خامات طبيعية منتقاة"
                  : "STUDY 03 / TRAVERTINE & VEIN"}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Trusted Contractors (Text-Only) + Discreet Private Archive Doorway */}
        <div className="mt-24 pt-12 border-t border-brand-ink/15 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-bronze">
              {locale === "ar"
                ? "شركاء المقاولات العمومية"
                : "SELECTED CONTRACTING PARTNERS"}
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-serif text-xl sm:text-2xl font-light text-brand-ink/85">
              {PARTNERS.map((p, i) => (
                <span key={p.en} className="inline-flex items-center gap-8">
                  <span>{t(p)}</span>
                  {i < PARTNERS.length - 1 && (
                    <span className="text-brand-bronze/60 text-xs">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/archive/"
            className="group shrink-0 inline-flex items-center gap-3 rounded-full border border-brand-ink/25 bg-brand-paper px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-ink transition-all duration-300 hover:bg-brand-ink hover:text-brand-canvas hover:border-brand-ink"
          >
            <Lock className="h-3.5 w-3.5 text-brand-bronze group-hover:text-brand-bronzeLight" strokeWidth={1.6} />
            <span>
              {locale === "ar"
                ? "تصفح الأرشيف الكامل للمشاريع"
                : "Enter Private Project Archive"}
            </span>
            <ArrowUpRight
              className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
