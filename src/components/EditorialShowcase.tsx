"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

const PARTNERS = [
  { en: "El Badawy Contracting", ar: "شركة البديوي للمقاولات" },
  { en: "Canddira Company", ar: "شركة كانديرا" },
  { en: "EEC Group", ar: "مجموعة EEC" },
  { en: "Dream Contracting", ar: "شركة دريم للمقاولات" },
];

/**
 * About Us Section — TEXT ONLY (zero images) on pure black (#0A0A0A),
 * strictly Gold (#C9A962), White (#F5F3EE), and Grey (#9A9A95).
 */
export function EditorialShowcase() {
  const { t, locale, isRTL } = useLanguage();

  return (
    <section
      id="about"
      className="relative bg-[#111110] text-[#F5F3EE] border-b border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col gap-6"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C9A962]">
            {t(siteConfig.about.eyebrow)}
          </p>

          <h2 className="font-serif text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F5F3EE]">
            {t(siteConfig.about.heading)}
          </h2>

          <p className="max-w-3xl text-base sm:text-lg leading-[1.85] text-[#F5F3EE]/90">
            {t(siteConfig.about.description)}
          </p>

          <p className="max-w-3xl text-[15px] leading-[1.85] text-[#9A9A95]">
            {t(siteConfig.about.extendedNote)}
          </p>

          {/* Clean Gold Key Metrics */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-b border-white/12 py-9">
            {siteConfig.about.stats.map((stat) => (
              <div key={stat.value}>
                <p className="font-serif text-3xl sm:text-4xl font-light text-[#C9A962]">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9A95]">
                  {t(stat.label)}
                </p>
              </div>
            ))}
          </div>

          {/* Contracting Partners (Text-Only) */}
          <div className="pt-4 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A962]">
              {locale === "ar"
                ? "شركاء المقاولات العمومية"
                : "SELECTED CONTRACTING PARTNERS"}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif text-lg sm:text-xl font-light text-[#F5F3EE]/85">
              {PARTNERS.map((p, i) => (
                <span key={p.en} className="inline-flex items-center gap-6">
                  <span>{t(p)}</span>
                  {i < PARTNERS.length - 1 && (
                    <span className="text-[#C9A962]/60 text-xs">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <Link
              href="/archive/"
              className="group inline-flex items-center gap-3 rounded-full border border-[#C9A962]/60 bg-transparent px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F3EE] transition-all duration-300 hover:bg-[#C9A962] hover:text-[#0A0A0A]"
            >
              <Lock
                className="h-3.5 w-3.5 text-[#C9A962] group-hover:text-[#0A0A0A]"
                strokeWidth={1.6}
              />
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
        </motion.div>
      </div>
    </section>
  );
}
