"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assetPath";

/**
 * Interactive 3D Architectural Sculpture Showcase (VERTICAL layout):
 * 3D floating villa artwork centered above -> Heading -> 3 stacked layer rows below.
 * Pure black (#111110), gold (#C9A962), white (#F5F3EE), and grey (#9A9A95).
 */
export function AtelierLayers3D() {
  const { locale } = useLanguage();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 100,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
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
      className="relative overflow-hidden bg-[#111110] border-b border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12 flex flex-col gap-16">
        {/* Stacked Top: Heading */}
        <div className="text-center space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9A962]">
            {locale === "ar" ? "الهندسة والفخامة معاً" : "CONSTRUCTION × INTERIORS"}
          </p>
          <h2 className="font-serif text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F5F3EE]">
            {locale === "ar" ? (
              "من الهيكل الخرساني إلى الفخامة الداخلية"
            ) : (
              <>
                Engineered like{" "}
                <span className="italic text-[#C9A962]">architecture,</span>{" "}
                finished like art.
              </>
            )}
          </h2>
        </div>

        {/* Stacked Middle: Interactive 3D Floating Villa Sculpture */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          onMouseMove={handleMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
            setSpot((s) => ({ ...s, active: false }));
          }}
          style={{ perspective: "1200px" }}
          className="cursor-pointer"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative overflow-hidden border border-white/15 bg-[#0A0A0A] shadow-[0_36px_80px_rgba(0,0,0,0.65)]"
          >
            <img
              src={assetPath("/images/editorial/luxury-3d-sculpture.jpg")}
              alt="3D floating travertine cantilevered villa sculpture with orbiting brass rings"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
            <div
              aria-hidden="true"
              style={{
                opacity: spot.active ? 1 : 0,
                background: `radial-gradient(circle 300px at ${spot.x}% ${spot.y}%, rgba(201,169,98,0.22), transparent 70%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
            <div
              style={{ transform: "translateZ(24px)" }}
              className="absolute top-4 start-4 border border-[#C9A962]/45 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A962] backdrop-blur-sm"
            >
              {locale === "ar" ? "عمل ثلاثي الأبعاد" : "3D ARCHITECTURAL STUDY"}
            </div>
          </motion.div>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9A95]">
            {locale === "ar"
              ? "حرّك المؤشر لاستعراض العمق الثلاثي الأبعاد"
              : "MOVE CURSOR TO TILT 3D MODEL"}
          </p>
        </motion.div>

        {/* Stacked Bottom: 3 Vertical Engineering Layers */}
        <div className="divide-y divide-white/12 border-t border-b border-white/12">
          {layers.map((layer) => (
            <div key={layer.num} className="py-7 space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#C9A962]">
                {layer.num}
              </p>
              <h3 className="font-serif text-2xl sm:text-[26px] font-light text-[#F5F3EE]">
                {layer.title}
              </h3>
              <p className="max-w-2xl text-[15px] leading-[1.78] text-[#9A9A95]">
                {layer.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
