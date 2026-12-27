"use client";

import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export function Marquee() {
  const { t, locale } = useLanguage();
  const items = [...siteConfig.marquee.row1, ...siteConfig.marquee.row2];
  const loopItems = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Capabilities"
      className="ribbon-wrap relative overflow-hidden bg-[#111110] border-b border-white/10 py-6 sm:py-7"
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
                  ? "font-arabic text-lg sm:text-xl font-medium text-[#F5F3EE]"
                  : idx % 2 === 0
                  ? "font-serif italic text-3xl sm:text-4xl font-light text-[#F5F3EE]"
                  : "font-sans text-sm sm:text-[15px] font-normal uppercase tracking-[0.24em] text-[#9A9A95]"
              }`}
            >
              {t(item)}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-xs text-[#C9A962] select-none"
            >
              +
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
