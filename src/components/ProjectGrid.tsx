"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Building2, CheckSquare } from "lucide-react";
import {
  projects,
  subcontractingProjects,
  type ProjectCategoryType,
} from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectCard } from "./ProjectCard";
import { assetPath } from "@/lib/assetPath";

type FilterValue = "all" | ProjectCategoryType;

export function ProjectGrid() {
  const { t, locale, isRTL } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");

  const tabs: { value: FilterValue; label: string; count: number }[] = [
    {
      value: "all",
      label: t(siteConfig.ui.filterAll),
      count: projects.length,
    },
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

  return (
    <>
      {/* ===================================================================
       * FILTERABLE FEATURED PROJECTS GRID (Light Gallery Aesthetic)
       * =================================================================== */}
      <section
        id="projects"
        className="relative overflow-hidden bg-brand-canvas border-b border-brand-line arch-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="border-t border-black pt-6 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-[4px] bg-brand-white border border-brand-line px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black">
                {t(siteConfig.ui.featuredEyebrow)}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tightDisplay text-black">
                {t(siteConfig.ui.featuredHeading)}
              </h2>
            </div>

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-brand-muted">
              {t(siteConfig.ui.featuredSub)}
            </p>
          </div>

          {/* Crisp Structure-style Pill Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="mb-10 flex flex-wrap gap-2"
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
                  className={`inline-flex items-center gap-2 rounded-[3px] border px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-black/15 hover:bg-black hover:text-white hover:border-black"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                      active
                        ? "bg-brand-gold text-black"
                        : "bg-brand-canvas text-black"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
       * DEDICATED SUBCONTRACTING WORKS LEDGER (All 7 with Full Scopes)
       * =================================================================== */}
      <section
        id="subcontracting"
        className="relative overflow-hidden bg-brand-white border-b border-brand-line arch-grid-bg"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="border-t border-black pt-6 pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div>
              <span className="inline-block rounded-[4px] bg-brand-goldSoft px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black">
                {t(siteConfig.ui.subcontractingEyebrow)}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-tightDisplay text-black">
                {t(siteConfig.ui.subcontractingHeading)}
              </h2>
            </div>

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-brand-muted">
              {t(siteConfig.ui.subcontractingSub)}
            </p>
          </motion.div>

          <div className="divide-y divide-brand-line border-t border-b border-brand-line">
            {subcontractingProjects.map((item, idx) => (
              <motion.article
                key={item.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-10 lg:py-12 items-start"
              >
                <div className="lg:col-span-5">
                  <Link
                    href={`/projects/${item.slug}/`}
                    className="group relative block overflow-hidden rounded-[4px] border border-brand-line bg-brand-canvas p-1.5"
                  >
                    <div className="relative overflow-hidden rounded-[2px]">
                      <img
                        src={assetPath(item.coverImage)}
                        alt={t(item.title)}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-2.5 start-2.5 rounded-[3px] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-black">
                        0{idx + 1}
                      </span>
                    </div>
                  </Link>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-brand-muted">
                    <span className="text-black font-medium">{t(item.location)}</span>
                    <span>/</span>
                    <span>{t(item.tag)}</span>
                    <span>/</span>
                    <span>
                      {item.images.length} {t(siteConfig.ui.photosCount)}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-black">
                    <Link
                      href={`/projects/${item.slug}/`}
                      className="hover:text-brand-goldDark transition-colors"
                    >
                      {t(item.title)}
                    </Link>
                  </h3>

                  {item.generalContractor && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-[3px] border border-brand-line bg-brand-canvas px-3 py-1.5 font-mono text-[11px] text-black">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-brand-goldDark" />
                      <span className="text-brand-muted uppercase">
                        {t(siteConfig.ui.generalContractor)}:
                      </span>
                      <span className="font-medium">{t(item.generalContractor)}</span>
                    </div>
                  )}

                  {item.scope && (
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {item.scope.map((group, gIdx) => (
                        <div
                          key={gIdx}
                          className={
                            item.scope!.length === 1 ? "sm:col-span-2" : ""
                          }
                        >
                          {group.heading && (
                            <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-black border-b border-brand-line pb-1.5">
                              {t(group.heading)}
                            </p>
                          )}
                          <ul className="space-y-2">
                            {group.items[locale].map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                              >
                                <CheckSquare
                                  className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-goldDark"
                                  strokeWidth={2}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.scopeNote && (
                    <p className="mt-4 text-xs font-medium italic text-black/75">
                      {t(item.scopeNote)}
                    </p>
                  )}

                  <div className="mt-6">
                    <Link
                      href={`/projects/${item.slug}/`}
                      className="group inline-flex items-stretch rounded-[3px] border border-black bg-white text-black font-mono text-[11px] uppercase tracking-[0.08em] transition-colors hover:bg-black hover:text-white"
                    >
                      <span className="flex items-center px-4 py-2.5">
                        {t(siteConfig.ui.projectGallery)} ({item.images.length})
                      </span>
                      <span className="flex w-9 items-center justify-center border-s border-black/15 group-hover:border-white/25">
                        <ArrowUpRight
                          className={`h-4 w-4 arrow-nudge ${
                            isRTL ? "-scale-x-100" : ""
                          }`}
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
