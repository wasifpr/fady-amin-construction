"use client";

import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Quiet Obsidian Closing Plinth Footer
 * Generous breathing room, monumental restrained serif signature, crisp metadata.
 */
export function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer className="bg-brand-ink text-brand-canvas">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-brand-canvas/12">
          <div className="md:col-span-5 space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronzeLight">
              {t(siteConfig.ui.footerReachOut)}
            </p>
            <div className="space-y-2 font-serif text-2xl sm:text-3xl font-light text-brand-canvas/95">
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="hover:text-brand-bronzeLight transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-brand-bronzeLight transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronzeLight">
              {locale === "ar" ? "الأقسام" : "INDEX"}
            </p>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="/#services"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-brand-canvas/75 hover:text-brand-canvas"
              >
                {locale === "ar" ? "خدماتنا" : "Disciplines"}
              </Link>
              <Link
                href="/#about"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-brand-canvas/75 hover:text-brand-canvas"
              >
                {locale === "ar" ? "عن المكتب" : "Atelier"}
              </Link>
              <Link
                href="/archive/"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-brand-canvas/75 hover:text-brand-canvas"
              >
                {locale === "ar" ? "الأرشيف الخاص" : "Private Archive"}
              </Link>
              <Link
                href="/#contact"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-brand-canvas/75 hover:text-brand-canvas"
              >
                {locale === "ar" ? "تواصل معنا" : "Contact"}
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronzeLight">
              {t(siteConfig.ui.footerOffice)}
            </p>
            <div className="space-y-1 text-sm leading-relaxed text-brand-canvas/70">
              {siteConfig.contact.addressLines[locale].map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Restrained Brand Signature */}
        <div className="py-10 sm:py-14 border-b border-brand-canvas/10 overflow-hidden">
          <p className="font-serif text-[clamp(3rem,12vw,10.5rem)] font-light leading-[0.88] tracking-[-0.04em] text-brand-canvas/95 select-none">
            {t(siteConfig.brand.name)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-canvas/45">
          <span>{t(siteConfig.brand.copyright)}</span>
          <span>{t(siteConfig.brand.tagline)}</span>
          <span>{t(siteConfig.contact.city)}</span>
        </div>
      </div>
    </footer>
  );
}
