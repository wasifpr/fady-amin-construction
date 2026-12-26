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
 * Dramatic Smoked-Obsidian & Champagne-Bronze Interior Atelier Showcase:
 * Breaks up the light canvas with rich, high-contrast warmth and features our
 * two flagship bespoke luxury interior visualizations:
 *  - Double-height travertine & walnut living salon
 *  - Sculptural curved travertine staircase & Calacatta Gold kitchen island
 */
export function EditorialShowcase() {
  const { t, locale, isRTL } = useLanguage();

  return (
    <section
      id="about"
      className="relative bg-[#161411] text-[#F5F1E8] border-b border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-white/12 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C9AE74]">
              {t(siteConfig.about.eyebrow)} —{" "}
              {locale === "ar" ? "استوديو التصميم الداخلي" : "INTERIOR ATELIER"}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#F8F5EE]">
              {locale === "ar" ? (
                t(siteConfig.about.heading)
              ) : (
                <>
                  Signature <span className="italic text-[#C9AE74]">luxury</span>{" "}
                  interiors.
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-[15px] leading-[1.85] text-[#F5F1E8]/75">
              {t(siteConfig.about.description)}
            </p>
            <p className="text-xs leading-[1.8] text-[#F5F1E8]/55">
              {t(siteConfig.about.extendedNote)}
            </p>
          </div>
        </div>

        {/* High-Impact Twin Luxury Interior Showcase */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden border border-white/15 bg-black shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <img
                src={assetPath("/images/editorial/luxury-living-salon.jpg")}
                alt="Double-height luxury travertine and smoked walnut living salon with bronze chandelier"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/12 pt-3.5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#C9AE74]">
                  {locale === "ar" ? "الصالة الرئيسية" : "SALON / DOUBLE-HEIGHT"}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-light text-[#F8F5EE]">
                  {locale === "ar"
                    ? "ترافرتين وجوز مدخّن مع إضاءة برونزية"
                    : "Travertine, Smoked Walnut & Champagne Bronze"}
                </p>
              </div>
              <span className="font-mono text-[10px] text-white/40">01</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.14 }}
            className="lg:col-span-6 lg:mt-16"
          >
            <div className="overflow-hidden border border-white/15 bg-black shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <img
                src={assetPath("/images/editorial/luxury-staircase-kitchen.jpg")}
                alt="Sculptural curved travertine staircase with golden LED handrail beside Calacatta Gold marble kitchen"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/12 pt-3.5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#C9AE74]">
                  {locale === "ar" ? "السلالم والمطابخ" : "STAIRCASE & KITCHEN"}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-light text-[#F8F5EE]">
                  {locale === "ar"
                    ? "سلم ترافرتين منحوت ورخام كالاكاتا ذهبي"
                    : "Sculpted Travertine & Calacatta Gold Marble"}
                </p>
              </div>
              <span className="font-mono text-[10px] text-white/40">02</span>
            </div>
          </motion.div>
        </div>

        {/* Stat Ledger */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-b border-white/12 py-10">
          {siteConfig.about.stats.map((stat) => (
            <div key={stat.value}>
              <p className="font-serif text-4xl sm:text-5xl font-light text-[#C9AE74]">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>

        {/* Trusted Contractors + Discreet Private Archive Doorway */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9AE74]">
              {locale === "ar"
                ? "شركاء المقاولات العمومية"
                : "SELECTED CONTRACTING PARTNERS"}
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 font-serif text-xl sm:text-2xl font-light text-[#F5F1E8]/85">
              {PARTNERS.map((p, i) => (
                <span key={p.en} className="inline-flex items-center gap-7">
                  <span>{t(p)}</span>
                  {i < PARTNERS.length - 1 && (
                    <span className="text-[#C9AE74]/60 text-xs">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/archive/"
            className="group shrink-0 inline-flex items-center gap-3 rounded-full border border-[#C9AE74]/60 bg-transparent px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F1E8] transition-all duration-300 hover:bg-[#C9AE74] hover:text-[#161411]"
          >
            <Lock className="h-3.5 w-3.5 text-[#C9AE74] group-hover:text-[#161411]" strokeWidth={1.6} />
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
