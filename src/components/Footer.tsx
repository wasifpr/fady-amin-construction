"use client";

import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer className="bg-[#0A0A0A] text-[#F5F3EE]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/12">
          <div className="md:col-span-5 space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
              {t(siteConfig.ui.footerReachOut)}
            </p>
            <div className="space-y-2 font-serif text-xl sm:text-2xl font-light text-[#F5F3EE]">
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="hover:text-[#C9A962] transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-[#C9A962] transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
              {locale === "ar" ? "الأقسام" : "INDEX"}
            </p>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="/#services"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9A95] hover:text-[#F5F3EE]"
              >
                {locale === "ar" ? "خدماتنا" : "Services"}
              </Link>
              <Link
                href="/#about"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9A95] hover:text-[#F5F3EE]"
              >
                {locale === "ar" ? "من نحن" : "About Us"}
              </Link>
              <Link
                href="/archive/"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9A95] hover:text-[#F5F3EE]"
              >
                {locale === "ar" ? "الأرشيف الخاص" : "Private Archive"}
              </Link>
              <Link
                href="/#contact"
                className="w-fit ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9A95] hover:text-[#F5F3EE]"
              >
                {locale === "ar" ? "تواصل معنا" : "Contact"}
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
              {t(siteConfig.ui.footerOffice)}
            </p>
            <div className="space-y-1 text-sm leading-relaxed text-[#9A9A95]">
              {siteConfig.contact.addressLines[locale].map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-14 border-b border-white/10 overflow-hidden">
          <p className="font-serif text-[clamp(2.6rem,11vw,9.5rem)] font-light leading-[0.9] tracking-[-0.03em] text-[#F5F3EE]/95 select-none">
            {t(siteConfig.brand.name)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9A95]">
          <span>{t(siteConfig.brand.copyright)}</span>
          <span className="text-[#C9A962]">{t(siteConfig.brand.tagline)}</span>
          <span>{t(siteConfig.contact.city)}</span>
        </div>
      </div>
    </footer>
  );
}
