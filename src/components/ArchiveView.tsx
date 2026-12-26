"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectGrid } from "./ProjectGrid";
import { ContactBanner } from "./ContactBanner";

/**
 * Dedicated Private Project Archive (/archive/):
 * Houses all 15 executed residential, interior, and subcontracting commissions
 * (and all 144 migrated local photos) cleanly away from the minimal luxury homepage.
 */
export function ArchiveView() {
  const { locale, isRTL } = useLanguage();

  return (
    <>
      <section className="relative bg-brand-canvas text-brand-ink atelier-rails border-b border-brand-ink/10 pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="ink-link gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted hover:text-brand-ink mb-10"
          >
            {isRTL ? (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{locale === "ar" ? "العودة للرئيسية" : "Return to Studio"}</span>
          </Link>

          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
            {locale === "ar"
              ? "الأرشيف الكامل · 15 مشروع موثّق"
              : "PRIVATE COMMISSION ARCHIVE · 15 WORKS"}
          </p>

          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.6rem,5.8vw,5.2rem)] font-light leading-[1.0] tracking-[-0.025em] text-brand-ink">
            {locale === "ar" ? (
              "سجل المشاريع المنفّذة وأعمال المقاولات."
            ) : (
              <>
                Executed <span className="italic text-brand-bronze">works</span>{" "}
                &amp; subcontracting dossier.
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-sm sm:text-[15px] leading-[1.85] text-brand-muted">
            {locale === "ar"
              ? "توثيق ميداني كامل للمشاريع السكنية والتشطيبات الداخلية وأعمال المقاولات من الباطن في مصر."
              : "Field documentation across residential renovations, bespoke interiors, and large-scale contracting packages across Egypt."}
          </p>
        </div>
      </section>

      <ProjectGrid />
      <ContactBanner />
    </>
  );
}
