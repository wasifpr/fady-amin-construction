"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

/**
 * Interactive 3D Architectural Sculpture Showcase:
 * Features our bespoke 3D floating travertine villa & orbiting brass rings render
 * mounted inside a tactile, interactive 3D-tilt gallery frame with live cursor
 * lighting sheen — paired with the 3-layer construction & interior breakdown.
 */
export function AtelierLayers3D() {
  const { locale } = useLanguage();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 100,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), {
    stiffness: 100,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  const layers = [
    {
      num: "01",
      title: locale === "ar" ? "الإنشاء والموقع العام" : "Structure & Site",
      desc:
        locale === "ar"
          ? "المباني، العزل، البلدورات، الإنترلوك، وأعمال الخرسانة الهليكوبتر والمطبوعة."
          : "Masonry, waterproofing, curbstones, interlock paving & precision architectural concrete.",
    },
    {
      num: "02",
      title: locale === "ar" ? "الرخام والحرفية الداخلية" : "Stone, Millwork & Craft",
      desc:
        locale === "ar"
          ? "الترافرتين والرخام الطبيعي، تجاليد الخشب، المحارة الدقيقة، والأسقف المعلقة."
          : "Honed travertine, Calacatta marble, fluted walnut joinery, fine plaster & cove lighting.",
    },
    {
      num: "03",
      title: locale === "ar" ? "الأتمتة والحياة الفاخرة" : "Living Atmosphere",
      desc:
        locale === "ar"
          ? "المنازل الذكية، الطاقة الشمسية، حدائق الأسطح، وتصنيع الأثاث المخصص."
          : "Smart home systems, solar integration, landscaped courtyards & bespoke furniture.",
    },
  ];

  return (
    <section
      id="atelier-3d"
      className="relative overflow-hidden bg-brand-stone border-b border-brand-ink/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive 3D Floating Villa Sculpture Artwork */}
          <div className="lg:col-span-7">
            <motion.div
              ref={cardRef}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75 }}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ perspective: "1200px" }}
              className="relative cursor-pointer"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative overflow-hidden border border-brand-ink/20 bg-[#171512] shadow-[0_40px_90px_rgba(23,22,20,0.28)]"
              >
                <img
                  src={assetPath("/images/editorial/luxury-3d-sculpture.jpg")}
                  alt="3D floating travertine cantilevered villa sculpture with orbiting brass rings above an obsidian plinth"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />

                {/* Interactive Specular Glass Sheen Following Pointer */}
                <div
                  aria-hidden="true"
                  style={{
                    opacity: spot.active ? 1 : 0,
                    background: `radial-gradient(circle 280px at ${spot.x}% ${spot.y}%, rgba(216,190,134,0.22), transparent 70%)`,
                  }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                />

                {/* Floating 3D Depth Corner Badge */}
                <div
                  style={{ transform: "translateZ(26px)" }}
                  className="absolute top-4 start-4 border border-white/25 bg-black/45 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#E6D3A3] backdrop-blur-sm"
                >
                  {locale === "ar" ? "عمل ثلاثي الأبعاد" : "3D ARCHITECTURAL STUDY"}
                </div>
              </motion.div>

              <div className="mt-3.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                <span>
                  {locale === "ar"
                    ? "حرّك المؤشر لاستعراض العمق الثلاثي الأبعاد"
                    : "MOVE CURSOR TO TILT 3D MODEL"}
                </span>
                <span className="text-brand-bronze">FIG. 02</span>
              </div>
            </motion.div>
          </div>

          {/* Right: 3-Layer Engineering-to-Interior Philosophy */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-bronze">
                {locale === "ar" ? "الهندسة والفخامة معاً" : "CONSTRUCTION × INTERIORS"}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.4vw,3.9rem)] font-light leading-[1.05] tracking-[-0.025em] text-brand-ink">
                {locale === "ar" ? (
                  "من الهيكل الخرساني إلى الفخامة الداخلية."
                ) : (
                  <>
                    Engineered like{" "}
                    <span className="italic text-brand-bronzeDark">
                      architecture,
                    </span>{" "}
                    finished like art.
                  </>
                )}
              </h2>
            </div>

            <div className="divide-y divide-brand-ink/15 border-t border-b border-brand-ink/15">
              {layers.map((layer) => (
                <div
                  key={layer.num}
                  className="grid grid-cols-12 gap-4 py-6 items-baseline group"
                >
                  <span className="col-span-2 font-mono text-[11px] text-brand-bronze">
                    {layer.num}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-2xl font-light text-brand-ink transition-all group-hover:italic group-hover:text-brand-bronzeDark">
                      {layer.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.75] text-brand-muted">
                      {layer.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
