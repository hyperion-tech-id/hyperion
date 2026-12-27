"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
varying vec2 v_uv;

#define DRAG_MULT 0.34
#define WATER_DEPTH 1.55

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

vec2 wavedx(vec2 position, vec2 direction, float frequency, float timeshift) {
  float x = dot(direction, position) * frequency + timeshift;
  float wave = exp(sin(x) - 1.0);
  float dx = wave * cos(x);
  return vec2(wave, -dx);
}

float getwavesLo(vec2 position) {
  float iter = 0.0;
  float frequency = 0.85;
  float timeMultiplier = 1.0;
  float weight = 1.0;
  float sumOfValues = 0.0;
  float sumOfWeights = 0.0;
  float t = u_time * 0.88;
  for (int i = 0; i < 6; i++) {
    vec2 dir = vec2(sin(iter), cos(iter));
    vec2 res = wavedx(position, dir, frequency, t * timeMultiplier);
    position += dir * res.y * weight * DRAG_MULT;
    sumOfValues += res.x * weight;
    sumOfWeights += weight;
    weight *= 0.82;
    frequency *= 1.18;
    timeMultiplier *= 1.07;
    iter += 2.3999632;
  }
  return sumOfValues / sumOfWeights;
}

float getwavesHi(vec2 position) {
  float iter = 0.0;
  float frequency = 0.85;
  float timeMultiplier = 1.0;
  float weight = 1.0;
  float sumOfValues = 0.0;
  float sumOfWeights = 0.0;
  float t = u_time * 0.88;
  for (int i = 0; i < 12; i++) {
    vec2 dir = vec2(sin(iter), cos(iter));
    vec2 res = wavedx(position, dir, frequency, t * timeMultiplier);
    position += dir * res.y * weight * DRAG_MULT;
    sumOfValues += res.x * weight;
    sumOfWeights += weight;
    weight *= 0.82;
    frequency *= 1.19;
    timeMultiplier *= 1.075;
    iter += 2.3999632;
  }
  return sumOfValues / sumOfWeights;
}

// Fast smooth heightfield raymarch + 4-step binary refinement (zero banding, ~3x faster)
float raymarchwater(vec3 camera, vec3 start, vec3 end, float depth) {
  float distA = distance(camera, start);
  float distB = distance(camera, end);
  vec3 dir = normalize(end - start);
  float prevD = distA;
  float prevDiff = 1.0;
  for (int i = 0; i < 14; i++) {
    float frac = float(i) / 13.0;
    float d = mix(distA, distB, frac);
    vec3 p = camera + dir * d;
    float h = getwavesLo(p.xz) * depth - depth;
    float diff = p.y - h;
    if (diff <= 0.0) {
      float lo = prevD;
      float hi = d;
      for (int j = 0; j < 4; j++) {
        float mid = 0.5 * (lo + hi);
        vec3 pm = camera + dir * mid;
        float hm = getwavesLo(pm.xz) * depth - depth;
        if (pm.y - hm <= 0.0) {
          hi = mid;
        } else {
          lo = mid;
        }
      }
      return 0.5 * (lo + hi);
    }
    prevD = d;
    prevDiff = diff;
  }
  return prevDiff <= 0.05 ? distB : distA;
}

// Fast 3-tap normal calculation (25% cheaper than 4-tap with crisp crests)
vec3 getNormal(vec2 pos, float e, float depth) {
  float hC = getwavesHi(pos) * depth;
  float hR = getwavesHi(pos + vec2(e, 0.0)) * depth;
  float hU = getwavesHi(pos + vec2(0.0, e)) * depth;
  return normalize(vec3(hC - hR, e, hC - hU));
}

