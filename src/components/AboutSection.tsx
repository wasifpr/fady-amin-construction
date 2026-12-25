"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { SplitButton } from "./SplitButton";
import { assetPath } from "@/lib/assetPath";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand-white border-b border-brand-line arch-grid-bg"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="inline-block rounded-[4px] bg-brand-canvas border border-brand-line px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black">
              {t(siteConfig.about.eyebrow)}
            </span>

            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-tightDisplay text-black">
              {t(siteConfig.about.heading)}
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-black/85">
              {t(siteConfig.about.description)}
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-muted">
              {t(siteConfig.about.extendedNote)}
            </p>

            {/* Clean Hairline Stats Grid */}
            <div className="mt-10 grid grid-cols-2 border-t border-black/15">
              {siteConfig.about.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="border-b border-e border-black/10 py-5 pe-4"
                >
                  <div className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-black">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    {t(stat.label)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <SplitButton
                label={t(siteConfig.about.cta)}
                href="#projects"
                variant="dark"
              />
            </div>
          </motion.div>

          {/* Architectural Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[4px] border border-brand-line bg-brand-canvas">
              <img
                src={assetPath(siteConfig.about.image)}
                alt={t(siteConfig.brand.fullTitle)}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="flex items-center justify-between border-t border-brand-line bg-brand-white px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                <span className="text-black font-medium">
                  {t(siteConfig.brand.name)}
                </span>
                <span>{t(siteConfig.contact.city)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
