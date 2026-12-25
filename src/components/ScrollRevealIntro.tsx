"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.26em]">
      {word}
    </motion.span>
  );
}

/**
 * Signature Structure Consulting Engineers Scroll-Lit Intro Statement:
 * As the user scrolls down, every word smoothly illuminates from 16% -> 100% opacity.
 */
export function ScrollRevealIntro() {
  const { t, locale } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const statement =
    locale === "ar"
      ? "نصمم وننفذ مساحات سكنية وتجارية متميزة في مصر عبر دقة التشطيبات وأعمال الموقع العام والشراكة الموثوقة مع كبرى شركات المقاولات."
      : "We design and execute distinctive residential, interior, and large-scale subcontracting works across Egypt with disciplined craftsmanship and reliable delivery.";

  const words = statement.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-canvas border-b border-brand-line arch-grid-bg"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="mb-8 flex items-center justify-between border-t border-black pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-black">
            {t(siteConfig.about.eyebrow)}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
            {t(siteConfig.contact.city)}
          </span>
        </div>

        <p className="max-w-5xl font-display text-3xl sm:text-5xl lg:text-[58px] font-medium leading-[1.12] tracking-tightDisplay text-black">
          {words.map((w, i) => (
            <ScrollWord
              key={`${w}-${i}`}
              word={w}
              index={i}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
