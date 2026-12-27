"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import {
  projects,
  subcontractingProjects,
  type ProjectCategoryType,
  type ProjectItem,
} from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";
import { ProjectCard } from "./ProjectCard";

type FilterValue = "all" | ProjectCategoryType;
type ViewMode = "gallery" | "index";

/**
 * Editorial Portfolio Showcase:
 *  - Mode 1: Asymmetric "Gallery" monograph spreads (varying proportions & offsets)
 *  - Mode 2: Interactive "Index" ledger with a floating magnetic hover photograph!
 *  - Plus: Minimal expandable Subcontracting Accordion Ledger with full Scopes of Work.
 */
export function ProjectGrid() {
  const { t, locale, isRTL } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [view, setView] = useState<ViewMode>("gallery");
  const [openSubSlug, setOpenSubSlug] = useState<string | null>(
    subcontractingProjects[0]?.slug ?? null
  );

  // Floating magnetic preview state for Index view
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const listWrapRef = useRef<HTMLDivElement | null>(null);

  const tabs: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: t(siteConfig.ui.filterAll), count: projects.length },
    {
      value: "subcontracting",
      label: t(siteConfig.ui.filterSubcontracting),
      count: subcontractingProjects.length,
    },
    {
      value: "residential",
      label: t(siteConfig.ui.filterResidential),
      count: projects.filter((p) => p.type === "residential").length,
    },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  // Asymmetric editorial layout pattern cycling every 6 plates
  const getLayoutClasses = (i: number) => {
    const slot = i % 6;
    if (slot === 0) return { span: "md:col-span-7", aspect: "aspect-[16/10]" };
    if (slot === 1)
      return { span: "md:col-span-5 md:mt-14", aspect: "aspect-[4/5]" };
    if (slot === 2) return { span: "md:col-span-5", aspect: "aspect-[4/5]" };
    if (slot === 3)
      return { span: "md:col-span-7 md:mt-10", aspect: "aspect-[16/10]" };
    if (slot === 4) return { span: "md:col-span-6", aspect: "aspect-[4/3]" };
    return { span: "md:col-span-6 md:mt-16", aspect: "aspect-[4/3]" };
  };

  return (
    <>
      {/* ===================================================================
       * SELECTED WORKS — ASYMMETRIC GALLERY & FLOATING-PREVIEW INDEX
       * =================================================================== */}
      <section
        id="projects"
        className="relative bg-brand-canvas border-b border-brand-ink/10 atelier-rails"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          {/* Editorial Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-brand-ink/15">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
                {t(siteConfig.ui.featuredEyebrow)}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.5rem,5.5vw,4.8rem)] font-light leading-[1.0] tracking-[-0.025em] text-brand-ink">
                {locale === "ar" ? (
                  t(siteConfig.ui.featuredHeading)
                ) : (
                  <>
                    Selected <span className="italic">Works</span>
                  </>
                )}
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-5">
              {/* Minimal Underline Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects"
                className="flex flex-wrap items-center gap-6"
              >
                {tabs.map((tab) => {
                  const active = filter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setFilter(tab.value)}
                      className={`relative pb-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                        active
                          ? "text-brand-ink"
                          : "text-brand-muted hover:text-brand-ink"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <sup className="ms-1 text-[9px] text-brand-bronze">
                        {String(tab.count).padStart(2, "0")}
                      </sup>
                      {active && (
                        <motion.span
                          layoutId="atelierFilterLine"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 36,
                          }}
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-brand-ink"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Minimal Gallery / Index Switch */}
              <div className="inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                <button
                  type="button"
                  onClick={() => setView("gallery")}
                  className={`transition-colors ${
                    view === "gallery"
                      ? "text-brand-ink underline underline-offset-4 decoration-brand-bronze"
                      : "text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  {locale === "ar" ? "عرض الصور" : "Gallery"}
                </button>
                <span className="text-brand-ink/25">/</span>
                <button
                  type="button"
                  onClick={() => setView("index")}
                  className={`transition-colors ${
                    view === "index"
                      ? "text-brand-ink underline underline-offset-4 decoration-brand-bronze"
                      : "text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  {locale === "ar" ? "فهرس الأعمال" : "Index"}
                </button>
              </div>
            </div>
          </div>

          {/* VIEW 1: ASYMMETRIC EDITORIAL GALLERY */}
          {view === "gallery" && (
            <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-16 lg:gap-y-24">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const layout = getLayoutClasses(idx);
                  return (
                    <motion.div
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={layout.span}
                    >
                      <ProjectCard
                        project={project}
                        index={idx}
                        aspectClass={layout.aspect}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* VIEW 2: INTERACTIVE STUDIO INDEX WITH FLOATING CURSOR PREVIEW */}
          {view === "index" && (
            <div
              ref={listWrapRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoveredProject(null)}
              className="relative mt-8 divide-y divide-brand-ink/12 border-b border-brand-ink/12"
            >
              {filteredProjects.map((project, idx) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}/`}
                  onMouseEnter={() => setHoveredProject(project)}
                  className="group grid grid-cols-12 items-center gap-4 py-6 sm:py-7 transition-colors duration-300 hover:bg-brand-paper/70 px-2"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-[11px] text-brand-bronze">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="col-span-8 sm:col-span-5 font-serif text-2xl sm:text-3xl font-light text-brand-ink transition-all duration-300 group-hover:italic group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {t(project.title)}
                  </h3>
                  <span className="hidden sm:block sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted">
                    {t(project.location)}
                  </span>
                  <span className="hidden sm:block sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted">
                    {t(project.tag)}
                  </span>
                  <span className="col-span-2 sm:col-span-1 flex justify-end">
                    <ArrowUpRight
                      className={`h-4 w-4 text-brand-ink/50 transition-all group-hover:text-brand-bronze ${
                        isRTL ? "-scale-x-100" : ""
                      }`}
                      strokeWidth={1.4}
                    />
                  </span>
                </Link>
              ))}

              {/* Floating Magnetic Preview Image (desktop only) */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: cursorPos.x + 28,
                      y: cursorPos.y - 120,
                    }}
                    exit={{ opacity: 0, scale: 0.88 }}
                    transition={{
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.25 },
                      x: { type: "spring", stiffness: 260, damping: 28 },
                      y: { type: "spring", stiffness: 260, damping: 28 },
                    }}
                    className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block h-56 w-72 overflow-hidden border border-white/15 bg-brand-stone shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  >
                    <img
                      src={assetPath(hoveredProject.coverImage)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
       * SUBCONTRACTING LEDGER — Minimal Expandable Monograph Accordion
       * =================================================================== */}
      <section
        id="subcontracting"
        className="relative bg-brand-paper border-b border-brand-ink/10 atelier-rails"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-brand-ink/15 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
                {t(siteConfig.ui.subcontractingEyebrow)}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.8vw,4.2rem)] font-light leading-[1.04] tracking-[-0.025em] text-brand-ink">
                {t(siteConfig.ui.subcontractingHeading)}
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-[15px] leading-[1.8] text-brand-muted lg:text-end">
              {t(siteConfig.ui.subcontractingSub)}
            </p>
          </div>

          <div className="divide-y divide-brand-ink/12 border-b border-brand-ink/12">
            {subcontractingProjects.map((item, idx) => {
              const isOpen = openSubSlug === item.slug;
              return (
                <article key={item.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSubSlug((curr) =>
                        curr === item.slug ? null : item.slug
                      )
                    }
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-12 items-center gap-4 py-7 sm:py-8 text-start transition-colors hover:bg-brand-canvas/60 px-1"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-[11px] text-brand-bronze">
                      0{idx + 1}
                    </span>

                    <div className="col-span-8 sm:col-span-6">
                      <h3
                        className={`font-serif text-2xl sm:text-3xl font-light text-brand-ink transition-all ${
                          isOpen ? "italic text-[#C9A962]" : "group-hover:italic group-hover:text-[#C9A962]"
                        }`}
                      >
                        {t(item.title)}
                      </h3>
                      {item.generalContractor && (
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted sm:hidden">
                          {t(item.generalContractor)}
                        </p>
                      )}
                    </div>

                    <span className="hidden sm:block sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                      {item.generalContractor ? t(item.generalContractor) : "—"}
                    </span>

                    <span className="hidden sm:block sm:col-span-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted text-end">
                      {t(item.location)}
                    </span>

                    <span className="col-span-2 sm:col-span-1 flex justify-end text-brand-ink">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-brand-bronze" strokeWidth={1.4} />
                      ) : (
                        <Plus className="h-4 w-4 text-brand-ink/60 group-hover:text-brand-bronze" strokeWidth={1.4} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 pt-2 sm:ps-[8.3333%]">
                          <div className="lg:col-span-5">
                            <Link
                              href={`/projects/${item.slug}/`}
                              className="group block overflow-hidden bg-brand-stone"
                            >
                              <img
                                src={assetPath(item.coverImage)}
                                alt={t(item.title)}
                                loading="lazy"
                                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </Link>
                          </div>

                          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                            {item.scope && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {item.scope.map((group, gIdx) => (
                                  <div
                                    key={gIdx}
                                    className={
                                      item.scope!.length === 1
                                        ? "sm:col-span-2"
                                        : ""
                                    }
                                  >
                                    {group.heading && (
                                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-bronze border-b border-brand-ink/12 pb-2">
                                        {t(group.heading)}
                                      </p>
                                    )}
                                    <ul className="space-y-2 text-sm leading-relaxed text-brand-ink/80">
                                      {group.items[locale].map((bullet, bIdx) => (
                                        <li key={bIdx} className="flex gap-2.5">
                                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-bronze" />
                                          <span>{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            )}

                            {item.scopeNote && (
                              <p className="font-serif italic text-sm text-brand-muted">
                                {t(item.scopeNote)}
                              </p>
                            )}

                            <div className="pt-2">
                              <Link
                                href={`/projects/${item.slug}/`}
                                className="ink-link gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink hover:text-brand-bronze"
                              >
                                <span>
                                  {t(siteConfig.ui.projectGallery)} ({item.images.length})
                                </span>
                                <ArrowUpRight
                                  className={`h-3.5 w-3.5 ${
                                    isRTL ? "-scale-x-100" : ""
                                  }`}
                                  strokeWidth={1.5}
                                />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
