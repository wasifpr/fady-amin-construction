"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  aspectClass?: string;
}

/**
 * Frameless Architectural Monograph Plate:
 * Zero boxed card borders, zero badge clutter — pure photography, index numeral,
 * serene metadata line, and italic serif hover shift.
 */
export function ProjectCard({
  project,
  index,
  aspectClass = "aspect-[4/3]",
}: ProjectCardProps) {
  const { t, isRTL } = useLanguage();

  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group block focus:outline-none"
    >
      <div
        className={`relative w-full overflow-hidden bg-brand-stone ${aspectClass}`}
      >
        <img
          src={assetPath(project.coverImage)}
          alt={t(project.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-t border-white/12 pt-3.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9A95]">
            {typeof index === "number" && (
              <span className="text-[#C9A962]">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span>{t(project.location)}</span>
            <span className="text-white/25">/</span>
            <span>
              {project.type === "subcontracting"
                ? t(siteConfig.ui.filterSubcontracting)
                : t(siteConfig.ui.filterResidential)}
            </span>
          </div>

          <h3 className="mt-1.5 font-serif text-xl sm:text-[24px] font-light leading-snug text-[#F5F3EE] transition-colors group-hover:text-[#C9A962]">
            {t(project.title)}
          </h3>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
          <ArrowUpRight
            className={`h-4 w-4 text-[#9A9A95] transition-all duration-300 group-hover:text-[#C9A962] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isRTL ? "-scale-x-100" : ""
            }`}
            strokeWidth={1.35}
          />
          <span className="font-mono text-[10px] text-[#9A9A95]">
            {project.images.length}p
          </span>
        </div>
      </div>
    </Link>
  );
}
