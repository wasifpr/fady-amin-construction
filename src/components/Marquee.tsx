"use client";

import { siteConfig, type LocalizedText } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Dual-Row Kinetic Capabilities Marquee — light architectural edition
 */
export function Marquee() {
  const { t, locale } = useLanguage();
  const row1 = siteConfig.marquee.row1;
  const row2 = siteConfig.marquee.row2;

  const repeatRow = (items: readonly LocalizedText[]) => [
    ...items,
    ...items,
    ...items,
    ...items,
  ];

  return (
    <section
      aria-label="Core Capabilities"
      className="marquee-wrapper relative overflow-hidden bg-brand-white border-b border-brand-line py-9 sm:py-12"
      dir="ltr"
    >
      {/* Row 1: Solid True Black Neo-Grotesk Typography */}
      <div className="overflow-hidden">
        <div className="marquee-track">
          {repeatRow(row1).map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="flex shrink-0 items-center whitespace-nowrap"
            >
              <span
                className={`px-6 sm:px-9 font-display text-3xl sm:text-5xl lg:text-[64px] font-medium tracking-tightDisplay text-brand-black leading-none ${
                  locale === "ar" ? "font-arabic tracking-normal" : ""
                }`}
              >
                {t(item)}
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-brand-gold"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Delicate Outlined Stroke Typography scrolling opposite direction */}
      <div className="mt-3 sm:mt-5 overflow-hidden">
        <div className="marquee-track-reverse">
          {repeatRow(row2).map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="flex shrink-0 items-center whitespace-nowrap"
            >
              <span
                className={`px-6 sm:px-9 font-display text-3xl sm:text-5xl lg:text-[64px] font-medium tracking-tightDisplay leading-none ${
                  locale === "ar"
                    ? "font-arabic tracking-normal text-brand-goldDark"
                    : "text-outline-dark"
                }`}
              >
                {t(item)}
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-[2px] border border-brand-black"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
