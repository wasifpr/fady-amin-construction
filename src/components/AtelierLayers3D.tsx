"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

/**
 * Interactive 3D Exploded Axonometric Layers Section:
 * As the visitor scrolls, 3 architectural monolith slabs float and separate in
 * 3D isometric space (Structure -> Surface & Craft -> Living Atmosphere).
 * Paired with a curated, compact museum-framed editorial material still life.
 */
export function AtelierLayers3D() {
  const { locale } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const layer1Y = useTransform(scrollYProgress, [0.1, 0.75], [30, 90]);
  const layer2Y = useTransform(scrollYProgress, [0.1, 0.75], [0, 0]);
  const layer3Y = useTransform(scrollYProgress, [0.1, 0.75], [-30, -90]);
  const spinZ = useTransform(scrollYProgress, [0, 1], [-38, -28]);

  const layers = [
    {
      num: "03",
      title: locale === "ar" ? "الأجواء والتشغيل" : "Atmosphere & Systems",
      desc:
        locale === "ar"
          ? "الإضاءة المعمارية، تنسيق الحدائق، المنازل الذكية، وتصنيع الأثاث المخصص."
          : "Smart home integration, solar systems, rooftop gardens, and bespoke furniture.",
    },
    {
      num: "02",
      title: locale === "ar" ? "الأسطح والحرفية" : "Surface & Craft",
      desc:
        locale === "ar"
          ? "أعمال المحارة الدقيقة، الرخام والحجر الهاشمي، الدهانات، والأسقف المعلقة."
          : "Calibrated plastering, natural stone, fine painting, porcelain & suspended ceilings.",
    },
    {
      num: "01",
      title: locale === "ar" ? "الإنشاء والموقع العام" : "Structure & Site",
      desc:
        locale === "ar"
          ? "المباني، العزل، البلدورات، الإنترلوك، والخرسانة المطبوعة والهليكوبتر."
          : "Masonry, waterproofing, curbstones, interlock paving & precision concrete.",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-brand-stone border-b border-brand-ink/10 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left: Interactive 3D Exploded Isometric Stack */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
            {/* Vertical subtle drafting axis */}
            <div
              aria-hidden="true"
              className="absolute inset-y-8 left-1/2 w-px bg-brand-ink/12"
            />

            <div
              style={{ perspective: "1200px" }}
              className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center"
            >
              {/* Layer 1: Structure (bottom) */}
              <motion.div
                style={{
                  y: layer1Y,
                  rotateX: 60,
                  rotateZ: spinZ,
                }}
                className="absolute h-48 w-48 sm:h-56 sm:w-56 border border-brand-ink/30 bg-brand-ink/90 shadow-[0_24px_48px_rgba(23,22,20,0.22)] flex items-end justify-between p-4"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-brand-bronzeLight">
                  01 / BASE
                </span>
                <div className="grid grid-cols-3 gap-1.5 w-16 opacity-40">
                  <span className="h-3 bg-brand-canvas" />
                  <span className="h-3 bg-brand-canvas" />
                  <span className="h-3 bg-brand-bronzeLight" />
                </div>
              </motion.div>

              {/* Layer 2: Surface & Craft (middle) */}
              <motion.div
                style={{
                  y: layer2Y,
                  rotateX: 60,
                  rotateZ: spinZ,
                }}
                className="absolute h-48 w-48 sm:h-56 sm:w-56 border border-brand-bronze/75 bg-brand-paper/92 backdrop-blur-sm shadow-[0_18px_40px_rgba(23,22,20,0.12)] flex flex-col justify-between p-4"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-brand-bronze">
                  <span>02 / CRAFT</span>
                  <span>+</span>
                </div>
                <div className="h-16 w-full border border-dashed border-brand-ink/20 grid grid-cols-2 gap-2 p-2">
                  <div className="border border-brand-bronze/40 bg-brand-stone/50" />
                  <div className="border border-brand-ink/15 bg-brand-canvas" />
                </div>
              </motion.div>

              {/* Layer 3: Atmosphere (top translucent glass-bronze plane) */}
              <motion.div
                style={{
                  y: layer3Y,
                  rotateX: 60,
                  rotateZ: spinZ,
                }}
                className="absolute h-48 w-48 sm:h-56 sm:w-56 border border-brand-bronze bg-brand-bronzeSoft/45 backdrop-blur-[2px] flex flex-col justify-between p-4"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-brand-ink">
                  <span>03 / LIVING</span>
                  <span className="h-2 w-2 rounded-full bg-brand-bronze" />
                </div>
                <div className="h-12 w-12 self-center rounded-full border border-brand-bronze/80" />
                <div className="h-px w-full bg-brand-ink/25" />
              </motion.div>
            </div>
          </div>

          {/* Right: Refined Copy + Compact Framed Editorial Materials Photo */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
                {locale === "ar" ? "طبقات التنفيذ" : "THREE-DIMENSIONAL PROCESS"}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.06] tracking-[-0.025em] text-brand-ink">
                {locale === "ar" ? (
                  "من الهيكل إلى التفاصيل الأخيرة."
                ) : (
                  <>
                    Composed in{" "}
                    <span className="italic text-brand-bronzeDark">layers</span>{" "}
                    of precision.
                  </>
                )}
              </h2>
            </div>

            <div className="divide-y divide-brand-ink/12 border-t border-b border-brand-ink/12">
              {layers.map((layer) => (
                <div
                  key={layer.num}
                  className="grid grid-cols-12 gap-4 py-5 items-baseline"
                >
                  <span className="col-span-2 font-mono text-[11px] text-brand-bronze">
                    {layer.num}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-brand-ink">
                      {layer.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                      {layer.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact, refined editorial materials flatlay */}
            <div className="max-w-sm">
              <div className="overflow-hidden border border-brand-ink/12 bg-brand-paper p-2">
                <img
                  src={assetPath("/images/editorial/editorial-materials.jpg")}
                  alt="Curated travertine, marble, antique bronze, and walnut finishing materials"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                {locale === "ar"
                  ? "لوحة خامات — الحجر والرخام والبرونز"
                  : "MATERIAL STUDY — TRAVERTINE · BRONZE · WALNUT"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
