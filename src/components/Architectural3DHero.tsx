"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Interactive 3D Architectural Pavilion Sculpture (Pure CSS 3D — zero WebGL bloat):
 * Floating minimalist limestone monolith planes, bronze edge lines, recessed portal
 * arch, and orbiting elevation ring responding smoothly to pointer movement.
 */
export function Architectural3DHero({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 70, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ perspective: "1100px" }}
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-56 w-56 sm:h-64 sm:w-64"
      >
        {/* Base Foundation Slab */}
        <div
          style={{ transform: "translateZ(-42px) rotateX(68deg)" }}
          className="absolute inset-x-4 bottom-2 h-40 border border-brand-ink/20 bg-brand-stone/60 backdrop-blur-[2px]"
        />

        {/* Back Monolithic Limestone Wall */}
        <div
          style={{ transform: "translateZ(-28px)" }}
          className="absolute inset-x-10 top-6 bottom-12 border border-brand-bronze/45 bg-gradient-to-b from-brand-paper/90 to-brand-stone/70 shadow-sm"
        />

        {/* Left 3D Wireframe Column Plane */}
        <div
          style={{ transform: "translateX(-46px) rotateY(72deg) translateZ(18px)" }}
          className="absolute left-1/2 top-8 bottom-12 w-24 border border-brand-ink/20 bg-brand-paper/30"
        />

        {/* Right 3D Bronze Frame Plane */}
        <div
          style={{ transform: "translateX(-2px) rotateY(-72deg) translateZ(56px)" }}
          className="absolute left-1/2 top-12 bottom-12 w-24 border border-brand-bronze/55 bg-brand-bronzeSoft/25"
        />

        {/* Recessed Sculptural Arch Portal (Middle Plane) */}
        <div
          style={{ transform: "translateZ(20px)" }}
          className="absolute inset-x-14 top-12 bottom-12 portal-arch border border-brand-ink/35 bg-brand-canvas/45 backdrop-blur-[2px] flex items-center justify-center"
        >
          <div className="h-20 w-12 portal-arch border border-brand-bronze/70" />
        </div>

        {/* Floating Crown Cornice Slab */}
        <div
          style={{ transform: "translateZ(48px) rotateX(68deg)" }}
          className="absolute inset-x-12 -top-6 h-24 border border-brand-bronze/60 bg-brand-paper/55"
        />

        {/* Orbiting 3D Brass Ring */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transform: "translateZ(12px) rotateX(72deg)" }}
          className="absolute -inset-6 rounded-full border border-dashed border-brand-bronze/45"
        />
      </motion.div>
    </div>
  );
}
