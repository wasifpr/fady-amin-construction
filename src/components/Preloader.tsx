"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

/**
 * Opening Curtain Preloader inspired by structureengineering.com.au:
 *  1. Crisp white canvas with giant architectural FA monogram behind.
 *  2. Compact centered stack of Fady Amin project images (scale 0.34).
 *  3. Each project photo swiftly slides downward (`cubic-bezier(0.76,0,0.24,1)`),
 *     revealing the next project while the frame scales up to fullscreen (scale 1).
 *  4. Fades out smoothly to unveil the live Hero & staggered block-heading title.
 */
const PRELOADER_IMAGES = [
  "/images/subcontracting/artoc-auto-club-mokattam/main.webp",
  "/images/projects/sheikh-zayed-residence/main-optimized.webp",
  "/images/subcontracting/zed-east-fifth-settlement/main.webp",
  "/images/projects/complete-interior-design/main.webp",
  "/images/hero/hero-optimized.webp",
];

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<"compact" | "playing" | "done">("compact");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      onComplete?.();
      return;
    }

    document.documentElement.style.overflow = "hidden";

    // Subtle progress tick
    const start = performance.now();
    const totalMs = 2150;
    let rafId = 0;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / totalMs) * 100));
      setProgress(pct);
      if (pct < 100) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Phase 1 -> 2: Start curtain slide sequence & expand frame to fullscreen
    const playTimer = setTimeout(() => {
      setPhase("playing");
    }, 320);

    // Phase 2 -> Done: Fade out preloader and reveal hero
    const doneTimer = setTimeout(() => {
      setPhase("done");
      document.documentElement.style.overflow = "";
      onComplete?.();
    }, 2250);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(playTimer);
      clearTimeout(doneTimer);
      document.documentElement.style.overflow = "";
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase("done");
    document.documentElement.style.overflow = "";
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-white overflow-hidden"
          aria-label="Loading Fady Amin Construction"
        >
          {/* Giant subtle architectural FA watermark behind photo stack */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center"
          >
            <span className="font-sans text-[42vw] sm:text-[36vw] font-bold leading-none tracking-[-0.06em] text-brand-canvas">
              FA
            </span>
          </div>

          {/* Top Bar: Minimal mono label & percentage counter */}
          <div className="absolute top-0 inset-x-0 flex items-center justify-between px-5 sm:px-8 py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-black z-20">
            <span className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              <span>{t(siteConfig.brand.name)}</span>
            </span>
            <div className="flex items-center gap-4">
              <span className="tabular-nums font-semibold">
                {String(progress).padStart(3, "0")}%
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="border border-brand-black/25 rounded-[3px] px-2.5 py-1 text-[10px] hover:bg-brand-black hover:text-brand-white transition-colors"
              >
                SKIP
              </button>
            </div>
          </div>

          {/* Bottom thin architectural progress bar */}
          <div className="absolute bottom-0 inset-x-0 h-[3px] bg-brand-stone z-20">
            <div
              className="h-full bg-brand-black transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Centered Scaling Photo Stack (exact Structure Engineering motion) */}
          <motion.div
            initial={{ scale: 0.34, borderRadius: "10px" }}
            animate={
              phase === "playing"
                ? { scale: 1, borderRadius: "0px" }
                : { scale: 0.34, borderRadius: "10px" }
            }
            transition={{
              duration: 1.35,
              delay: 0.25,
              ease: [0.66, 0, 0.34, 1],
            }}
            className="relative h-full w-full overflow-hidden bg-brand-black shadow-2xl"
          >
            {PRELOADER_IMAGES.map((src, idx) => {
              const isTop = idx < PRELOADER_IMAGES.length - 1;
              const zIndex = PRELOADER_IMAGES.length - idx;
              return (
                <div
                  key={src}
                  style={{
                    zIndex,
                    animationDelay: `${idx * 0.28 + 0.08}s`,
                  }}
                  className={`absolute inset-0 h-full w-full overflow-hidden bg-brand-black ${
                    phase === "playing" && isTop ? "preloader-slide-anim" : ""
                  }`}
                >
                  <img
                    src={assetPath(src)}
                    alt=""
                    className="h-full w-full object-cover object-center"
                    fetchPriority={idx === 0 || idx === PRELOADER_IMAGES.length - 1 ? "high" : "auto"}
                  />
                  {/* Soft architectural darkening layer fading in as stack opens */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent transition-opacity duration-500 ${
                      phase === "playing" ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              );
            })}
          </motion.div>

          {/* Bottom-left subtle caption while compact */}
          {phase === "compact" && (
            <div className="absolute bottom-6 start-5 sm:start-8 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted z-20">
              {t(siteConfig.brand.tagline)} — {t(siteConfig.contact.city)}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
