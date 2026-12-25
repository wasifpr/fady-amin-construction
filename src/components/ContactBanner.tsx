"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Refined Muted Brass-Gold (#B9B36D) CTA Banner inspired by
 * structureengineering.com.au's signature `.background-color-gold` band.
 */
export function ContactBanner() {
  const { t, locale } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-gold text-black border-t border-black/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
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
            className={`mx-auto mt-6 max-w-4xl font-display text-4xl sm:text-6xl lg:text-[72px] font-medium leading-[1.04] tracking-tightDisplay text-black ${
              locale === "ar" ? "font-arabic" : ""
            }`}
          >
            {t(siteConfig.ctaBanner.heading)}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-black/80">
            {t(siteConfig.ctaBanner.description)}
          </p>

          {/* Direct Action Split Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-stretch rounded-[3px] border border-black bg-black text-white font-mono text-xs uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-black"
            >
              <span className="flex items-center gap-2 px-6 py-3.5">
                <MessageCircle className="h-4 w-4 text-brand-gold group-hover:text-black" />
                <span>{t(siteConfig.ctaBanner.whatsappBtn)}</span>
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
