"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { assetPath } from "@/lib/assetPath";

interface HeroProps {
  ready?: boolean;
}

/**
 * Light Editorial Cover Spread ("Monolith & Atelier"):
 * Replaces the generic dark banner with a sun-drenched warm limestone (#F4F1EA)
 * architectural monograph spread:
 * - Sculptural Cormorant Garamond serif headline with italic antique-bronze accents.
 * - Tall arch-framed hero photograph with gentle scroll-linked parallax zoom.
 * - Rotating minimal circular scroll compass stamp.
 * - Quiet bottom typographic index of 3 featured works.
 */
export function Hero({ ready = true }: HeroProps) {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const featuredThree = projects.filter((p) => p.featured).slice(0, 3);

  const l1Words = t(siteConfig.hero.headlineLine1).split(" ");
  const l2Words = t(siteConfig.hero.headlineLine2).split(" ");

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full min-h-[100svh] bg-brand-canvas text-brand-ink atelier-rails border-b border-brand-ink/10 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Blueprint Coordinate Strip */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-ink/15 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bronze" />
            <span>{t(siteConfig.hero.eyebrow)}</span>
          </span>
          <span className="hidden sm:inline" dir="ltr">
            30.0131° N · 31.3095° E
          </span>
          <span>
            {locale === "ar" ? "أعمال مختارة · 15 مشروع" : "ARCHIVE / 15 WORKS"}
          </span>
        </motion.div>
      </div>

      {/* Main Asymmetric Editorial Spread */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Left: Sculptural Display Typography */}
          <div className="lg:col-span-7 flex flex-col justify-end">
            <h1 className="font-serif text-[clamp(3.2rem,8vw,7.4rem)] font-light leading-[0.94] tracking-[-0.03em] text-brand-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={ready ? { y: 0 } : { y: "105%" }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {l1Words.map((w, i) => (
                    <span
                      key={i}
                      className={
                        i === l1Words.length - 1
                          ? "italic text-brand-bronze font-normal"
                          : ""
                      }
                    >
                      {w}
                      {i < l1Words.length - 1 ? " " : ""}
                    </span>
                  ))}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={ready ? { y: 0 } : { y: "105%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {l2Words.map((w, i) => (
                    <span
                      key={i}
                      className={
                        i === l2Words.length - 1
                          ? "italic font-normal text-brand-ink"
                          : "font-light text-brand-ink/85"
                      }
                    >
                      {w}
                      {i < l2Words.length - 1 ? " " : ""}
                    </span>
                  ))}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-brand-ink/15 pt-7"
            >
              <p className="max-w-md text-sm sm:text-[15px] leading-[1.75] text-brand-muted">
                {t(siteConfig.hero.subheadline)}
              </p>

              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <Link
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full bg-brand-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-all duration-300 hover:bg-brand-bronze"
                >
                  <span>{t(siteConfig.hero.primaryCta)}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isRTL ? "-scale-x-100" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => openBuilder()}
                  className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze transition-colors"
                >
                  {t(siteConfig.hero.secondaryCta)}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right: Tall Arch-Top Architectural Portal Frame */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(10% 0 0 0)" }}
              animate={
                ready
                  ? { opacity: 1, clipPath: "inset(0% 0 0 0)" }
                  : { opacity: 0, clipPath: "inset(10% 0 0 0)" }
              }
              transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[440px]"
            >
              {/* Soft rotating circular compass badge overlapping corner */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -start-10 bottom-14 z-20 h-24 w-24 items-center justify-center rounded-full bg-brand-paper/95 border border-brand-ink/15 backdrop-blur-sm"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full spin-slow text-brand-ink/70"
                >
                  <defs>
                    <path
                      id="scrollCircle"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="8.6"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="3.2"
                  >
                    <textPath href="#scrollCircle">
                      SCROLL • EXPLORE • CAIRO •
                    </textPath>
                  </text>
                </svg>
                <ArrowDown
                  className="absolute h-4 w-4 text-brand-bronze"
                  strokeWidth={1.5}
                />
              </div>

              <div className="overflow-hidden portal-arch aspect-[4/5] bg-brand-stone border border-brand-ink/12">
                <motion.img
                  style={{ y: imageY, scale: imageScale }}
                  src={assetPath(siteConfig.hero.image)}
                  alt={t(siteConfig.brand.fullTitle)}
                  className="h-full w-full object-cover object-[center_26%]"
                  fetchPriority="high"
                />
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                <span>FIG. 01 — {t(siteConfig.brand.name)}</span>
                <span>{t(siteConfig.contact.city)}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Index Strip — Pure Typography, Zero Heavy Card Boxes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="border-t border-brand-ink/12 bg-brand-paper/60"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-brand-ink/12">
          {featuredThree.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}/`}
              className="group flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 py-5 transition-colors duration-300 hover:bg-brand-stone/60"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-[10px] text-brand-bronze">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-lg sm:text-xl font-normal truncate text-brand-ink group-hover:italic transition-all">
                    {t(project.title)}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted truncate">
                    {t(project.location)}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-brand-ink/50 transition-all duration-300 group-hover:text-brand-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isRTL ? "-scale-x-100" : ""
                }`}
                strokeWidth={1.35}
              />
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
