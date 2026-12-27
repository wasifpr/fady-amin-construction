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
      ? "text-[#F5F3EE]/85 hover:text-[#C9A962]"
      : "text-[#F5F3EE] hover:text-[#C9A962]";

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
