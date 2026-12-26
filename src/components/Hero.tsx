"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { assetPath } from "@/lib/assetPath";
import { Blueprint2DCanvas } from "./Blueprint2DCanvas";
import { Architectural3DHero } from "./Architectural3DHero";

interface HeroProps {
  ready?: boolean;
}

/**
 * Ultra-Luxury Minimal Hero Spread:
 *  - ZERO raw portfolio photos on the main homepage!
 *  - Live 2D generative golden-ratio drafting compass canvas behind.
 *  - Compact, museum-framed editorial sunlit plaster & plinth photograph.
 *  - Interactive 3D floating limestone pavilion sculpture reacting to mouse movement.
 */
export function Hero({ ready = true }: HeroProps) {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();

  const l1Words = t(siteConfig.hero.headlineLine1).split(" ");
  const l2Words = t(siteConfig.hero.headlineLine2).split(" ");

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] bg-brand-canvas text-brand-ink border-b border-brand-ink/10 flex flex-col justify-between overflow-hidden"
    >
      {/* Live 2D Generative Architectural Drafting Canvas */}
      <div className="absolute inset-0 z-0 opacity-85">
        <Blueprint2DCanvas />
      </div>

      {/* Top Blueprint Coordinate Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-ink/12 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bronze" />
            <span>{t(siteConfig.hero.eyebrow)}</span>
          </span>
          <span className="hidden sm:inline" dir="ltr">
            30.0131° N · 31.3095° E
          </span>
          <span>{locale === "ar" ? "أسلوب حياة معماري" : "QUIET LUXURY ATELIER"}</span>
        </motion.div>
      </div>

      {/* Main Serene Spread */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Sculptural Editorial Typography */}
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[clamp(3.3rem,8vw,7.4rem)] font-light leading-[0.94] tracking-[-0.03em] text-brand-ink">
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

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-7 max-w-md text-sm sm:text-[15px] leading-[1.8] text-brand-muted"
            >
              {t(siteConfig.hero.subheadline)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={() => openBuilder()}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-all duration-300 hover:bg-brand-bronze"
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
                href="#services"
                className="ink-link font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze"
              >
                {locale === "ar" ? "تعرّف على خدماتنا" : "Explore Disciplines"}
              </Link>
            </motion.div>
          </div>

          {/* Right: Compact Luxury Still-Life Frame + Interactive 3D Floating Pavilion */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end min-h-[380px] sm:min-h-[430px]">
            {/* Interactive 3D Sculpture (floats delicately beside/overlapping plate) */}
            <div className="hidden sm:block absolute -start-4 top-2 z-20 scale-[0.82]">
              <Architectural3DHero />
            </div>

            {/* Smaller, serene editorial still life */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[250px] sm:w-[295px]"
            >
              <div className="overflow-hidden portal-arch border border-brand-ink/12 bg-brand-paper p-2 shadow-[0_28px_60px_rgba(23,22,20,0.09)]">
                <img
                  src={assetPath("/images/editorial/editorial-hero.jpg")}
                  alt="Minimalist alabaster architectural wall with sunlit geometric shadows"
                  fetchPriority="high"
                  className="aspect-[3/4] w-full portal-arch object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                <span>STUDY 01 / LIGHT</span>
                <span>{t(siteConfig.contact.city)}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Atelier Strip (Zero portfolio images) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative z-10 border-t border-brand-ink/10 bg-brand-paper/55 backdrop-blur-[2px]"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
          <span>
            {locale === "ar"
              ? "التشطيبات • الموقع العام • اللاندسكيب • الحلول الذكية"
              : "INTERIORS · SITE WORKS · LANDSCAPING · SMART SYSTEMS"}
          </span>
          <Link
            href="/archive/"
            className="ink-link gap-1.5 text-brand-ink hover:text-brand-bronze"
          >
            <span>
              {locale === "ar" ? "الأرشيف الخاص (15)" : "Private Archive (15)"}
            </span>
            <ArrowUpRight
              className={`h-3 w-3 ${isRTL ? "-scale-x-100" : ""}`}
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
