"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectGrid } from "./ProjectGrid";
import { ContactBanner } from "./ContactBanner";

export function ArchiveView() {
  const { locale, isRTL } = useLanguage();

  return (
    <>
      <section className="relative bg-[#0A0A0A] text-[#F5F3EE] atelier-rails border-b border-white/10 pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="ink-link gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A9A95] hover:text-[#C9A962] mb-10"
          >
            {isRTL ? (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{locale === "ar" ? "العودة للرئيسية" : "Return to Studio"}</span>
          </Link>

          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
            {locale === "ar"
              ? "الأرشيف الكامل · 15 مشروع موثّق"
              : "PRIVATE COMMISSION ARCHIVE · 15 WORKS"}
          </p>

          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.2rem,4.8vw,4.4rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F5F3EE]">
            {locale === "ar" ? (
              "سجل المشاريع المنفّذة وأعمال المقاولات"
            ) : (
              <>
                Executed <span className="italic text-[#C9A962]">works</span>{" "}
                &amp; subcontracting dossier.
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.82] text-[#9A9A95]">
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
