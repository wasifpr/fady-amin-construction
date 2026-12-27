"use client";

import { useEffect, useRef } from "react";

/**
 * 2D Generative Architectural Drafting Canvas — Black & Gold edition
 */
export function Blueprint2DCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let t = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const motes = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 0.6180339887) % 1,
      y: ((i * 0.381966) + 0.13) % 1,
      r: 0.8 + (i % 3) * 0.65,
      s: 0.00018 + (i % 5) * 0.00005,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
      mouse.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const draw = () => {
      if (!prefersReduced) t += 0.004;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5 + (mouse.x - 0.5) * 28;
      const cy = h * 0.5 + (mouse.y - 0.5) * 20;
      const baseR = Math.min(w, h) * 0.36;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.16);
      ctx.strokeStyle = "rgba(201, 169, 98, 0.2)";
      ctx.beginPath();
      ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const len = i % 6 === 0 ? 11 : 5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (baseR - len), Math.sin(a) * (baseR - len));
        ctx.lineTo(Math.cos(a) * baseR, Math.sin(a) * baseR);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.28);
      ctx.setLineDash([4, 8]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.68, 0, Math.PI * 1.45);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.42);
      ctx.strokeStyle = "rgba(201, 169, 98, 0.55)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.84, 0, Math.PI * 0.42);
      ctx.stroke();
      ctx.fillStyle = "rgba(223, 200, 142, 0.8)";
      ctx.beginPath();
      ctx.arc(baseR * 0.84, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      for (const m of motes) {
        const py = (m.y - t * m.s * 18) % 1;
        const yPos = (py < 0 ? py + 1 : py) * h;
        const xPos = m.x * w + Math.sin(t + m.x * 10) * 14;
        ctx.fillStyle = "rgba(201, 169, 98, 0.24)";
        ctx.beginPath();
        ctx.arc(xPos, yPos, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
