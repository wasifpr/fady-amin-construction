"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { LanguageToggle } from "./LanguageToggle";

/**
 * Ultra-minimal Atelier Header:
 * One whisper-thin architectural row with hairline border appearing softly on scroll.
 * Zero bulky pill boxes — pure sculptural wordmark, ink-sweep links, and quiet Inquire trigger.
 */
export function Header() {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-canvas/88 backdrop-blur-md border-b border-brand-ink/10 py-4"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Sculptural Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-brand-ink focus:outline-none"
        >
          <span className="h-2 w-2 rounded-full bg-brand-bronze transition-transform duration-300 group-hover:scale-125" />
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-[-0.01em]">
            {t(siteConfig.brand.name)}
          </span>
        </Link>

        {/* Quiet Center Navigation — Portfolio Archive tucked cleanly at /archive/ */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          <Link
            href="/#services"
            className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink/80 hover:text-brand-ink transition-colors"
          >
            {locale === "ar" ? "خدماتنا" : "Disciplines"}
          </Link>
          <Link
            href="/#about"
            className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink/80 hover:text-brand-ink transition-colors"
          >
            {locale === "ar" ? "عن المكتب" : "Atelier"}
          </Link>
          <Link
            href="/archive/"
            className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink/80 hover:text-brand-ink transition-colors"
          >
            {locale === "ar" ? "الأرشيف" : "Archive"}
          </Link>
          <Link
            href="/#contact"
            className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink/80 hover:text-brand-ink transition-colors"
          >
            {locale === "ar" ? "تواصل معنا" : "Contact"}
          </Link>
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-5 sm:gap-7">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => openBuilder()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-brand-ink/25 bg-transparent px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-ink transition-all duration-300 hover:bg-brand-ink hover:text-brand-canvas hover:border-brand-ink"
          >
            <span>{locale === "ar" ? "استفسر" : "Inquire"}</span>
            <ArrowUpRight
              className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
              strokeWidth={1.5}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center text-brand-ink"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Serene Fullscreen Limestone Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[-1] flex flex-col justify-between bg-brand-canvas px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col divide-y divide-brand-ink/10 border-t border-b border-brand-ink/10">
              {[
                { href: "/#services", en: "Disciplines", ar: "خدماتنا" },
                { href: "/#about", en: "Atelier", ar: "عن المكتب" },
                { href: "/archive/", en: "Private Archive", ar: "الأرشيف الخاص" },
                { href: "/#contact", en: "Contact", ar: "تواصل معنا" },
              ].map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-5 font-serif text-4xl font-light text-brand-ink hover:text-brand-bronze transition-colors"
                >
                  <span>{locale === "ar" ? item.ar : item.en}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-brand-bronze">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBuilder();
                }}
                className="flex w-full items-center justify-between rounded-full border border-brand-ink bg-brand-ink px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-brand-canvas"
              >
                <span>{t(siteConfig.ctaBanner.whatsappBtn)}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="font-mono text-[11px] text-brand-muted space-y-1">
                <p dir="ltr">{siteConfig.contact.phoneDisplay}</p>
                <p>{siteConfig.contact.email}</p>
                <p>{t(siteConfig.contact.address)}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
