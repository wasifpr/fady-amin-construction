"use client";

import { useLanguage } from "@/context/LanguageContext";

interface LanguageToggleProps {
  variant?: "minimal" | "pill" | "dark" | "light";
  className?: string;
}

export function LanguageToggle({
  variant = "minimal",
  className = "",
}: LanguageToggleProps) {
  const { locale, toggleLocale } = useLanguage();

  const styles =
    variant === "dark"
      ? "text-brand-canvas/80 hover:text-brand-bronzeLight"
      : "text-brand-ink hover:text-brand-bronze";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
      className={`ink-link font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${styles} ${className}`}
    >
      <span>{locale === "en" ? "AR" : "EN"}</span>
    </button>
  );
}
