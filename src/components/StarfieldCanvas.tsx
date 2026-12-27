"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  driftX: number;
  driftY: number;
}

export function StarfieldCanvas({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLight = variant === "light";

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let rafId = 0;
    let startTime = performance.now();

    const initStars = () => {
      const count = Math.min(110, Math.max(48, Math.floor((width * height) / 7000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.6,
        alpha: 0.35 + Math.random() * 0.65,
        twinkleSpeed: 0.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 6,
        driftY: -2 - Math.random() * 5,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const renderFrame = (now: number) => {
      const t = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      const positions = stars.map((s) => ({
        x: prefersReduced
          ? s.x
          : (s.x + s.driftX * t * 0.5 + width * 10) % width,
        y: prefersReduced
          ? s.y
          : (s.y + s.driftY * t * 0.5 + height * 10) % height,
        r: s.r,
        alpha: s.alpha,
        twinkleSpeed: s.twinkleSpeed,
        phase: s.phase,
      }));

      // Constellation mesh (jaring bintang)
      const maxDist = 115;
      const maxDistSq = maxDist * maxDist;
      ctx.lineWidth = isLight ? 0.85 : 0.7;
      for (let i = 0; i < positions.length; i++) {
        const a = positions[i];
        for (let j = i + 1; j < positions.length; j++) {
          const b = positions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const strength = 1 - Math.sqrt(dSq) / maxDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(14, 58, 130, ${(strength * 0.28).toFixed(3)})`
              : `rgba(163, 202, 249, ${(strength * 0.26).toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      for (const s of positions) {
        const twinkle = prefersReduced
          ? 0.85
          : 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
        const a = s.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(14, 58, 130, ${(a * 0.62).toFixed(3)})`
          : `rgba(232, 241, 255, ${a.toFixed(3)})`;
        ctx.fill();

        if (s.r > 1.45) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = isLight
            ? `rgba(29, 86, 184, ${(a * 0.14).toFixed(3)})`
            : `rgba(163, 202, 249, ${(a * 0.18).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReduced) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced) renderFrame(performance.now());
    });
    ro.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block ${className}`}
    />
  );
}
