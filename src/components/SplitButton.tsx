"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SplitButtonProps {
  label: string;
  href: string;
  external?: boolean;
  variant?: "light" | "dark" | "outlineLight" | "outlineDark" | "gold";
  className?: string;
}

/**
 * Refined minimal Atelier action link / pill button.
 */
export function SplitButton({
  label,
  href,
  external = false,
  variant = "dark",
  className = "",
}: SplitButtonProps) {
  const { isRTL } = useLanguage();

  const styles =
    variant === "dark" || variant === "gold"
      ? "border-brand-ink bg-brand-ink text-brand-canvas hover:bg-brand-bronze hover:border-brand-bronze"
      : variant === "light" || variant === "outlineLight"
      ? "border-brand-canvas/80 text-brand-canvas hover:bg-brand-canvas hover:text-brand-ink"
      : "border-brand-ink/30 text-brand-ink hover:bg-brand-ink hover:text-brand-canvas hover:border-brand-ink";

  const inner = (
    <span
      className={`group inline-flex items-center gap-3 rounded-full border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${styles} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          isRTL ? "-scale-x-100" : ""
        }`}
        strokeWidth={1.5}
      />
    </span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className="inline-flex">
      {inner}
    </Link>
  );
}
