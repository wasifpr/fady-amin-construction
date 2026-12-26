"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";
import { SplitButton } from "./SplitButton";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative bg-brand-canvas border-b border-brand-ink/10 atelier-rails"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
              {t(siteConfig.about.eyebrow)}
            </p>

            <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.025em] text-brand-ink">
              {t(siteConfig.about.heading)}
            </h2>

            <p className="mt-7 text-[15px] sm:text-base leading-[1.85] text-brand-ink/85">
              {t(siteConfig.about.description)}
            </p>

            <p className="mt-4 text-sm leading-[1.85] text-brand-muted">
              {t(siteConfig.about.extendedNote)}
            </p>

            {/* Whisper-clean typographic stat ledger */}
            <div className="mt-11 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-brand-ink/15 pt-8">
              {siteConfig.about.stats.map((stat) => (
                <div key={stat.value}>
                  <p className="font-serif text-4xl sm:text-5xl font-light tracking-[-0.03em] text-brand-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                    {t(stat.label)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <SplitButton
                label={t(siteConfig.about.cta)}
                href="#projects"
                variant="outlineDark"
              />
            </div>
          </motion.div>

          {/* Architectural Monograph Plate */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden bg-brand-stone border border-brand-ink/12">
              <img
                src={assetPath(siteConfig.about.image)}
                alt={t(siteConfig.brand.fullTitle)}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-[1100ms] hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
              <span>FIG. 02 — {t(siteConfig.brand.tagline)}</span>
              <span>{t(siteConfig.contact.city)}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
