/**
 * ============================================================================
 * PROJECTS & SUBCONTRACTING — Powered by /content/projects/*.json (Sveltia CMS)
 * ----------------------------------------------------------------------------
 * Non-technical editors add, edit, reorder, or upload photos visually at /admin.
 * Every JSON file in /content/projects/ automatically becomes a card and a
 * dedicated /projects/<slug>/ page on build.
 * ============================================================================
 */

import rawProjects from "./generated/projects.json";
import type { LocalizedText } from "./siteConfig";

export type ProjectCategoryType = "subcontracting" | "residential";

export interface ScopeGroup {
  heading?: LocalizedText;
  items: { en: string[]; ar: string[] };
}

export interface ProjectItem {
  order?: number;
  id: number;
  slug: string;
  type: ProjectCategoryType;
  featured?: boolean;
  title: LocalizedText;
  detailHeading: LocalizedText;
  tag: LocalizedText;
  location: LocalizedText;
  generalContractor?: LocalizedText;
  scope?: ScopeGroup[];
  scopeNote?: LocalizedText;
  coverImage: string;
  images: string[];
}

export const projects: ProjectItem[] = rawProjects as ProjectItem[];

export const subcontractingProjects = projects.filter(
  (p) => p.type === "subcontracting"
);

export const residentialProjects = projects.filter(
  (p) => p.type === "residential"
);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
