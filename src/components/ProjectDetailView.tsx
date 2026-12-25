"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  MapPin,
  MessageCircle,
  Tag,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import { ContactBanner } from "./ContactBanner";
import { assetPath } from "@/lib/assetPath";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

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
      {/* Project Hero Banner */}
      <section className="relative overflow-hidden bg-brand-ink text-white">
        <div className="relative min-h-[52vh] sm:min-h-[58vh] flex items-end">
          <motion.img
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            src={assetPath(project.coverImage)}
            alt={t(project.title)}
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pb-16">
            <Link
              href="/#projects"
              className="mb-6 inline-flex items-center gap-2 rounded-[3px] bg-white px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-black transition-colors hover:bg-black hover:text-white"
            >
              {isRTL ? (
                <ArrowRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowLeft className="h-3.5 w-3.5" />
              )}
              <span>{t(siteConfig.ui.backToProjects)}</span>
            </Link>

            <p className="mb-3">
              <span className="inline-block rounded-[3px] bg-brand-gold px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-black">
                {project.type === "subcontracting"
                  ? t(siteConfig.ui.subcontractingEyebrow)
                  : t(siteConfig.ui.filterResidential)}
              </span>
            </p>

            <h1 className="max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tightDisplay text-white">
              {t(project.detailHeading)}
            </h1>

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
              className="mt-6 inline-flex items-center gap-2 rounded-[3px] bg-brand-gold px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-black transition-colors hover:bg-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t(siteConfig.whatsappBuilder.askSimilarProject)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Metadata Strip & Scope of Work */}
      <section className="bg-brand-white border-b border-brand-line arch-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-s border-brand-line">
            <div className="border-e border-b border-brand-line p-6">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                <MapPin className="h-3.5 w-3.5 text-brand-goldDark" />
                {t(siteConfig.ui.location)}
              </p>
              <p className="mt-2 font-display text-base font-medium text-black">
                {t(project.location)}
              </p>
            </div>

            <div className="border-e border-b border-brand-line p-6">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                <Tag className="h-3.5 w-3.5 text-brand-goldDark" />
                {t(siteConfig.ui.category)}
              </p>
              <p className="mt-2 font-display text-base font-medium text-black">
                {t(project.tag)}
              </p>
            </div>

            <div className="border-e border-b border-brand-line p-6">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                <Images className="h-3.5 w-3.5 text-brand-goldDark" />
                {t(siteConfig.ui.projectGallery)}
              </p>
              <p className="mt-2 font-display text-base font-medium text-black">
                {project.images.length} {t(siteConfig.ui.photosCount)}
              </p>
            </div>

            <div className="border-e border-b border-brand-line p-6 bg-brand-canvas/60">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                <Building2 className="h-3.5 w-3.5 text-brand-goldDark" />
                {project.generalContractor
                  ? t(siteConfig.ui.generalContractor)
                  : t(siteConfig.brand.name)}
              </p>
              <p className="mt-2 font-display text-base font-medium text-black">
                {project.generalContractor
                  ? t(project.generalContractor)
                  : t(siteConfig.brand.tagline)}
              </p>
            </div>
          </div>

          {project.scope && project.scope.length > 0 && (
            <div className="py-12 lg:py-16">
              <span className="inline-block rounded-[4px] bg-brand-canvas border border-brand-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-black">
                {t(siteConfig.ui.scopeOfWork)}
              </span>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.scope.map((group, gIdx) => (
                  <div
                    key={gIdx}
                    className={`rounded-[4px] border border-brand-line bg-brand-canvas p-7 ${
                      project.scope!.length === 1 ? "md:col-span-2" : ""
                    }`}
                  >
                    {group.heading && (
                      <h2 className="pb-3 mb-4 border-b border-black font-display text-lg font-medium text-black">
                        {t(group.heading)}
                      </h2>
                    )}
                    <ul className="space-y-3">
                      {group.items[locale].map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-black/85"
                        >
                          <CheckSquare
                            className="mt-1 h-4 w-4 shrink-0 text-brand-goldDark"
                            strokeWidth={2}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {project.scopeNote && (
                <p className="mt-4 text-sm italic text-brand-muted">
                  {t(project.scopeNote)}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Complete Photo Gallery */}
      <section className="bg-brand-canvas border-b border-brand-line py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10 border-t border-black pt-6">
            <div>
              <span className="inline-block rounded-[4px] bg-brand-white border border-brand-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-black">
                {t(siteConfig.ui.projectGallery)}
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-medium tracking-tightDisplay text-black">
                {t(project.title)}
              </h2>
            </div>

            <span className="rounded-[3px] border border-black/15 bg-white px-3 py-1.5 font-mono text-xs text-black">
              {project.images.length} {t(siteConfig.ui.photosCount)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {project.images.map((src, idx) => (
              <motion.button
                key={src}
                type="button"
                onClick={() => openLightbox(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min((idx % 6) * 0.04, 0.2),
                }}
                className={`group relative overflow-hidden rounded-[4px] border border-brand-line bg-white p-1.5 focus:outline-none focus:ring-2 focus:ring-brand-gold ${
                  idx === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-brand-stone">
                  <img
                    src={assetPath(src)}
                    alt={`${t(project.title)} — ${idx + 1}`}
                    loading={idx < 3 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 start-2.5 rounded-[2px] bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                    {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(project.images.length).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-2.5 end-2.5 flex h-8 w-8 items-center justify-center rounded-[2px] bg-white text-black opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Project Bar */}
      <section className="bg-brand-white border-b border-brand-line">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-brand-line">
          <Link
            href={`/projects/${prevProject.slug}/`}
            className="group flex items-center gap-5 p-8 sm:p-10 hover:bg-brand-canvas transition-colors"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-black/20 bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
              {isRTL ? (
                <ArrowRight className="h-4 w-4" />
              ) : (
                <ArrowLeft className="h-4 w-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted">
                {t(siteConfig.ui.previousProject)}
              </p>
              <p className="mt-1 font-display text-lg font-medium truncate text-black">
                {t(prevProject.title)}
              </p>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}/`}
            className="group flex items-center justify-end gap-5 p-8 sm:p-10 text-end hover:bg-brand-canvas transition-colors"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted">
                {t(siteConfig.ui.nextProject)}
              </p>
              <p className="mt-1 font-display text-lg font-medium truncate text-black">
                {t(nextProject.title)}
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-black/20 bg-white text-black transition-colors group-hover:bg-black group-hover:text-white">
              {isRTL ? (
                <ArrowLeft className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </div>
          </Link>
        </div>
      </section>

      <ContactBanner />

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 inset-x-0 flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10"
            >
              <span className="font-mono text-xs tracking-widest text-brand-gold">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(project.images.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:block font-mono text-xs uppercase tracking-widest text-white/80">
                {t(project.title)}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/25 text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute start-3 sm:start-6 z-10 flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/25 bg-black/70 text-white hover:bg-white hover:text-black transition-colors"
            >
              {isRTL ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={assetPath(project.images[lightboxIndex])}
              alt={`${t(project.title)} — ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-[88vw] object-contain border border-white/15 bg-black"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute end-3 sm:end-6 z-10 flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/25 bg-black/70 text-white hover:bg-white hover:text-black transition-colors"
            >
              {isRTL ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
