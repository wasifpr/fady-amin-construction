"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { LanguageToggle } from "./LanguageToggle";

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

  const navItems = [
    { href: "/#services", en: "Services", ar: "خدماتنا" },
    { href: "/#about", en: "About Us", ar: "من نحن" },
    { href: "/archive/", en: "Archive", ar: "الأرشيف" },
    { href: "/#contact", en: "Contact", ar: "تواصل معنا" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-[#F5F3EE] focus:outline-none"
        >
          <span className="h-2 w-2 rounded-full bg-[#C9A962] transition-transform duration-300 group-hover:scale-125" />
          <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.02em]">
            {t(siteConfig.brand.name)}
          </span>
        </Link>

        {/* Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9A95] hover:text-[#C9A962] transition-colors"
            >
              {locale === "ar" ? item.ar : item.en}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-5 sm:gap-7">
          <LanguageToggle variant="dark" />

          <button
            type="button"
            onClick={() => openBuilder()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#C9A962]/60 bg-transparent px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A962] transition-all duration-300 hover:bg-[#C9A962] hover:text-[#0A0A0A]"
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
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center text-[#F5F3EE]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Black Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[-1] flex flex-col justify-between bg-[#0A0A0A] px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-5 font-serif text-3xl sm:text-4xl font-light text-[#F5F3EE] hover:text-[#C9A962] transition-colors"
                >
                  <span>{locale === "ar" ? item.ar : item.en}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C9A962]">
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
                className="flex w-full items-center justify-between rounded-full bg-[#C9A962] px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#0A0A0A]"
              >
                <span>{t(siteConfig.ctaBanner.whatsappBtn)}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <div className="font-mono text-[11px] text-[#9A9A95] space-y-1">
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
