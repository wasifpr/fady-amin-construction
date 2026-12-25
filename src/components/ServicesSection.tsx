"use client";

import { motion } from "framer-motion";
import { Home, HardHat, Trees, Cpu, MessageCircle, ArrowUpRight } from "lucide-react";
import { services, servicesHeader, type ServiceItem } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";

const ICON_MAP: Record<ServiceItem["icon"], React.ElementType> = {
  home: Home,
  "hard-hat": HardHat,
  trees: Trees,
  cpu: Cpu,
};

/**
 * Refined Light Architectural Services Section
 * Includes one-click "Request via WhatsApp" opening the automated message builder
 * pre-selected with that exact service.
 */
export function ServicesSection() {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-brand-canvas border-b border-brand-line arch-grid-bg"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-t border-black pt-6"
        >
          <div>
            <span className="inline-block rounded-[4px] bg-brand-white border border-brand-line px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black">
              {t(servicesHeader.eyebrow)}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tightDisplay text-black">
              {t(servicesHeader.heading)}
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-brand-muted">
            {t(servicesHeader.description)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-[4px] border border-brand-line bg-brand-white p-7 transition-colors duration-300 hover:bg-brand-black hover:text-brand-white hover:border-brand-black"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-brand-canvas text-black transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-black">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-xs text-brand-muted group-hover:text-brand-gold transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-medium leading-snug tracking-tight text-black group-hover:text-white transition-colors">
                    {t(service.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-brand-muted group-hover:text-white/75 transition-colors">
                    {t(service.description)}
                  </p>
                </div>

                <div className="mt-7 space-y-4 border-t border-black/10 group-hover:border-white/15 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {service.highlights[locale].map((bullet) => (
                      <span
                        key={bullet}
                        className="rounded-[3px] border border-black/15 group-hover:border-white/25 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-black/80 group-hover:text-brand-gold transition-colors"
                      >
                        {bullet}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openBuilder({ preselectServiceIds: [service.id] })}
                    className="inline-flex w-full items-center justify-between rounded-[3px] border border-black/20 group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-black px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-black transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t(siteConfig.whatsappBuilder.inquireService)}</span>
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
