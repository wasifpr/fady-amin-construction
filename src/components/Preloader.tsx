"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

const CURTAIN_FRAMES = [
  "/images/subcontracting/artoc-auto-club-mokattam/main.webp",
  "/images/projects/complete-interior-design/main.webp",
  "/images/hero/hero-optimized.webp",
];

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Architectural Drafting Opening Curtain:
 * Luminous warm limestone (#F4F1EA) canvas with ultra-thin blueprint crosshairs,
 * a slender centered arch portal cycling 3 monograph plates, and a rising serif
 * wordmark reveal — minimal, serene, unmistakable.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const totalMs = 1950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / totalMs);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const f1 = setTimeout(() => setFrameIdx(1), 580);
    const f2 = setTimeout(() => setFrameIdx(2), 1160);
    const end = setTimeout(() => {
      setDone(true);
      document.documentElement.style.overflow = "";
      onComplete?.();
    }, 2050);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(f1);
      clearTimeout(f2);
      clearTimeout(end);
      document.documentElement.style.overflow = "";
    };
  }, [onComplete]);

  const skip = () => {
    setDone(true);
    document.documentElement.style.overflow = "";
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="atelier-preloader"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-brand-canvas text-brand-ink p-6 sm:p-10 overflow-hidden"
          aria-label="Loading Fady Amin"
        >
          {/* Animated blueprint crosshair drafting lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 inset-x-0 h-px bg-brand-ink/10 origin-left"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-brand-ink/10 origin-top"
          />

          {/* Top drafting bar */}
          <div className="relative z-10 flex w-full max-w-[1440px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted">
            <span>{t(siteConfig.contact.city)}</span>
            <button
              type="button"
              onClick={skip}
              className="ink-link text-brand-ink hover:text-brand-bronze transition-colors"
            >
              Skip
            </button>
          </div>

          {/* Centerpiece: Slender Arch Portal + Sculpted Serif Wordmark */}
          <div className="relative z-10 flex flex-col items-center gap-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-48 w-36 sm:h-60 sm:w-44 overflow-hidden portal-arch border border-brand-ink/15 bg-brand-stone"
            >
              {CURTAIN_FRAMES.map((src, i) => (
                <motion.img
                  key={src}
                  src={assetPath(src)}
                  alt=""
                  initial={false}
                  animate={{
                    opacity: frameIdx === i ? 1 : 0,
                    scale: frameIdx === i ? 1 : 1.08,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ))}
            </motion.div>

            <div className="overflow-hidden text-center">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em] text-brand-ink"
              >
                {t(siteConfig.brand.name)}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-brand-bronze"
              >
                {t(siteConfig.brand.tagline)}
              </motion.p>
            </div>
          </div>

          {/* Bottom hairline elevation counter */}
          <div className="relative z-10 w-full max-w-[1440px] space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
              <span>EST. CAIRO</span>
              <span className="tabular-nums text-brand-ink">
                {String(progress).padStart(3, "0")} %
              </span>
            </div>
            <div className="h-px w-full bg-brand-ink/10 overflow-hidden">
              <div
                className="h-full bg-brand-bronze transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
