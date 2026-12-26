"use client";

import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Whisper-thin Editorial Capabilities Ribbon
 * Alternates sculptural italic serif & airy caps separated by delicate bronze crosshairs.
 */
export function Marquee() {
  const { t, locale } = useLanguage();
  const items = [...siteConfig.marquee.row1, ...siteConfig.marquee.row2];
  const loopItems = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Capabilities"
      className="ribbon-wrap relative overflow-hidden bg-brand-canvas border-b border-brand-ink/12 py-6 sm:py-7"
      dir="ltr"
    >
      <div className="ribbon-track items-center">
        {loopItems.map((item, idx) => (
          <div
            key={`${idx}-${item.en}`}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <span
              className={`px-7 sm:px-10 leading-none ${
                locale === "ar"
                  ? "font-display text-2xl sm:text-3xl font-normal text-brand-ink"
                  : idx % 2 === 0
                  ? "font-serif italic text-3xl sm:text-4xl font-light text-brand-ink"
                  : "font-sans text-sm sm:text-base font-normal uppercase tracking-[0.26em] text-brand-ink/70"
              }`}
            >
              {t(item)}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-xs text-brand-bronze select-none"
            >
              +
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
