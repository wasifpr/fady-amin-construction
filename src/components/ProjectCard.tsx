"use client";

import Link from "next/link";
import { ArrowUpRight, Images, Building2 } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

interface ProjectCardProps {
  project: ProjectItem;
  showScopePreview?: boolean;
}

export function ProjectCard({
  project,
  showScopePreview = false,
}: ProjectCardProps) {
  const { t, locale, isRTL } = useLanguage();

  const firstScopeBullets = project.scope?.[0]?.items[locale].slice(0, 2) ?? [];

  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group flex flex-col h-full rounded-[4px] bg-brand-white border border-brand-line p-2 transition-all duration-300 hover:bg-brand-black hover:text-brand-white hover:border-brand-black"
    >
      {/* Visual Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-brand-stone">
        <img
          src={assetPath(project.coverImage)}
          alt={t(project.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Category Mono Label Chip */}
        <div className="absolute top-2.5 start-2.5">
          <span className="inline-block rounded-[3px] bg-brand-white px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-black">
            {project.type === "subcontracting"
              ? t(siteConfig.ui.filterSubcontracting)
              : t(siteConfig.ui.filterResidential)}
          </span>
        </div>

        {/* Photo Count Chip */}
        <div className="absolute top-2.5 end-2.5 inline-flex items-center gap-1 rounded-[3px] bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
          <Images className="h-3 w-3 text-brand-gold" />
          <span>{project.images.length}</span>
        </div>
      </div>

      {/* Metadata Body */}
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-brand-muted group-hover:text-brand-gold transition-colors">
          <span>{t(project.location)}</span>
          <span className="mx-1.5">/</span>
          <span>{t(project.tag)}</span>
        </p>

        <h3 className="mt-2 font-display text-lg sm:text-xl font-medium leading-snug tracking-tight text-black group-hover:text-white transition-colors">
          {t(project.title)}
        </h3>

        {project.generalContractor && (
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-brand-muted group-hover:text-white/75 transition-colors">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-brand-goldDark group-hover:text-brand-gold" />
            <span className="truncate">{t(project.generalContractor)}</span>
          </p>
        )}

        {showScopePreview && firstScopeBullets.length > 0 && (
          <ul className="mt-3 space-y-1.5 border-t border-black/10 group-hover:border-white/15 pt-3 text-xs text-brand-muted group-hover:text-white/75">
            {firstScopeBullets.map((item, i) => (
              <li key={i} className="flex items-start gap-2 line-clamp-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-brand-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Bottom Split Footer Row */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-black/10 group-hover:border-white/15 mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-black group-hover:text-white transition-colors">
          <span>{t(siteConfig.ui.viewProject)}</span>
          <ArrowUpRight
            className={`h-4 w-4 arrow-nudge ${isRTL ? "-scale-x-100" : ""}`}
            strokeWidth={1.75}
          />
        </div>
      </div>
    </Link>
  );
}
