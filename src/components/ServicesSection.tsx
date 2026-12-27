"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, servicesHeader } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/**
 * VERTICAL Stacked Services Section (directly above About Us):
 * Every text element and service sits cleanly one below the other on pure black
 * (#0A0A0A), strictly in Gold (#C9A962), White (#F5F3EE), and Grey (#9A9A95).
 */
export function ServicesSection() {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();

  return (
    <section
      id="services"
      className="relative bg-[#0A0A0A] border-b border-white/10 atelier-rails"
    >
      <div className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        {/* Stacked Header */}
        <div className="flex flex-col gap-4 pb-12 border-b border-white/15">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
            {t(servicesHeader.eyebrow)}
          </p>
          <h2 className="font-serif text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F5F3EE]">
            {t(servicesHeader.heading)}
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.8] text-[#9A9A95]">
            {t(servicesHeader.description)}
          </p>
        </div>

        {/* Vertically Stacked Service Items (one below the other) */}
        <div className="flex flex-col divide-y divide-white/12 border-b border-white/12">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="py-10 flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="font-serif italic text-3xl font-light text-[#C9A962]">
                  {ROMAN[idx] ?? service.number}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#9A9A95]">
                  / {service.number}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#F5F3EE]">
                {t(service.title)}
              </h3>

              <p className="max-w-2xl text-[15px] leading-[1.8] text-[#9A9A95]">
                {t(service.description)}
              </p>

              <ul className="flex flex-col gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F3EE]/80">
                {service.highlights[locale].map((tag) => (
                  <li key={tag} className="flex items-center gap-2.5">
                    <span className="text-[#C9A962]">—</span>
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openBuilder({ preselectServiceIds: [service.id] })
                  }
                  className="ink-link gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A962] hover:text-[#F5F3EE] transition-colors"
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
