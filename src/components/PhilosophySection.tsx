"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Warm Travertine (#E8E3D8) Philosophy Spread:
 * Sticky sculpted serif headline paired with 5 serene hairline-divided pillars.
 */
export function PhilosophySection() {
  const { t, locale } = useLanguage();

  return (
    <section className="relative bg-brand-stone border-b border-brand-ink/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Sticky Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
              {t(siteConfig.philosophy.eyebrow)}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.06] tracking-[-0.025em] text-brand-ink">
              {locale === "ar" ? (
                t(siteConfig.philosophy.heading)
              ) : (
                <>
                  Five pillars of{" "}
                  <span className="italic text-brand-bronzeDark">quiet</span>{" "}
                  precision.
                </>
              )}
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-brand-muted">
              {t(siteConfig.philosophy.description)}
            </p>
          </div>

          {/* Right Hairline Pillar Rows */}
          <div className="lg:col-span-7 divide-y divide-brand-ink/15 border-t border-b border-brand-ink/15">
            {siteConfig.philosophy.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid grid-cols-12 gap-4 py-8 sm:py-9 items-baseline"
              >
                <span className="col-span-2 font-mono text-[11px] text-brand-bronze">
                  {pillar.number}
                </span>
                <div className="col-span-10 space-y-2.5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-brand-ink transition-all duration-300 group-hover:italic group-hover:text-brand-bronzeDark">
                    {t(pillar.title)}
                  </h3>
                  <p className="max-w-xl text-sm leading-[1.8] text-brand-muted">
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
