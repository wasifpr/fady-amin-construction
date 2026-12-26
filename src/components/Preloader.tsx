"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Pure Luxury 2D Vector Compass & Arch Self-Drawing Preloader:
 * ZERO portfolio photos — pure warm limestone canvas, animated SVG geometry,
 * sculptural serif wordmark, and seamless curtain wipe.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);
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
    const totalMs = 1750;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / totalMs);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const end = setTimeout(() => {
      setDone(true);
      document.documentElement.style.overflow = "";
      onComplete?.();
    }, 1850);

    return () => {
      cancelAnimationFrame(rafId);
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
          key="luxury-preloader"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-brand-canvas text-brand-ink p-6 sm:p-10 overflow-hidden"
          aria-label="Loading Fady Amin"
        >
          {/* Drafting crosshairs */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-1/2 inset-x-0 h-px bg-brand-ink/10 origin-left"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-brand-ink/10 origin-top"
          />

          <div className="relative z-10 flex w-full max-w-[1440px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-brand-muted">
            <span>{t(siteConfig.contact.city)}</span>
            <button
              type="button"
              onClick={skip}
              className="ink-link text-brand-ink hover:text-brand-bronze"
            >
              Skip
            </button>
          </div>

          {/* Center 2D Self-Drawing Architectural Arch & Compass */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            <svg
              viewBox="0 0 120 140"
              className="h-36 w-32 sm:h-44 sm:w-36 text-brand-ink"
              fill="none"
            >
              {/* Outer arch */}
              <motion.path
                d="M16 128 V58 A44 44 0 0 1 104 58 V128"
                stroke="#171614"
                strokeWidth="1.2"
                strokeDasharray="280"
                initial={{ strokeDashoffset: 280 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner antique-bronze arch */}
              <motion.path
                d="M32 128 V62 A28 28 0 0 1 88 62 V128"
                stroke="#9E834E"
                strokeWidth="1.2"
                strokeDasharray="220"
                initial={{ strokeDashoffset: 220 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {/* Sun compass circle */}
              <motion.circle
                cx="60"
                cy="58"
                r="10"
                stroke="#9E834E"
                strokeWidth="1"
                strokeDasharray="64"
                initial={{ strokeDashoffset: 64 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
              />
              {/* Foundation baseline */}
              <motion.line
                x1="8"
                y1="128"
                x2="112"
                y2="128"
                stroke="#171614"
                strokeWidth="1.4"
                strokeDasharray="104"
                initial={{ strokeDashoffset: 104 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
            </svg>

            <div className="overflow-hidden text-center">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em] text-brand-ink"
              >
                {t(siteConfig.brand.name)}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-brand-bronze"
              >
                {t(siteConfig.brand.tagline)}
              </motion.p>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-[1440px] space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
              <span>ATELIER EDITION</span>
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
