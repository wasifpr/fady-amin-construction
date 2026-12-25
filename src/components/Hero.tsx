"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { SplitButton } from "./SplitButton";
import { assetPath } from "@/lib/assetPath";

interface HeroProps {
  ready?: boolean;
}

/**
 * Structure Consulting Engineers-inspired Hero:
 * - Full-bleed architectural hero image (with dramatic Fady Amin cranes visible).
 * - Staggered white rounded-[4px] block-heading label chips animating in right as
 *   the opening preloader curtain finishes.
 * - Sleek bottom "Latest Work" shelf displaying 3 crisp white mini-project cards
 *   that invert to black on hover, paired with direct quick-links.
 */
export function Hero({ ready = true }: HeroProps) {
  const { t, locale, isRTL } = useLanguage();

  // Split headline into crisp individual block-heading words for staggered reveal
  const wordsLine1 = t(siteConfig.hero.headlineLine1).split(" ");
  const wordsLine2 = t(siteConfig.hero.headlineLine2).split(" ");
  const latestThree = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-brand-ink text-white"
    >
      {/* Full-bleed Hero Photography */}
      <motion.img
        initial={{ scale: 1.06 }}
        animate={{ scale: ready ? 1 : 1.06 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        src={assetPath(siteConfig.hero.image)}
        alt={t(siteConfig.brand.fullTitle)}
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
        fetchPriority="high"
      />

      {/* Refined gradient overlay for crisp legibility while showcasing cranes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isRTL
            ? "bg-gradient-to-l from-black/55 via-transparent to-transparent"
            : "bg-gradient-to-r from-black/55 via-transparent to-transparent"
        }`}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-36 pb-8 sm:pb-10">
        {/* Eyebrow Mono Label Chip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-4"
        >
          <span className="inline-block rounded-[4px] border border-white/55 bg-black/25 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
            {t(siteConfig.hero.eyebrow)}
          </span>
        </motion.div>

        {/* Staggered White Block-Heading Display Chips */}
        <h1 className="max-w-4xl font-display text-4xl sm:text-6xl lg:text-[74px] font-medium leading-[1.06] tracking-tightDisplay text-black">
          <span className="block">
            {wordsLine1.map((word, idx) => (
              <motion.span
                key={`l1-${word}-${idx}`}
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{
                  duration: 0.42,
                  delay: 0.1 + idx * 0.07,
                  ease: [0.02, 0.79, 0.75, 1.02],
                }}
                className="block-heading-chip bg-white shadow-sm"
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="block mt-1">
            {wordsLine2.map((word, idx) => (
              <motion.span
                key={`l2-${word}-${idx}`}
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{
                  duration: 0.42,
                  delay: 0.24 + idx * 0.07,
                  ease: [0.02, 0.79, 0.75, 1.02],
                }}
                className="block-heading-chip bg-brand-gold text-black shadow-sm"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subheadline & Signature Split-Arrow CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/90">
            {t(siteConfig.hero.subheadline)}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <SplitButton
              label={t(siteConfig.hero.primaryCta)}
              href="#projects"
              variant="light"
            />
            <SplitButton
              label={t(siteConfig.hero.secondaryCta)}
              href={siteConfig.contact.whatsappHref}
              external
              variant="outlineLight"
            />
          </div>
        </motion.div>

        {/* Bottom "Latest Work" Shelf (Structure Engineering signature strip) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.55, delay: 0.48 }}
          className="mt-10 pt-5 border-t border-white/25"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
              {locale === "ar" ? "أحدث الأعمال" : "FEATURED WORK"}
            </span>
            <Link
              href="#projects"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-gold hover:text-white transition-colors"
            >
              {t(siteConfig.ui.filterAll)} ({projects.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {latestThree.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}/`}
                className="group flex bg-white text-black p-1 rounded-[3px] transition-colors duration-200 hover:bg-black hover:text-white"
              >
                <div className="w-[42%] shrink-0 overflow-hidden bg-brand-stone">
                  <img
                    src={assetPath(project.coverImage)}
                    alt={t(project.title)}
                    className="h-20 sm:h-24 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-2.5 min-w-0">
                  <p className="text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2">
                    {t(project.title)}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-brand-muted group-hover:text-brand-gold truncate">
                      {t(project.location)}
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 shrink-0 arrow-nudge ${
                        isRTL ? "-scale-x-100" : ""
                      }`}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
