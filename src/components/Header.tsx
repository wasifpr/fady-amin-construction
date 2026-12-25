"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { LanguageToggle } from "./LanguageToggle";

/**
 * Floating pill/block architectural navigation inspired by structureengineering.com.au:
 * - Clean minimal logo mark on the start side.
 * - Individual crisp white rounded-[3px] monospace menu buttons that invert to solid
 *   black with white text on hover.
 * - Compact utility controls (WhatsApp + EN/AR toggle) on the end side.
 */
export function Header() {
  const { t, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3"
          : "py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Start: Brand Monogram + Floating Pill Menu Buttons */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-[3px] bg-white px-2.5 py-1.5 border border-black/10 shadow-sm transition-colors duration-200 hover:bg-black hover:border-black"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-black text-white font-sans text-xs font-bold tracking-tight transition-colors duration-200 group-hover:bg-brand-gold group-hover:text-black">
              FA
            </span>
            <span className="hidden sm:inline font-sans text-xs font-bold tracking-tight text-black group-hover:text-white transition-colors pe-1">
              {t(siteConfig.brand.name)}
            </span>
          </Link>

          {/* Desktop Structure-style crisp white mono menu buttons */}
          <nav
            className="hidden lg:flex items-center gap-1.5"
            aria-label="Primary Navigation"
          >
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[3px] bg-white px-3.5 py-2 border border-black/10 shadow-sm font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-black transition-all duration-200 hover:bg-black hover:text-white hover:border-black"
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>
        </div>

        {/* End: Language Toggle + Split CTA Button + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageToggle variant="pill" />

          <button
            type="button"
            onClick={() => openBuilder()}
            className="group hidden sm:inline-flex items-stretch rounded-[3px] bg-black text-white border border-black shadow-sm font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 hover:bg-brand-gold hover:text-black hover:border-black"
          >
            <span className="flex items-center gap-1.5 px-3.5 py-2 leading-none">
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{t(siteConfig.ui.navCta)}</span>
            </span>
            <span className="flex w-8 items-center justify-center border-s border-white/20 group-hover:border-black/20">
              <ArrowUpRight
                className={`h-3.5 w-3.5 arrow-nudge ${isRTL ? "-scale-x-100" : ""}`}
                strokeWidth={2}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-[3px] bg-white border border-black/15 shadow-sm text-black hover:bg-black hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Fullscreen Light Architectural Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[-1] flex flex-col bg-brand-canvas text-black pt-24 pb-8 px-6 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
              {siteConfig.navigation.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-5 font-sans text-3xl font-medium tracking-tight text-black hover:text-brand-goldDark transition-colors"
                >
                  <span>{t(item.label)}</span>
                  <span className="font-mono text-xs text-brand-muted">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-8 space-y-5">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between rounded-[3px] bg-black px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-white"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-brand-gold" />
                  {t(siteConfig.ctaBanner.whatsappBtn)}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="font-mono text-xs text-brand-muted space-y-1">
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
