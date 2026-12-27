"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { assetPath } from "@/lib/assetPath";
import { ContactBanner } from "./ContactBanner";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

/**
 * Architectural Monograph Project Page:
 * Bright limestone header, sculpted Cormorant Garamond title, hairline metadata bar,
 * clean Scope of Work ledger, asymmetric photographic plate rhythm, minimal lightbox,
 * and calm previous/next project navigation.
 */
export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const { t, locale, isRTL } = useLanguage();
  const { openBuilder } = useWhatsApp();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null
        ? null
        : (curr - 1 + project.images.length) % project.images.length
    );
  }, [project.images.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % project.images.length
    );
  }, [project.images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") isRTL ? showPrev() : showNext();
      if (e.key === "ArrowLeft") isRTL ? showNext() : showPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext, isRTL]);

  return (
    <>
      {/* Luminous Limestone Monograph Header */}
      <section className="relative bg-brand-canvas text-brand-ink atelier-rails border-b border-brand-ink/10 pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/archive/"
            className="ink-link gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted hover:text-brand-ink mb-10"
          >
            {isRTL ? (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{t(siteConfig.ui.backToProjects)}</span>
          </Link>

          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
            {project.type === "subcontracting"
              ? t(siteConfig.ui.subcontractingEyebrow)
              : t(siteConfig.ui.filterResidential)}{" "}
            — {t(project.location)}
          </p>

          <h1 className="mt-4 max-w-5xl font-serif text-[clamp(2.5rem,6vw,5.4rem)] font-light leading-[1.0] tracking-[-0.025em] text-brand-ink">
            {t(project.detailHeading)}
          </h1>

          {/* Hairline Metadata Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-brand-ink/15 pt-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                {t(siteConfig.ui.location)}
              </p>
              <p className="mt-2 font-serif text-xl text-brand-ink">
                {t(project.location)}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                {t(siteConfig.ui.category)}
              </p>
              <p className="mt-2 font-serif text-xl text-brand-ink">
                {t(project.tag)}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                {project.generalContractor
                  ? t(siteConfig.ui.generalContractor)
                  : t(siteConfig.ui.projectGallery)}
              </p>
              <p className="mt-2 font-serif text-xl text-brand-ink">
                {project.generalContractor
                  ? t(project.generalContractor)
                  : `${project.images.length} ${t(siteConfig.ui.photosCount)}`}
              </p>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() =>
                  openBuilder({
                    preselectServiceIds:
                      project.type === "subcontracting"
                        ? ["subcontracting"]
                        : ["interior-finishing"],
                    prefillNote:
                      locale === "ar"
                        ? `بخصوص مشروع مشابه لـ: ${t(project.title)} (${t(project.location)})`
                        : `Regarding a project similar to: ${t(project.title)} (${t(project.location)})`,
                  })
                }
                className="group inline-flex items-center gap-2 rounded-full bg-[#C9A962] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#F5F3EE]"
              >
                <span>{t(siteConfig.whatsappBuilder.askSimilarProject)}</span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 ${isRTL ? "-scale-x-100" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Hero Monograph Plate */}
      <section className="bg-brand-paper border-b border-brand-ink/10 py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="group block w-full overflow-hidden bg-brand-stone focus:outline-none"
          >
            <motion.img
              initial={{ scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              src={assetPath(project.coverImage)}
              alt={t(project.title)}
              fetchPriority="high"
              className="aspect-[16/9] max-h-[76vh] w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.02]"
            />
          </button>
        </div>
      </section>

      {/* Scope of Work Ledger (when present) */}
      {project.scope && project.scope.length > 0 && (
        <section className="bg-brand-canvas border-b border-brand-ink/10 atelier-rails py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze mb-10">
              {t(siteConfig.ui.scopeOfWork)}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {project.scope.map((group, gIdx) => (
                <div
                  key={gIdx}
                  className={project.scope!.length === 1 ? "md:col-span-2" : ""}
                >
                  {group.heading && (
                    <h2 className="border-b border-brand-ink/20 pb-3 mb-5 font-serif text-2xl sm:text-3xl font-light text-brand-ink">
                      {t(group.heading)}
                    </h2>
                  )}
                  <ul className="space-y-3 text-sm sm:text-[15px] leading-[1.8] text-brand-ink/85">
                    {group.items[locale].map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bronze" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {project.scopeNote && (
              <p className="mt-8 font-serif italic text-sm text-brand-muted">
                {t(project.scopeNote)}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Asymmetric Photo Plate Gallery */}
      <section className="bg-brand-paper border-b border-brand-ink/10 py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex items-baseline justify-between border-b border-brand-ink/15 pb-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-ink">
              {t(siteConfig.ui.projectGallery)}
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
              {String(project.images.length).padStart(2, "0")}{" "}
              {t(siteConfig.ui.photosCount)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {project.images.map((src, idx) => {
              const slot = idx % 5;
              const span =
                slot === 0
                  ? "md:col-span-12"
                  : slot === 1 || slot === 2
                  ? "md:col-span-6"
                  : slot === 3
                  ? "md:col-span-7"
                  : "md:col-span-5";
              const aspect =
                slot === 0
                  ? "aspect-[16/9]"
                  : slot === 4
                  ? "aspect-[4/5]"
                  : "aspect-[4/3]";
              return (
                <motion.button
                  key={src}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.55 }}
                  className={`group block text-start focus:outline-none ${span}`}
                >
                  <div className={`overflow-hidden bg-brand-stone ${aspect}`}>
                    <img
                      src={assetPath(src)}
                      alt={`${t(project.title)} — ${idx + 1}`}
                      loading={idx < 2 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-brand-muted">
                    <span>FIG. {String(idx + 1).padStart(2, "0")}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-bronze">
                      ENLARGE ↗
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous / Next Monograph Navigation */}
      <section className="bg-brand-canvas border-b border-brand-ink/10">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-brand-ink/12">
          <Link
            href={`/projects/${prevProject.slug}/`}
            className="group flex items-center gap-6 px-5 sm:px-8 lg:px-12 py-12 hover:bg-brand-stone/50 transition-colors"
          >
            {isRTL ? (
              <ArrowRight className="h-5 w-5 shrink-0 text-brand-bronze" strokeWidth={1.3} />
            ) : (
              <ArrowLeft className="h-5 w-5 shrink-0 text-brand-bronze" strokeWidth={1.3} />
            )}
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                {t(siteConfig.ui.previousProject)}
              </p>
              <p className="mt-1 font-serif text-2xl sm:text-3xl font-light truncate text-brand-ink group-hover:italic">
                {t(prevProject.title)}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}/`}
            className="group flex items-center justify-end gap-6 px-5 sm:px-8 lg:px-12 py-12 text-end hover:bg-brand-stone/50 transition-colors"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                {t(siteConfig.ui.nextProject)}
              </p>
              <p className="mt-1 font-serif text-2xl sm:text-3xl font-light truncate text-brand-ink group-hover:italic">
                {t(nextProject.title)}
              </p>
            </div>
            {isRTL ? (
              <ArrowLeft className="h-5 w-5 shrink-0 text-brand-bronze" strokeWidth={1.3} />
            ) : (
              <ArrowRight className="h-5 w-5 shrink-0 text-brand-bronze" strokeWidth={1.3} />
            )}
          </Link>
        </div>
      </section>

      <ContactBanner />

      {/* Minimal Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0A]/96 p-4 sm:p-10 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 inset-x-0 flex items-center justify-between px-6 py-5 border-b border-white/12 text-[#F5F3EE]"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#C9A962]">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(project.images.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:block font-serif text-lg font-light text-[#F5F3EE]">
                {t(project.title)}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-[#F5F3EE] hover:border-[#C9A962] hover:bg-[#C9A962] hover:text-[#0A0A0A] transition-colors"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute start-4 sm:start-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#F5F3EE] hover:border-[#C9A962] hover:bg-[#C9A962] hover:text-[#0A0A0A] transition-colors"
            >
              {isRTL ? (
                <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
              )}
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={assetPath(project.images[lightboxIndex])}
              alt={`${t(project.title)} — ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-[86vw] object-contain"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute end-4 sm:end-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#F5F3EE] hover:border-[#C9A962] hover:bg-[#C9A962] hover:text-[#0A0A0A] transition-colors"
            >
              {isRTL ? (
                <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
