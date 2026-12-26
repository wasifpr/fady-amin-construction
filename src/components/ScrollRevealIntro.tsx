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
    <motion.span style={{ opacity }} className="inline-block me-[0.24em]">
      {word}
    </motion.span>
  );
}

/**
 * Quiet Scroll-Lit Architectural Manifesto
 * Generous sunlit ivory negative space + centered bronze drafting axis.
 */
export function ScrollRevealIntro() {
  const { t, locale } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const statement =
    locale === "ar"
      ? "نصمم وننفذ مساحات سكنية ومشاريع مقاولات متكاملة في مصر برؤية معمارية هادئة، دقة عالية في التفاصيل، وتسليم يُعتمد عليه."
      : "We shape enduring residential interiors and large-scale contracting works across Egypt with quiet architectural discipline, refined materials, and exact execution.";

  const words = statement.split(" ");

  return (
    <section
      ref={ref}
      className="relative bg-brand-paper border-b border-brand-ink/10 atelier-rails"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40 text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-10 h-14 w-px bg-brand-bronze/70"
        />

        <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.26em] text-brand-bronze">
          {t(siteConfig.about.eyebrow)} — {t(siteConfig.contact.city)}
        </p>

        <p className="font-serif text-[clamp(2rem,4.6vw,4rem)] font-light leading-[1.2] tracking-[-0.02em] text-brand-ink">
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
