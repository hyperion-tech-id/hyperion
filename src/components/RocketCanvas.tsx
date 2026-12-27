"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
}

// Rocket body profile from tail (y = -1.0) to nose tip (y = 1.45)
function fuselageRadius(y: number): number {
  if (y >= 0.45) {
    // Smooth ogive nose cone
    const t = Math.min(1, Math.max(0, (y - 0.45) / 1.0));
    return 0.34 * Math.pow(Math.max(0, 1 - t * t), 0.72);
  }
  if (y >= -0.78) {
    // Sleek slightly tapered barrel
    const t = (y + 0.78) / 1.23;
    return 0.29 + 0.05 * Math.sin(t * Math.PI * 0.65);
  }
  // Engine nozzle taper
  const t = Math.min(1, Math.max(0, (-0.78 - y) / 0.22));
  return 0.26 - 0.09 * Math.sin(t * Math.PI * 0.7) + 0.04 * t;
}

const RINGS_Y = [-1.0, -0.88, -0.78, -0.45, -0.1, 0.25, 0.45, 0.72, 0.98, 1.22, 1.38];
const RING_SEGMENTS = 28;
const LONGITUDE_COUNT = 8;
const FIN_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

export function RocketCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const syncSize = () => {
      const w = canvas.clientWidth || 260;
      const h = canvas.clientHeight || 280;
      if (
        canvas.width !== Math.round(w * dpr) ||
        canvas.height !== Math.round(h * dpr)
      ) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
    };
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    ro?.observe(canvas);
    syncSize();

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.22;
      const t = reduced ? 0 : now * 0.001;

      // Smooth axial spin + diagonal launch tilt pointing upper-right
      const spin = t * 0.65;
      const roll = 0.58 + (reduced ? 0 : Math.sin(t * 0.85) * 0.04);
      const pitch = 0.28;
      const bobY = reduced ? 0 : Math.sin(t * 1.6) * 4;

      const cSpin = Math.cos(spin);
      const sSpin = Math.sin(spin);
      const cPitch = Math.cos(pitch);
      const sPitch = Math.sin(pitch);
      const cRoll = Math.cos(roll);
      const sRoll = Math.sin(roll);

      const project = (v: Vec3): Projected => {
        // 1) Spin around rocket's local Y axis
        const x1 = v.x * cSpin + v.z * sSpin;
        const z1 = -v.x * sSpin + v.z * cSpin;
        const y1 = v.y;
        // 2) Slight X pitch so nose & rings read unmistakably 3D
        const y2 = y1 * cPitch - z1 * sPitch;
        const z2 = y1 * sPitch + z1 * cPitch;
        // 3) Diagonal launch roll in screen plane
        const x3 = x1 * cRoll + y2 * sRoll;
        const y3 = -x1 * sRoll + y2 * cRoll;
        const perspective = 4.2 / (4.2 - z2 * 0.72);
        return {
          x: cx + x3 * scale * perspective,
          y: cy + bobY - y3 * scale * perspective,
          z: z2,
        };
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Soft ambient sapphire glow behind rocket
      const glow = ctx.createRadialGradient(
        cx,
        cy + bobY,
        scale * 0.15,
        cx,
        cy + bobY,
        scale * 2.1,
      );
      glow.addColorStop(0, "rgba(116, 174, 248, 0.28)");
      glow.addColorStop(0.55, "rgba(30, 86, 176, 0.1)");
      glow.addColorStop(1, "rgba(7, 21, 46, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy + bobY, scale * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Animated ion/exhaust plume trailing from nozzle bottom
      const tailCenter = project({ x: 0, y: -1.0, z: 0 });
      const plumeLen = 1.05 + (reduced ? 0 : Math.sin(t * 9.5) * 0.12);
      const plumeTip = project({ x: 0, y: -1.0 - plumeLen, z: 0 });
      const plumeLeft = project({ x: -0.17, y: -1.0, z: 0 });
      const plumeRight = project({ x: 0.17, y: -1.0, z: 0 });

      const plumeGrad = ctx.createLinearGradient(
        tailCenter.x,
        tailCenter.y,
        plumeTip.x,
        plumeTip.y,
      );
      plumeGrad.addColorStop(0, "rgba(232, 243, 255, 0.9)");
      plumeGrad.addColorStop(0.35, "rgba(116, 174, 248, 0.55)");
      plumeGrad.addColorStop(1, "rgba(30, 86, 176, 0)");

      ctx.beginPath();
      ctx.moveTo(plumeLeft.x, plumeLeft.y);
      ctx.lineTo(plumeTip.x, plumeTip.y);
      ctx.lineTo(plumeRight.x, plumeRight.y);
      ctx.closePath();
      ctx.fillStyle = plumeGrad;
      ctx.fill();

      // Crisp inner core flame line
      const coreTip = project({
        x: 0,
        y: -1.0 - plumeLen * 0.55,
        z: 0,
      });
      ctx.beginPath();
      ctx.moveTo(tailCenter.x, tailCenter.y);
      ctx.lineTo(coreTip.x, coreTip.y);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.stroke();

      // Collect swept delta fins sorted by depth (draw back fins before fuselage)
      const fins = FIN_ANGLES.map((angle) => {
        const ca = Math.cos(angle);
        const sa = Math.sin(angle);
        const p1 = project({ x: ca * 0.29, y: -0.22, z: sa * 0.29 });
        const p2 = project({ x: ca * 0.68, y: -0.88, z: sa * 0.68 });
        const p3 = project({ x: ca * 0.56, y: -1.02, z: sa * 0.56 });
        const p4 = project({ x: ca * 0.26, y: -0.78, z: sa * 0.26 });
        const avgZ = (p1.z + p2.z + p3.z + p4.z) / 4;
        return { pts: [p1, p2, p3, p4], avgZ };
      });

      const drawFin = (fin: { pts: Projected[]; avgZ: number }) => {
        const front = fin.avgZ >= 0;
        ctx.beginPath();
        ctx.moveTo(fin.pts[0].x, fin.pts[0].y);
        for (let i = 1; i < fin.pts.length; i++) {
          ctx.lineTo(fin.pts[i].x, fin.pts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = front
          ? "rgba(63, 128, 224, 0.58)"
          : "rgba(18, 56, 122, 0.55)";
        ctx.fill();
        ctx.strokeStyle = front
          ? "rgba(216, 236, 255, 0.8)"
          : "rgba(163, 202, 249, 0.32)";
        ctx.lineWidth = front ? 1.15 : 0.85;
        ctx.stroke();
      };

      // Draw back fins first
      for (const fin of fins.filter((f) => f.avgZ < 0).sort((a, b) => a.avgZ - b.avgZ)) {
        drawFin(fin);
      }

      // Draw solid shaded fuselage silhouette
      const silhouetteLeft: Projected[] = [];
      const silhouetteRight: Projected[] = [];
      for (const y of RINGS_Y) {
        const r = fuselageRadius(y);
        // Sample ring extremes in screen space
        let bestMin: Projected | null = null;
        let bestMax: Projected | null = null;
        let minVal = Infinity;
        let maxVal = -Infinity;
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2;
          const p = project({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
          // True screen-space perpendicular to rocket axis (matches flipped screen Y)
          const dx = p.x - cx;
          const dy = p.y - (cy + bobY);
          const perp = dx * cRoll + dy * sRoll;
          if (perp < minVal) {
            minVal = perp;
            bestMin = p;
          }
          if (perp > maxVal) {
            maxVal = perp;
            bestMax = p;
          }
        }
        if (bestMin) silhouetteLeft.push(bestMin);
        if (bestMax) silhouetteRight.push(bestMax);
      }
      const noseTip = project({ x: 0, y: 1.45, z: 0 });

      const bodyLeft = project({ x: -0.34, y: 0.1, z: 0.15 });
      const bodyRight = project({ x: 0.34, y: 0.1, z: -0.15 });
      const bodyGrad = ctx.createLinearGradient(
        bodyLeft.x,
        bodyLeft.y,
        bodyRight.x,
        bodyRight.y,
      );
      bodyGrad.addColorStop(0, "rgba(182, 218, 255, 0.55)");
      bodyGrad.addColorStop(0.32, "rgba(38, 96, 186, 0.85)");
      bodyGrad.addColorStop(0.75, "rgba(10, 34, 80, 0.94)");
      bodyGrad.addColorStop(1, "rgba(130, 180, 245, 0.4)");

      ctx.beginPath();
      if (silhouetteLeft.length > 0) {
        ctx.moveTo(silhouetteLeft[0].x, silhouetteLeft[0].y);
        for (const p of silhouetteLeft) ctx.lineTo(p.x, p.y);
      }
      ctx.lineTo(noseTip.x, noseTip.y);
      for (let i = silhouetteRight.length - 1; i >= 0; i--) {
        ctx.lineTo(silhouetteRight[i].x, silhouetteRight[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(196, 224, 255, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Horizontal latitude wireframe rings on front side
      for (const y of RINGS_Y) {
        const r = fuselageRadius(y);
        const isSeam = y === 0.45 || y === -0.78;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= RING_SEGMENTS; i++) {
          const a = (i / RING_SEGMENTS) * Math.PI * 2;
          const p = project({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
          if (p.z < -0.02) {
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
        ctx.strokeStyle = isSeam
          ? "rgba(216, 236, 255, 0.68)"
          : "rgba(163, 202, 249, 0.28)";
        ctx.lineWidth = isSeam ? 1.15 : 0.75;
        ctx.stroke();
      }

      // Vertical longitude ribs on front side
      for (let m = 0; m < LONGITUDE_COUNT; m++) {
        const a = (m / LONGITUDE_COUNT) * Math.PI * 2;
        ctx.beginPath();
        let started = false;
        for (const y of [...RINGS_Y, 1.45]) {
          const r = y === 1.45 ? 0 : fuselageRadius(y);
          const p = project({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
          if (p.z < -0.02 && y !== 1.45) {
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
        ctx.strokeStyle = "rgba(163, 202, 249, 0.26)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Glowing porthole window on the front face
      const windowCenter = project({ x: 0, y: 0.14, z: fuselageRadius(0.14) });
      if (windowCenter.z > 0.05) {
        const alpha = Math.min(1, windowCenter.z * 1.45);
        const wr = scale * 0.125 * Math.max(0.55, windowCenter.z);
        ctx.beginPath();
        ctx.ellipse(
          windowCenter.x,
          windowCenter.y,
          wr * (0.45 + 0.55 * windowCenter.z),
          wr,
          -roll,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(218, 238, 255, ${(0.82 * alpha).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(14, 58, 130, ${(0.85 * alpha).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw front fins on top
      for (const fin of fins.filter((f) => f.avgZ >= 0).sort((a, b) => a.avgZ - b.avgZ)) {
        drawFin(fin);
      }

      // Small nose beacon highlight
      ctx.beginPath();
      ctx.arc(noseTip.x, noseTip.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.fill();

      // Subtle orbiting spark trail around rocket
      for (let i = 0; i < 4; i++) {
        const a = t * 1.2 + i * (Math.PI / 2);
        const p = project({
          x: Math.cos(a) * 0.92,
          y: -0.15 + Math.sin(a * 1.5) * 0.55,
          z: Math.sin(a) * 0.92,
        });
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fillStyle =
          p.z > 0 ? "rgba(224, 240, 255, 0.78)" : "rgba(163, 202, 249, 0.35)";
        ctx.fill();
      }

      if (!reduced) rafId = requestAnimationFrame(render);
    };

    const resumeIfNeeded = () => {
      if (isVisible && isTabVisible && rafId === 0 && !reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((entry) => entry.isIntersecting);
              if (isVisible) resumeIfNeeded();
            },
            { threshold: 0.01 },
          )
        : null;
    io?.observe(canvas);

    const onVisibility = () => {
      isTabVisible = document.visibilityState !== "hidden";
      if (isTabVisible) resumeIfNeeded();
    };
    document.addEventListener("visibilitychange", onVisibility);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block ${className}`}
    />
  );
}
