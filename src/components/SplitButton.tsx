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
      ? "border-[#C9A962] bg-[#C9A962] text-[#0A0A0A] hover:bg-[#F5F3EE] hover:border-[#F5F3EE]"
      : variant === "light" || variant === "outlineLight"
      ? "border-white/35 text-[#F5F3EE] hover:bg-[#C9A962] hover:border-[#C9A962] hover:text-[#0A0A0A]"
      : "border-white/25 text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#0A0A0A] hover:border-[#F5F3EE]";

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
