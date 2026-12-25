"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t, locale, isRTL } = useLanguage();

  return (
    <footer className="bg-brand-black text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand + Reach Out */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[3px] bg-brand-gold text-black font-sans text-sm font-bold">
                FA
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  {t(siteConfig.brand.name)}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                  {t(siteConfig.brand.tagline)}
                </span>
              </div>
            </div>

            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-gold">
              {t(siteConfig.ui.footerReachOut)}
            </p>
            <p className="mt-3 text-xl sm:text-2xl font-normal leading-snug text-white/90">
              {t(siteConfig.ui.footerCallOrEmail)}{" "}
              <a
                href={siteConfig.contact.phoneHref}
                dir="ltr"
                className="font-medium text-white hover:text-brand-gold transition-colors underline decoration-brand-gold/60 underline-offset-4"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <br />
              {t(siteConfig.ui.footerOrEmail)}{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-white hover:text-brand-gold transition-colors break-all"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-gold">
              {locale === "ar" ? "روابط سريعة" : "NAVIGATION"}
            </p>
            <nav className="mt-5 flex flex-col gap-2.5">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-mono text-xs uppercase tracking-[0.1em] text-white/75 hover:text-brand-gold transition-colors"
                >
                  {t(item.label)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Office Address */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-gold">
              {t(siteConfig.ui.footerOffice)}
            </p>

            <div className="mt-5 space-y-3.5 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <div className="space-y-0.5 leading-relaxed">
                  {siteConfig.contact.addressLines[locale].map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-gold" />
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-gold" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-stretch rounded-[3px] border border-brand-gold bg-brand-gold text-black font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:bg-white hover:border-white"
            >
              <span className="flex items-center gap-2 px-4 py-2.5">
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t(siteConfig.ctaBanner.whatsappBtn)}</span>
              </span>
              <span className="flex w-9 items-center justify-center border-s border-black/20">
                <ArrowUpRight
                  className={`h-3.5 w-3.5 arrow-nudge ${
                    isRTL ? "-scale-x-100" : ""
                  }`}
                />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
          <span>{t(siteConfig.brand.copyright)}</span>
          <span>{t(siteConfig.contact.city)}</span>
        </div>
      </div>
    </footer>
  );
}
