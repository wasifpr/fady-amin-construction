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
 * Pure Black, Gold, White & Grey Luxury Hero:
 *  - Dramatic 2D golden-ratio drafting compass behind.
 *  - Strictly gold / white / grey typography with refined EN & AR scale.
 *  - Interactive 3D perspective-tilt luxury twilight villa centerpiece.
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

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 90, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 90, damping: 22 });

  const onPlateMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const l1Words = t(siteConfig.hero.headlineLine1).split(" ");
  const l2Words = t(siteConfig.hero.headlineLine2).split(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full bg-[#0A0A0A] text-[#F5F3EE] border-b border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-65">
        <Blueprint2DCanvas />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-16 lg:pb-20">
        {/* Coordinate Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A9A95]"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A962]" />
            <span>{t(siteConfig.hero.eyebrow)}</span>
          </span>
          <span className="hidden sm:inline" dir="ltr">
            30.0131° N · 31.3095° E
          </span>
          <span className="text-[#C9A962]">
            {locale === "ar"
              ? "مقاولات فاخرة وتصميم داخلي"
              : "CONSTRUCTION · INTERIORS · 3D"}
          </span>
        </motion.div>

        {/* Headline + Intro */}
        <div className="mt-9 lg:mt-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[clamp(2.9rem,6.8vw,6.2rem)] font-light leading-[0.98] tracking-[-0.025em] text-[#F5F3EE]">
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
                        i === l1Words.length - 1 ? "italic text-[#C9A962]" : ""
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
                          ? "italic text-[#F5F3EE]"
                          : "text-[#9A9A95]"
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
            <p className="text-[15px] leading-[1.8] text-[#9A9A95]">
              {t(siteConfig.hero.subheadline)}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openBuilder()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#C9A962] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-300 hover:bg-[#F5F3EE]"
              >
                <span>{t(siteConfig.hero.secondaryCta)}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isRTL ? "-scale-x-100" : ""
                  }`}
                  strokeWidth={1.6}
                />
              </button>
              <Link
                href="#atelier-3d"
                className="ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE] hover:text-[#C9A962]"
              >
                {locale === "ar" ? "استكشف التفاصيل" : "Explore Atelier"}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Interactive 3D-Tilt Twilight Villa Plate */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={onPlateMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{ perspective: "1400px" }}
          className="mt-10 lg:mt-12"
        >
          <motion.div
            style={{
              rotateX: rx,
              rotateY: ry,
              transformStyle: "preserve-3d",
            }}
            className="relative overflow-hidden border border-white/15 bg-[#111110] shadow-[0_36px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="overflow-hidden aspect-[16/9] max-h-[60vh] w-full">
              <motion.img
                style={{ y: plateY, scale: plateScale }}
                src={assetPath("/images/editorial/luxury-villa-hero.jpg")}
                alt="Luxury contemporary travertine villa illuminated at golden-hour twilight"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 px-5 sm:px-8 py-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C9A962]">
                  {locale === "ar" ? "رؤية معمارية" : "ARCHITECTURAL VISION"}
                </p>
                <p className="mt-1 font-serif text-lg sm:text-2xl font-light text-[#F5F3EE]">
                  {locale === "ar"
                    ? "الحجر الجيري الطبيعي والإضاءة المعمارية الدافئة"
                    : "Monolithic Travertine & Twilight Illumination"}
                </p>
              </div>
              <Link
                href="/archive/"
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A962]/60 bg-black/50 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F3EE] backdrop-blur-sm transition-colors hover:bg-[#C9A962] hover:text-[#0A0A0A]"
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