mat3 rotX(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

mat3 rotY(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

vec3 getAtmosphere(vec3 dir, vec3 lightDir) {
  float elev = clamp(dir.y, 0.0, 1.0);
  vec3 zenithColor  = vec3(0.0020, 0.0075, 0.0290);
  vec3 midSkyColor  = vec3(0.0055, 0.0210, 0.0720);
  vec3 horizonColor = vec3(0.0240, 0.0760, 0.1950);
  vec3 glowColor    = vec3(0.1150, 0.2450, 0.4900);

  vec3 sky = mix(horizonColor, midSkyColor, smoothstep(0.0, 0.26, elev));
  sky = mix(sky, zenithColor, smoothstep(0.14, 0.80, elev));

  float horizonBand = pow(1.0 - elev, 8.0);
  sky += vec3(0.018, 0.052, 0.125) * horizonBand;

  float sunDot = max(dot(dir, lightDir), 0.0);
  float halo = pow(sunDot, 16.0) * 0.22 + pow(sunDot, 120.0) * 0.42;
  sky += glowColor * halo * (0.55 + 0.45 * (1.0 - elev));

  if (dir.y > 0.02) {
    vec2 cloudUV = dir.xz / (dir.y + 0.18) * 1.45 + vec2(u_time * 0.011, u_time * 0.004);
    float c1 = vnoise(cloudUV * 1.4);
    float c2 = vnoise(cloudUV * 3.1 + 4.2);
    float clouds = smoothstep(0.45, 0.85, c1 * 0.65 + c2 * 0.35);
    float cloudMask = smoothstep(0.02, 0.18, dir.y) * smoothstep(0.68, 0.16, dir.y);
    sky += vec3(0.022, 0.058, 0.135) * clouds * cloudMask * 0.35;
  }

  return sky;
}

float intersectPlane(vec3 origin, vec3 dir, vec3 point, vec3 normal) {
  return clamp(dot(point - origin, normal) / dot(dir, normal), -1.0, 9991999.0);
}

vec3 acesToneMap(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 res = max(u_resolution, vec2(1.0));
  vec2 uv = (gl_FragCoord.xy / res) * 2.0 - 1.0;
  float aspect = res.x / res.y;
  vec2 mouseNorm = (u_mouse / res) - 0.5;

  float yaw   = mouseNorm.x * 0.20;
  float pitch = -0.155 + mouseNorm.y * 0.05;
  vec3 ray = normalize(vec3(uv.x * aspect * 0.72, uv.y * 0.72, 1.0));
  ray = normalize(rotY(yaw) * rotX(pitch) * ray);

  vec3 lightDir = normalize(vec3(0.28 + mouseNorm.x * 0.20, 0.21, 1.0));
  vec3 origin = vec3(mouseNorm.x * 1.5 + sin(u_time * 0.35) * 0.35, 2.30 + sin(u_time * 0.7) * 0.10, u_time * 0.9);

  vec3 col;
  if (ray.y >= -0.002) {
    col = getAtmosphere(ray, lightDir);
  } else {
    float hiHit = intersectPlane(origin, ray, vec3(0.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0));
    float loHit = intersectPlane(origin, ray, vec3(0.0, -WATER_DEPTH, 0.0), vec3(0.0, 1.0, 0.0));
    vec3 hiPos = origin + ray * hiHit;
    vec3 loPos = origin + ray * loHit;

    float dist = raymarchwater(origin, hiPos, loPos, WATER_DEPTH);
    vec3 waterHit = origin + ray * dist;

    float eps = max(0.0045, 0.0014 * dist);
    vec3 N = getNormal(waterHit.xz, eps, WATER_DEPTH);
    float horizonFade = clamp(1.0 - dist * 0.0072, 0.0, 1.0);
    N = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.30 + 0.70 * horizonFade));

    float ndotv = max(dot(N, -ray), 0.0);
    float fresnel = 0.04 + 0.96 * pow(1.0 - ndotv, 4.0);

    vec3 R = normalize(reflect(ray, N));
    R.y = max(R.y, 0.015);
    vec3 reflection = getAtmosphere(R, lightDir);

    float waveH = clamp((waterHit.y + WATER_DEPTH) / WATER_DEPTH, 0.0, 1.0);
    float sss = pow(max(dot(ray, lightDir), 0.0), 3.0) * 0.45 + 0.55;
    float crestLight = smoothstep(0.32, 0.96, waveH);

    vec3 deepNavy    = vec3(0.0022, 0.0105, 0.0360);
    vec3 royalAegean = vec3(0.0075, 0.0340, 0.1050);
    vec3 sapphireSSS = vec3(0.0220, 0.0950, 0.2550);

    vec3 scatter = mix(deepNavy, royalAegean, 0.35 + 0.65 * waveH);
    scatter += sapphireSSS * crestLight * sss * (0.55 + 0.50 * max(dot(N, lightDir), 0.0));

    vec3 sea = mix(scatter, reflection, clamp(fresnel * 0.86, 0.0, 0.90));

    vec3 H = normalize(lightDir - ray);
    float specSharp = pow(max(dot(N, H), 0.0), 420.0);
    float specMid   = pow(max(dot(N, H), 0.0), 85.0);
    vec3 glintColor = vec3(0.72, 0.85, 1.0);
    sea += glintColor * (specSharp * 1.15 + specMid * 0.16) * (0.35 + 0.65 * horizonFade);

    float foamMask = smoothstep(0.80, 0.98, waveH) * smoothstep(0.38, 0.88, vnoise(waterHit.xz * 3.0 + u_time * 0.18));
    sea = mix(sea, vec3(0.46, 0.64, 0.92), foamMask * 0.45 * horizonFade);

    float fog = 1.0 - exp(-dist * 0.0105);
    vec3 fogColor = getAtmosphere(normalize(vec3(ray.x, max(ray.y, 0.015), ray.z)), lightDir);
    col = mix(sea, fogColor, clamp(fog, 0.0, 1.0));
  }

  col = acesToneMap(col * 1.10);
  col = pow(col, vec3(1.0 / 2.2));
  col = mix(col, col * vec3(0.92, 0.98, 1.10), 0.30);

  float dn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (dn - 0.5) / 255.0;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export function OceanShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const rawDpr = window.devicePixelRatio || 1;
      const rectW = canvas.clientWidth || window.innerWidth || 1280;
      const rectH = canvas.clientHeight || window.innerHeight || 720;
      // Keep ocean sharp while preventing huge 4K/2x DPR fillrate spikes on laptop GPUs
      const dpr = rectW >= 1440 ? Math.min(rawDpr, 1.0) : Math.min(rawDpr, 1.25);
      const w = Math.max(1, Math.round(rectW * dpr));
      const h = Math.max(1, Math.round(rectH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    observer?.observe(canvas);
    syncSize();

    const gl =
      canvas.getContext("webgl", {
        antialias: false,
        powerPreference: "high-performance",
      }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) {
      observer?.disconnect();
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vShader = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fShader = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vShader || !fShader) {
      observer?.disconnect();
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      observer?.disconnect();
      return;
    }
    gl.attachShader(prog, vShader);
    gl.attachShader(prog, fShader);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      observer?.disconnect();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeScale = reduced ? 0.3 : 1.0;

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState !== "hidden";

    const render = (t: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      if (!observer) syncSize();

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, t * 0.001 * timeScale + 4.2);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // Fixed center coordinates: cursor movement does not shift the ocean or moonlight
      gl.uniform2f(uMouse, canvas.width * 0.5, canvas.height * 0.5);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    };

    const resumeIfNeeded = () => {
      if (isVisible && isTabVisible && rafId === 0) {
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
      observer?.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full block pointer-events-none"
    />
  );
}
