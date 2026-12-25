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
 * Signature Structure Consulting Engineers Split-Arrow Button:
 * Two crisp adjacent cells: [ LABEL ] | [ ↗ ]
 * Monospace uppercase typography, 1px hairline divider, arrow nudge on hover.
 */
export function SplitButton({
  label,
  href,
  external = false,
  variant = "dark",
  className = "",
}: SplitButtonProps) {
  const { isRTL } = useLanguage();

  const variantClasses: Record<
    NonNullable<SplitButtonProps["variant"]>,
    { wrap: string; divider: string }
  > = {
    light: {
      wrap: "bg-white text-black border-white hover:bg-black hover:text-white hover:border-black",
      divider: "border-black/15 group-hover:border-white/25",
    },
    dark: {
      wrap: "bg-black text-white border-black hover:bg-white hover:text-black hover:border-black",
      divider: "border-white/20 group-hover:border-black/20",
    },
    outlineLight: {
      wrap: "bg-transparent text-white border-white/70 hover:bg-white hover:text-black hover:border-white backdrop-blur-sm",
      divider: "border-white/35 group-hover:border-black/20",
    },
    outlineDark: {
      wrap: "bg-transparent text-black border-black hover:bg-black hover:text-white",
      divider: "border-black/25 group-hover:border-white/25",
    },
    gold: {
      wrap: "bg-brand-gold text-black border-black hover:bg-black hover:text-brand-gold hover:border-black",
      divider: "border-black/25 group-hover:border-brand-gold/30",
    },
  };

  const v = variantClasses[variant];

  const inner = (
    <span
      className={`group inline-flex items-stretch border rounded-[3px] font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${v.wrap} ${className}`}
    >
      <span className="flex items-center px-4 sm:px-5 py-3 leading-none whitespace-nowrap">
        {label}
      </span>
      <span
        className={`flex w-11 items-center justify-center border-s transition-colors duration-200 ${v.divider}`}
      >
        <ArrowUpRight
          className={`h-4 w-4 arrow-nudge ${isRTL ? "-scale-x-100" : ""}`}
          strokeWidth={1.75}
        />
      </span>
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
