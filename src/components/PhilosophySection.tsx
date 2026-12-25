"use client";

import { motion } from "framer-motion";
import { Ruler, Clock, Layers, Handshake, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_ICONS = {
  ruler: Ruler,
  clock: Clock,
  layers: Layers,
  handshake: Handshake,
  shield: ShieldCheck,
};

export function PhilosophySection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-brand-white border-b border-brand-line arch-grid-bg">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="border-t border-black pt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <span className="inline-block rounded-[4px] bg-brand-canvas border border-brand-line px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black">
              {t(siteConfig.philosophy.eyebrow)}
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium tracking-tightDisplay text-black">
              {t(siteConfig.philosophy.heading)}
            </h2>
          </div>

          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-brand-muted">
            {t(siteConfig.philosophy.description)}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {siteConfig.philosophy.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative flex flex-col rounded-[4px] border border-brand-line bg-brand-canvas p-6 transition-colors duration-300 hover:bg-brand-black hover:text-brand-white hover:border-brand-black"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[3px] bg-brand-white text-black transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-black">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-xs text-brand-muted group-hover:text-brand-gold transition-colors">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-medium leading-snug tracking-tight text-black group-hover:text-white transition-colors">
                  {t(pillar.title)}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted group-hover:text-white/75 transition-colors">
                  {t(pillar.description)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
