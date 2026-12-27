"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export function PhilosophySection() {
  const { t, locale } = useLanguage();

  return (
    <section className="relative bg-[#0A0A0A] border-b border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
              {t(siteConfig.philosophy.eyebrow)}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F5F3EE]">
              {locale === "ar" ? (
                t(siteConfig.philosophy.heading)
              ) : (
                <>
                  Five pillars of{" "}
                  <span className="italic text-[#C9A962]">quiet</span> precision.
                </>
              )}
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.82] text-[#9A9A95]">
              {t(siteConfig.philosophy.description)}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/12 border-t border-b border-white/12">
            {siteConfig.philosophy.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group grid grid-cols-12 gap-4 py-8 items-baseline"
              >
                <span className="col-span-2 font-mono text-[11px] text-[#C9A962]">
                  {pillar.number}
                </span>
                <div className="col-span-10 space-y-2.5">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-light text-[#F5F3EE] transition-colors group-hover:text-[#C9A962]">
                    {t(pillar.title)}
                  </h3>
                  <p className="max-w-xl text-[15px] leading-[1.8] text-[#9A9A95]">
                    {t(pillar.description)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
