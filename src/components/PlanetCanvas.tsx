"use client";

import { useEffect, useRef } from "react";

interface SpherePoint {
  lat: number;
  lon: number;
  size: number;
  alpha: number;
}

// Deterministic pseudo-random helper so SSR/CSR always stay consistent
function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// Precompute Fibonacci-distributed globe dots + clustered continental accents
const GLOBE_POINTS: SpherePoint[] = (() => {
  const pts: SpherePoint[] = [];
  const total = 190;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < total; i++) {
    const y = 1 - (i / (total - 1)) * 2;
    const lat = Math.asin(y);
    const lon = golden * i;
    // Soft organic clustering so dots read like subtle geography/network nodes
    const cluster =
      Math.sin(lat * 3.1 + 0.6) * Math.cos(lon * 2.2 - 0.3) +
      Math.cos(lat * 2.0 - lon * 1.4) * 0.45;
    if (cluster > -0.18 || seeded(i) > 0.72) {
      pts.push({
        lat,
        lon,
        size: cluster > 0.5 ? 1.55 : 1.0,
        alpha: cluster > 0.5 ? 0.95 : 0.45,
      });
    }
  }
  return pts;
})();

export function PlanetCanvas({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLight = variant === "light";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const syncSize = () => {
      const w = canvas.clientWidth || 260;
      const h = canvas.clientHeight || 260;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
    };
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    resizeObserver?.observe(canvas);
    syncSize();

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tiltX = 0.32;
    const cosTilt = Math.cos(tiltX);
    const sinTilt = Math.sin(tiltX);

    const project = (lat: number, lon: number, radius: number, cx: number, cy: number) => {
      const x0 = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);
      const y = y0 * cosTilt - z0 * sinTilt;
      const z = y0 * sinTilt + z0 * cosTilt;
      return { x: cx + x0 * radius, y: cy - y * radius, z };
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      rot: number,
      frontHalf: boolean,
    ) => {
      const ringR = radius * 1.38;
      const ringTilt = 0.42;
      const ringRoll = -0.26;
      const cr = Math.cos(ringRoll);
      const sr = Math.sin(ringRoll);

      ctx.beginPath();
      let started = false;
      const steps = 96;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const px = Math.cos(a) * ringR;
        const pz = Math.sin(a) * ringR;
        const py = pz * Math.sin(ringTilt);
        const zDepth = pz * Math.cos(ringTilt);
        const visible = frontHalf ? zDepth >= 0 : zDepth < 0;
        if (!visible) {
          started = false;
          continue;
        }
        const sx = cx + px * cr - py * sr;
        const sy = cy + px * sr + py * cr;
        if (!started) {
          ctx.moveTo(sx, sy);
          started = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }
      ctx.strokeStyle = isLight
        ? frontHalf
          ? "rgba(14, 58, 130, 0.52)"
          : "rgba(14, 58, 130, 0.18)"
        : frontHalf
          ? "rgba(182, 214, 255, 0.48)"
          : "rgba(115, 153, 198, 0.18)";
      ctx.lineWidth = frontHalf ? 1.15 : 0.9;
      ctx.stroke();

      // Orbiting sapphire satellite nodes
      const sats = [rot * 1.35, rot * 1.35 + Math.PI * 1.1];
      for (const a of sats) {
        const px = Math.cos(a) * ringR;
        const pz = Math.sin(a) * ringR;
        const py = pz * Math.sin(ringTilt);
        const zDepth = pz * Math.cos(ringTilt);
        if ((frontHalf && zDepth >= 0) || (!frontHalf && zDepth < 0)) {
          const sx = cx + px * cr - py * sr;
          const sy = cy + px * sr + py * cr;
          ctx.beginPath();
          ctx.arc(sx, sy, frontHalf ? 2.5 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = isLight
            ? frontHalf
              ? "#0E3A82"
              : "rgba(14, 58, 130, 0.4)"
            : frontHalf
              ? "#FFFFFF"
              : "rgba(163, 202, 249, 0.5)";
          ctx.fill();
        }
      }
    };

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState !== "hidden";

    const render = (now: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const radius = Math.min(w, h) * 0.31;
      const rot = reduced ? 0.4 : now * 0.00028;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Soft outer atmospheric halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.72,
        cx,
        cy,
        radius * 1.55,
      );
      if (isLight) {
        halo.addColorStop(0, "rgba(29, 86, 184, 0.12)");
        halo.addColorStop(0.55, "rgba(163, 202, 249, 0.08)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        halo.addColorStop(0, "rgba(104, 162, 242, 0.28)");
        halo.addColorStop(0.55, "rgba(30, 86, 176, 0.14)");
        halo.addColorStop(1, "rgba(7, 21, 46, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2);
      ctx.fill();

      // Back half of orbital ring
      drawRing(cx, cy, radius, rot, false);

      // Luminous shaded planet sphere
      const body = ctx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.34,
        radius * 0.08,
        cx,
        cy,
        radius,
      );
      if (isLight) {
        body.addColorStop(0, "rgba(255, 255, 255, 0.94)");
        body.addColorStop(0.42, "rgba(232, 241, 255, 0.65)");
        body.addColorStop(0.82, "rgba(163, 202, 249, 0.32)");
        body.addColorStop(1, "rgba(14, 58, 130, 0.16)");
      } else {
        body.addColorStop(0, "rgba(116, 174, 248, 0.55)");
        body.addColorStop(0.35, "rgba(28, 79, 162, 0.85)");
        body.addColorStop(0.78, "rgba(10, 34, 80, 0.96)");
        body.addColorStop(1, "rgba(163, 202, 249, 0.38)");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = body;
      ctx.fill();

      // Crisp thin latitude & longitude meridian wireframes
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = isLight
        ? "rgba(14, 58, 130, 0.34)"
        : "rgba(163, 202, 249, 0.18)";
      ctx.lineWidth = isLight ? 0.85 : 0.75;

      // Latitudes
      for (const latDeg of [-45, -20, 0, 20, 45]) {
        const lat = (latDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 48; s++) {
          const lon = (s / 48) * Math.PI * 2 + rot;
          const p = project(lat, lon, radius, cx, cy);
          if (p.z < -0.05) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Longitudes
      for (let m = 0; m < 6; m++) {
        const baseLon = (m / 6) * Math.PI * 2 + rot;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 40; s++) {
          const lat = -Math.PI * 0.5 + (s / 40) * Math.PI;
          const p = project(lat, baseLon, radius, cx, cy);
          if (p.z < -0.05) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Rotating 3D globe constellation dots
      for (const pt of GLOBE_POINTS) {
        const p = project(pt.lat, pt.lon + rot, radius, cx, cy);
        if (p.z < -0.15) continue;
        const depthAlpha = Math.max(0, (p.z + 0.15) / 1.15);
        ctx.beginPath();
        ctx.arc(p.x, p.y, pt.size * (0.65 + 0.45 * depthAlpha), 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(14, 58, 130, ${(pt.alpha * depthAlpha * 0.72).toFixed(3)})`
          : `rgba(220, 236, 255, ${(pt.alpha * depthAlpha * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      ctx.restore();

      // Subtle rim stroke
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = isLight
        ? "rgba(14, 58, 130, 0.42)"
        : "rgba(182, 214, 255, 0.35)";
      ctx.lineWidth = isLight ? 1.1 : 1;
      ctx.stroke();

      // Front half of orbital ring
      drawRing(cx, cy, radius, rot, true);

      if (!reduced) rafId = requestAnimationFrame(render);
    };

    const resumeIfNeeded = () => {
      if (isVisible && isTabVisible && rafId === 0 && !reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((entry) => entry.isIntersecting);
              if (isVisible) resumeIfNeeded();
            },
            { threshold: 0.01 },
          )
        : null;
    intersectionObserver?.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState !== "hidden";
      if (isTabVisible) resumeIfNeeded();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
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
