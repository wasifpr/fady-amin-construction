/**
 * Prepends NEXT_PUBLIC_BASE_PATH when deployed under a subpath
 * (e.g. GitHub Pages at https://wasifpr.github.io/fady-amin-construction/).
 * Leaves paths untouched during local dev or root-domain deploys.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(src: string): string {
  if (!src || /^https?:\/\//.test(src) || src.startsWith("data:")) return src;
  const normalized = src.startsWith("/") ? src : `/${src}`;
  if (BASE_PATH && normalized.startsWith(`${BASE_PATH}/`)) return normalized;
  return `${BASE_PATH}${normalized}`;
}
