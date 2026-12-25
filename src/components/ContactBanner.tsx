"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, Check, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppMessage, getWhatsAppUrl } from "./WhatsAppWidget";

/**
 * Refined Muted Brass-Gold (#B9B36D) CTA Banner with inline
 * automated WhatsApp service-selector pills & instant drafted link.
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
      className="relative overflow-hidden bg-brand-gold text-black border-t border-black/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-block rounded-[4px] bg-black px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
            {t(siteConfig.ctaBanner.eyebrow)}
          </span>

          <h2
            className={`mx-auto mt-6 max-w-4xl font-display text-4xl sm:text-6xl lg:text-[68px] font-medium leading-[1.04] tracking-tightDisplay text-black ${
              locale === "ar" ? "font-arabic" : ""
            }`}
          >
            {t(siteConfig.ctaBanner.heading)}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-black/80">
            {t(wb.subtext)}
          </p>

          {/* Inline Automated Service Selector Chips */}
          <div className="mx-auto mt-8 max-w-3xl rounded-[6px] border border-black/20 bg-white/75 p-4 sm:p-5 backdrop-blur-sm text-start">
            <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-black/70">
              {t(wb.stepServices)}
            </p>
            <div className="flex flex-wrap gap-2">
              {wb.services.map((service) => {
                const active = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-black/20 bg-white text-black hover:border-black"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-brand-gold" strokeWidth={2.5} />}
                    <span>{t(service.label)}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 rounded-[3px] border border-black/10 bg-brand-canvas/90 px-3.5 py-2.5 text-xs text-black/80 whitespace-pre-wrap">
              {quickMessage}
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-stretch rounded-[3px] border border-black bg-black text-white font-mono text-xs uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-black"
            >
              <span className="flex items-center gap-2 px-6 py-3.5">
                <MessageCircle className="h-4 w-4 text-brand-gold group-hover:text-black" />
                <span>{t(wb.sendButton)}</span>
              </span>
              <span className="flex w-10 items-center justify-center border-s border-white/20 group-hover:border-black/20">
                <ArrowUpRight
                  className={`h-4 w-4 arrow-nudge ${isRTL ? "-scale-x-100" : ""}`}
                />
              </span>
            </a>

            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-[3px] border border-black bg-transparent px-6 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-black transition-colors hover:bg-black hover:text-white"
            >
              <Phone className="h-4 w-4" />
              <span>{t(siteConfig.ctaBanner.callBtn)}</span>
            </a>

            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex items-center gap-2 rounded-[3px] border border-black bg-transparent px-6 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-black transition-colors hover:bg-black hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>{t(siteConfig.ctaBanner.emailBtn)}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
