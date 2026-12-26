"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { assetPath } from "@/lib/assetPath";
import { Blueprint2DCanvas } from "./Blueprint2DCanvas";

interface HeroProps {
  ready?: boolean;
}

/**
 * Dramatic Luxury Construction & Interior Hero:
 *  - Bright sunlit limestone top typography with antique-bronze italic accents
 *  - Crisp golden-hour desert-modern travertine villa photograph inside an
 *    interactive 3D perspective-tilt architectural frame (subtle scroll parallax!)
 *  - Subtle live 2D golden-ratio compass drafting canvas behind
 *  - ZERO raw site portfolio photos — full archive tucked cleanly at /archive/
 */
export function Hero({ ready = true }: HeroProps) {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  // Subtle interactive 3D tilt on hero architectural frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 90, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 90, damping: 22 });

  const onPlateMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPlateLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const l1Words = t(siteConfig.hero.headlineLine1).split(" ");
  const l2Words = t(siteConfig.hero.headlineLine2).split(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full bg-brand-canvas text-brand-ink border-b border-brand-ink/10 overflow-hidden"
    >
      {/* Live 2D Generative Drafting Canvas */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-55">
        <Blueprint2DCanvas />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-16 lg:pb-20">
        {/* Top Drafting Coordinate Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.55 }}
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
            {locale === "ar"
              ? "مقاولات فاخرة وتصميم داخلي"
              : "CONSTRUCTION · INTERIORS · 3D"}
          </span>
        </motion.div>

        {/* Headline Row — High-Contrast Editorial Balance */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[clamp(3.1rem,7.5vw,6.8rem)] font-light leading-[0.94] tracking-[-0.03em] text-brand-ink">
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
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:col-span-4 space-y-6"
          >
            <p className="text-sm sm:text-[15px] leading-[1.78] text-brand-muted">
              {t(siteConfig.hero.subheadline)}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openBuilder()}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-all duration-300 hover:bg-brand-bronze"
              >
                <span>{t(siteConfig.hero.secondaryCta)}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isRTL ? "-scale-x-100" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <Link
                href="#atelier-3d"
                className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze"
              >
                {locale === "ar" ? "استكشف التفاصيل" : "Explore Atelier"}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Dramatic Interactive 3D-Tilt Luxury Villa Hero Plate */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={onPlateMove}
          onMouseLeave={onPlateLeave}
          style={{ perspective: "1400px" }}
          className="mt-10 lg:mt-12"
        >
          <motion.div
            style={{
              rotateX: rx,
              rotateY: ry,
              transformStyle: "preserve-3d",
            }}
            className="relative overflow-hidden border border-brand-ink/15 bg-brand-ink shadow-[0_36px_80px_rgba(23,22,20,0.18)]"
          >
            <div className="overflow-hidden aspect-[16/9] max-h-[62vh] w-full">
              <motion.img
                style={{ y: plateY, scale: plateScale }}
                src={assetPath("/images/editorial/luxury-villa-hero.jpg")}
                alt="Luxury contemporary travertine villa illuminated at golden-hour twilight with reflection pool"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Subtle warm dark bottom vignette for crisp minimal caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 px-5 sm:px-8 py-5 text-white">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#D8BE86]">
                  {locale === "ar" ? "رؤية معمارية" : "ARCHITECTURAL VISION"}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-light">
                  {locale === "ar"
                    ? "الحجر الجيري الطبيعي والإضاءة المعمارية الدافئة"
                    : "Monolithic Travertine & Twilight Illumination"}
                </p>
              </div>
              <Link
                href="/archive/"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-ink"
              >
                <span>
                  {locale === "ar" ? "الأرشيف الخاص" : "Private Archive"}
                </span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
                />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
