"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, servicesHeader } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/**
 * Minimal Roman-Numeral Disciplines Band:
 * Serene sunlit ivory canvas, delicate antique-bronze serif numerals, hairline rules,
 * and quiet ink-sweep WhatsApp inquiry link.
 */
export function ServicesSection() {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();

  return (
    <section
      id="services"
      className="relative bg-brand-paper border-b border-brand-ink/10 atelier-rails"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-brand-ink/15 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
              {t(servicesHeader.eyebrow)}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.0] tracking-[-0.025em] text-brand-ink">
              {t(servicesHeader.heading)}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] leading-[1.8] text-brand-muted lg:text-end">
            {t(servicesHeader.description)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:gap-x-10 lg:gap-x-12">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between py-10 md:py-12 md:border-b border-brand-ink/12"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-brand-ink/12 pb-5">
                  <span className="font-serif italic text-4xl font-light text-brand-bronze">
                    {ROMAN[idx] ?? service.number}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-brand-muted">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-2xl sm:text-[26px] font-normal leading-snug text-brand-ink">
                  {t(service.title)}
                </h3>

                <p className="mt-4 text-sm leading-[1.8] text-brand-muted">
                  {t(service.description)}
                </p>

                <ul className="mt-6 space-y-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-ink/70">
                  {service.highlights[locale].map((tag) => (
                    <li key={tag} className="flex items-center gap-2">
                      <span className="text-brand-bronze">—</span>
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() =>
                    openBuilder({ preselectServiceIds: [service.id] })
                  }
                  className="ink-link gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze transition-colors"
                >
                  <span>{t(siteConfig.whatsappBuilder.inquireService)}</span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
