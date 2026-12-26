"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, MessageCircle, X } from "lucide-react";
import { siteConfig, type Locale } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { useWhatsApp } from "@/context/WhatsAppContext";

export function buildWhatsAppMessage({
  locale,
  serviceIds,
  projectTypeId,
  name,
  location,
  notes,
}: {
  locale: Locale;
  serviceIds: string[];
  projectTypeId?: string;
  name?: string;
  location?: string;
  notes?: string;
}): string {
  const selectedServices = siteConfig.whatsappBuilder.services
    .filter((s) => serviceIds.includes(s.id))
    .map((s) => s.label[locale]);

  const selectedType = siteConfig.whatsappBuilder.projectTypes.find(
    (p) => p.id === projectTypeId
  )?.label[locale];

  if (locale === "ar") {
    const lines: string[] = ["السلام عليكم، فريق فادي أمين للمقاولات والتشطيبات."];
    if (name?.trim()) lines.push(`الاسم: ${name.trim()}`);
    if (selectedServices.length > 0) {
      lines.push("أرغب في الاستفسار عن الخدمات التالية:");
      selectedServices.forEach((s) => lines.push(`• ${s}`));
    } else {
      lines.push("أرغب في الاستفسار عن خدمات المقاولات والتشطيبات.");
    }
    if (selectedType) lines.push(`نوع المشروع: ${selectedType}`);
    if (location?.trim()) lines.push(`الموقع: ${location.trim()}`);
    if (notes?.trim()) lines.push(`تفاصيل إضافية: ${notes.trim()}`);
    lines.push("يرجى التواصل معي لمناقشة التفاصيل وتحديد موعد.");
    return lines.join("\n");
  }

  const lines: string[] = ["Hello Fady Amin Construction & Finishing team,"];
  if (name?.trim()) lines.push(`My name is ${name.trim()}.`);
  if (selectedServices.length > 0) {
    lines.push("I would like to inquire about the following service(s):");
    selectedServices.forEach((s) => lines.push(`• ${s}`));
  } else {
    lines.push(
      "I would like to inquire about your construction & finishing services."
    );
  }
  if (selectedType) lines.push(`Project Type: ${selectedType}`);
  if (location?.trim()) lines.push(`Location: ${location.trim()}`);
  if (notes?.trim()) lines.push(`Details: ${notes.trim()}`);
  lines.push("Please let me know the next steps to discuss the scope.");
  return lines.join("\n");
}

export function getWhatsAppUrl(message: string): string {
  return `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

/**
 * Refined Minimal Floating WhatsApp Launcher & Automated Inquiry Modal
 * Harmonized with the warm limestone (#F4F1EA), ivory (#FBF9F4), obsidian (#171614),
 * and antique bronze (#9E834E) design language.
 */
export function WhatsAppWidget() {
  const { t, locale, isRTL } = useLanguage();
  const { isOpen, initialServiceIds, initialNote, openBuilder, closeBuilder } =
    useWhatsApp();

  const [selectedServices, setSelectedServices] = useState<string[]>([
    "interior-finishing",
  ]);
  const [projectType, setProjectType] = useState<string>("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialServiceIds.length > 0) setSelectedServices(initialServiceIds);
      if (initialNote) setNotes(initialNote);
    }
  }, [isOpen, initialServiceIds, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBuilder();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeBuilder]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const draftMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        locale,
        serviceIds: selectedServices,
        projectTypeId: projectType,
        name,
        location,
        notes,
      }),
    [locale, selectedServices, projectType, name, location, notes]
  );

  const whatsappUrl = useMemo(() => getWhatsAppUrl(draftMessage), [draftMessage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const wb = siteConfig.whatsappBuilder;

  return (
    <>
      {/* Subtle Refined Floating Pill Launcher */}
      <button
        type="button"
        onClick={() => openBuilder()}
        aria-label={t(wb.eyebrow)}
        className="group fixed bottom-6 end-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-brand-ink/20 bg-brand-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-canvas shadow-[0_14px_36px_rgba(23,22,20,0.2)] transition-all duration-300 hover:bg-brand-bronze hover:border-brand-bronze hover:-translate-y-0.5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-bronzeLight group-hover:bg-brand-canvas" />
        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
        <span className="hidden sm:inline">{t(wb.fabLabel)}</span>
      </button>

      {/* Automated Inquiry Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(wb.eyebrow)}
            onClick={closeBuilder}
            className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-brand-ink/60 p-0 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden bg-brand-paper text-brand-ink border border-brand-ink/15 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-brand-ink/12 px-6 sm:px-8 py-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-bronze">
                    {t(wb.eyebrow)}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-brand-ink">
                    {t(wb.heading)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBuilder}
                  aria-label="Close"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-ink/20 text-brand-ink hover:bg-brand-ink hover:text-brand-canvas transition-colors"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                    {t(wb.stepServices)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {wb.services.map((service) => {
                      const active = selectedServices.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs transition-all ${
                            active
                              ? "border-brand-ink bg-brand-ink text-brand-canvas"
                              : "border-brand-ink/20 bg-transparent text-brand-ink hover:border-brand-ink"
                          }`}
                        >
                          {active && (
                            <Check className="h-3 w-3 text-brand-bronzeLight" />
                          )}
                          <span>{t(service.label)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                    {t(wb.stepType)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {wb.projectTypes.map((type) => {
                      const active = projectType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() =>
                            setProjectType((prev) =>
                              prev === type.id ? "" : type.id
                            )
                          }
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                            active
                              ? "border-brand-bronze bg-brand-bronzeSoft text-brand-ink"
                              : "border-brand-ink/15 text-brand-muted hover:border-brand-ink hover:text-brand-ink"
                          }`}
                        >
                          {t(type.label)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t(wb.namePlaceholder)}
                    className="border-b border-brand-ink/20 bg-transparent py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-ink focus:outline-none"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t(wb.locationPlaceholder)}
                    className="border-b border-brand-ink/20 bg-transparent py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-ink focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t(wb.notesPlaceholder)}
                  className="w-full border-b border-brand-ink/20 bg-transparent py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-ink focus:outline-none resize-none"
                />

                <div className="border-t border-brand-ink/12 pt-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-bronze">
                      {t(wb.previewLabel)}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-ink hover:text-brand-bronze"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-brand-bronze" />
                          <span>{t(wb.copiedButton)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{t(wb.copyButton)}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-[1.7] text-brand-ink/80">
                    {draftMessage}
                  </pre>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-brand-ink/12 bg-brand-canvas px-6 sm:px-8 py-4">
                <span
                  dir="ltr"
                  className="font-mono text-[11px] text-brand-muted text-center sm:text-start"
                >
                  {siteConfig.contact.phoneDisplay}
                </span>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand-ink px-7 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-colors hover:bg-brand-bronze"
                >
                  <span>{t(wb.sendButton)}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 ${isRTL ? "-scale-x-100" : ""}`}
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
