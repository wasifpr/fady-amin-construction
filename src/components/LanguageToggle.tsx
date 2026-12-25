"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageToggleProps {
  variant?: "pill" | "dark" | "light";
  className?: string;
}

export function LanguageToggle({
  variant = "pill",
  className = "",
}: LanguageToggleProps) {
  const { locale, toggleLocale } = useLanguage();

  const styles =
    variant === "pill"
      ? "bg-white text-black border border-black/15 hover:bg-black hover:text-white hover:border-black shadow-sm"
      : variant === "dark"
      ? "border border-white/25 text-white hover:bg-white hover:text-black"
      : "border border-black/20 text-black hover:bg-black hover:text-white";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
      className={`inline-flex items-center gap-1.5 rounded-[3px] px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${styles} ${className}`}
    >
      <Globe className="h-3.5 w-3.5" strokeWidth={1.8} />
      <span>{locale === "en" ? "AR" : "EN"}</span>
    </button>
  );
}
