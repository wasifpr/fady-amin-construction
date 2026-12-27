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
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.24em]">
      {word}
    </motion.span>
  );
}

export function ScrollRevealIntro() {
  const { t, locale } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const statement =
    locale === "ar"
      ? "نصمم وننفذ مساحات سكنية ومشاريع مقاولات متكاملة في مصر برؤية معمارية راقية، دقة عالية في التفاصيل، وتسليم يُعتمد عليه."
      : "We shape enduring residential interiors and large-scale contracting works across Egypt with quiet architectural discipline, refined materials, and exact execution.";

  const words = statement.split(" ");

  return (
    <section
      ref={ref}
      className="relative bg-[#0A0A0A] border-b border-white/10 atelier-rails"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-9 h-12 w-px bg-[#C9A962]/70"
        />

        <p className="mb-7 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
          {t(siteConfig.about.eyebrow)} — {t(siteConfig.contact.city)}
        </p>

        <p className="font-serif text-[clamp(1.65rem,3.6vw,3.1rem)] font-light leading-[1.32] tracking-[-0.015em] text-[#F5F3EE]">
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
