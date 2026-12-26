"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppMessage, getWhatsAppUrl } from "./WhatsAppWidget";

/**
 * Serene Sunlit Ivory Contact & Automated WhatsApp Studio:
 * Replaces loud yellow banners with museum-grade calm, sculpted serif display,
 * minimal hairline service selectors, live drafted preview, and direct ink CTA.
 */
export function ContactBanner() {
  const { t, locale, isRTL } = useLanguage();
  const wb = siteConfig.whatsappBuilder;
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "interior-finishing",
  ]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quickMessage = useMemo(
    () => buildWhatsAppMessage({ locale, serviceIds: selectedServices }),
    [locale, selectedServices]
  );

  const quickWhatsAppUrl = useMemo(
    () => getWhatsAppUrl(quickMessage),
    [quickMessage]
  );

  return (
    <section
      id="contact"
      className="relative bg-brand-paper border-b border-brand-ink/10 atelier-rails"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start"
        >
          {/* Left: Monumental Sculpted Closing Headline */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
              {t(siteConfig.ctaBanner.eyebrow)}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.03em] text-brand-ink">
              {locale === "ar" ? (
                t(siteConfig.ctaBanner.heading)
              ) : (
                <>
                  Let&apos;s build something{" "}
                  <span className="italic text-brand-bronze">timeless.</span>
                </>
              )}
            </h2>
            <p className="mt-6 max-w-md text-sm sm:text-[15px] leading-[1.85] text-brand-muted">
              {t(wb.subtext)}
            </p>

            <div className="mt-10 space-y-3 border-t border-brand-ink/15 pt-7 font-mono text-xs text-brand-ink">
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="ink-link hover:text-brand-bronze"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="ink-link hover:text-brand-bronze break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="pt-1 font-sans text-xs text-brand-muted leading-relaxed">
                {t(siteConfig.contact.address)}
              </p>
            </div>
          </div>

          {/* Right: Minimal Automated WhatsApp Composer */}
          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-s border-brand-ink/15 pt-10 lg:pt-0 lg:ps-12">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted">
              {t(wb.stepServices)}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {wb.services.map((service) => {
                const active = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs transition-all duration-200 ${
                      active
                        ? "border-brand-ink bg-brand-ink text-brand-canvas"
                        : "border-brand-ink/20 bg-transparent text-brand-ink hover:border-brand-ink"
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-brand-bronzeLight" />}
                    <span>{t(service.label)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 border-t border-b border-brand-ink/12 py-5">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-bronze">
                {t(wb.previewLabel)}
              </p>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-[1.75] text-brand-ink/80">
                {quickMessage}
              </pre>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-all duration-300 hover:bg-brand-bronze"
              >
                <span>{t(wb.sendButton)}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isRTL ? "-scale-x-100" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </a>

              <a
                href={siteConfig.contact.phoneHref}
                className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze"
              >
                {t(siteConfig.ctaBanner.callBtn)}
              </a>

              <a
                href={siteConfig.contact.emailHref}
                className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze"
              >
                {t(siteConfig.ctaBanner.emailBtn)}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
