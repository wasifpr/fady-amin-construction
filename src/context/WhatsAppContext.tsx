"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface OpenWhatsAppOptions {
  preselectServiceIds?: string[];
  prefillNote?: string;
}

interface WhatsAppContextValue {
  isOpen: boolean;
  initialServiceIds: string[];
  initialNote: string;
  openBuilder: (opts?: OpenWhatsAppOptions) => void;
  closeBuilder: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialServiceIds, setInitialServiceIds] = useState<string[]>([]);
  const [initialNote, setInitialNote] = useState("");

  const openBuilder = useCallback((opts?: OpenWhatsAppOptions) => {
    setInitialServiceIds(opts?.preselectServiceIds ?? []);
    setInitialNote(opts?.prefillNote ?? "");
    setIsOpen(true);
  }, []);

  const closeBuilder = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WhatsAppContext.Provider
      value={{
        isOpen,
        initialServiceIds,
        initialNote,
        openBuilder,
        closeBuilder,
      }}
    >
      {children}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error("useWhatsApp must be used within a WhatsAppProvider");
  }
  return ctx;
}
