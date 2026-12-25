"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  X,
} from "lucide-react";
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
    lines.push("I would like to inquire about your construction & finishing services.");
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
 * Floating bottom WhatsApp launcher + Interactive Automated Message Builder Modal.
 * Styled in Structure Engineering's light architectural aesthetic (#F5F5F5 / #FFFFFF / #B9B36D / #000).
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

  // Sync preselected service or project note whenever modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialServiceIds.length > 0) {
        setSelectedServices(initialServiceIds);
      }
      if (initialNote) {
        setNotes(initialNote);
      }
    }
  }, [isOpen, initialServiceIds, initialNote]);

  // Lock body scroll & handle Escape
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
      // Fallback ignored
    }
  };

  const wb = siteConfig.whatsappBuilder;

  return (
    <>
      {/* Floating Architectural WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => openBuilder()}
        aria-label={t(wb.eyebrow)}
        className="group fixed bottom-5 end-5 z-40 inline-flex items-stretch rounded-[3px] border border-black bg-black text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] transition-all duration-200 hover:bg-brand-gold hover:text-black hover:-translate-y-0.5"
      >
        <span className="flex items-center gap-2 px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-75 group-hover:bg-black" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gold group-hover:bg-black" />
          </span>
          <MessageCircle className="h-4 w-4" strokeWidth={1.9} />
          <span className="hidden sm:inline">{t(wb.fabLabel)}</span>
        </span>
      </button>

      {/* Automated WhatsApp Message Builder Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(wb.eyebrow)}
            onClick={closeBuilder}
            className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-black/65 p-0 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[8px] sm:rounded-[6px] border border-black/15 bg-brand-canvas text-black shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-black/10 bg-brand-white px-5 sm:px-7 py-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-[3px] bg-brand-goldSoft px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-black">
                    <MessageCircle className="h-3 w-3" />
                    {t(wb.eyebrow)}
                  </span>
                  <h2 className="mt-2 font-display text-xl sm:text-2xl font-medium tracking-tight text-black">
                    {t(wb.heading)}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-brand-muted">
                    {t(wb.subtext)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeBuilder}
                  aria-label="Close"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-black/15 bg-white text-black transition-colors hover:bg-black hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-6">
                {/* Step 1: Multi-select Services */}
                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-black">
                    {t(wb.stepServices)}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {wb.services.map((service) => {
                      const active = selectedServices.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-2 rounded-[3px] border px-3.5 py-2.5 text-start text-xs sm:text-[13px] font-medium transition-colors duration-150 ${
                            active
                              ? "border-black bg-black text-white"
                              : "border-black/15 bg-white text-black hover:border-black"
                          }`}
                        >
                          <span>{t(service.label)}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                              active
                                ? "border-brand-gold bg-brand-gold text-black"
                                : "border-black/25 bg-transparent"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Project Type */}
                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-black">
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
                          className={`rounded-[3px] border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                            active
                              ? "border-black bg-brand-gold text-black font-medium"
                              : "border-black/15 bg-white text-black hover:border-black"
                          }`}
                        >
                          {t(type.label)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Optional Quick Details */}
                <div>
                  <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-black">
                    {t(wb.stepDetails)}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t(wb.namePlaceholder)}
                      className="rounded-[3px] border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brand-muted/75 focus:border-black focus:outline-none"
                    />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t(wb.locationPlaceholder)}
                      className="rounded-[3px] border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brand-muted/75 focus:border-black focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t(wb.notesPlaceholder)}
                    className="mt-2.5 w-full rounded-[3px] border border-black/15 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brand-muted/75 focus:border-black focus:outline-none resize-none"
                  />
                </div>

                {/* Live Ready-to-Send Preview */}
                <div className="rounded-[4px] border border-black/15 bg-white p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brand-muted">
                      {t(wb.previewLabel)}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-black/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-black hover:bg-black hover:text-white transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-brand-goldDark" />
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
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-relaxed text-black/90">
                    {draftMessage}
                  </pre>
                </div>
              </div>

              {/* Sticky Modal Footer */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-black/10 bg-brand-white px-5 sm:px-7 py-4">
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
                  className="group inline-flex items-stretch justify-center rounded-[3px] border border-black bg-black text-white font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors hover:bg-brand-gold hover:text-black"
                >
                  <span className="flex items-center gap-2 px-5 py-3">
                    <MessageCircle className="h-4 w-4 text-brand-gold group-hover:text-black" />
                    <span>{t(wb.sendButton)}</span>
                  </span>
                  <span className="flex w-10 items-center justify-center border-s border-white/20 group-hover:border-black/20">
                    <ArrowUpRight
                      className={`h-4 w-4 arrow-nudge ${
                        isRTL ? "-scale-x-100" : ""
                      }`}
                    />
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
