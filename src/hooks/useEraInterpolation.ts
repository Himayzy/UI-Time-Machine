import { useMemo } from "react";
import { ERA_DATA } from "../data/eras";
import type {DesignTokens} from "../data/eras"

// ─── Colour helpers ───────────────────────────────────────────────────────────
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function lerpColor(a: string, b: string, t: number): string {
  if (a.startsWith("rgba") || a.startsWith("rgb")) return t < 0.5 ? a : b;
  try {
    const [r1, g1, b1] = hexToRgb(a);
    const [r2, g2, b2] = hexToRgb(b);
    return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
  } catch {
    return t < 0.5 ? a : b;
  }
}

function lerpPx(a: string, b: string, t: number): string {
  const va = parseFloat(a);
  const vb = parseFloat(b);
  if (isNaN(va) || isNaN(vb)) return t < 0.5 ? a : b;
  return `${va + (vb - va) * t}px`;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// ─── Era breakpoints ──────────────────────────────────────────────────────────
const BREAKPOINTS = [2010, 2015, 2020, 2030];

function getSegment(year: number): { from: number; to: number; t: number } {
  const clamped = Math.max(2010, Math.min(2030, year));
  for (let i = 0; i < BREAKPOINTS.length - 1; i++) {
    const from = BREAKPOINTS[i];
    const to = BREAKPOINTS[i + 1];
    if (clamped >= from && clamped <= to) {
      const t = (clamped - from) / (to - from);
      // ease in-out
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      return { from, to, t: eased };
    }
  }
  return { from: 2020, to: 2030, t: 1 };
}

// ─── Main interpolation ───────────────────────────────────────────────────────
export function interpolateTokens(year: number): DesignTokens {
  const { from, to, t } = getSegment(year);
  const A = ERA_DATA[from].tokens;
  const B = ERA_DATA[to].tokens;

  const colorKeys: (keyof DesignTokens)[] = [
    "primaryColor", "secondaryColor", "bgColor", "textColor",
    "mutedColor", "accentColor",
  ];
  const pxKeys: (keyof DesignTokens)[] = ["borderRadius", "buttonRadius"];
  const discreteKeys: (keyof DesignTokens)[] = [
    "surfaceColor", "borderColor", "shadow", "cardShadow",
    "fontFamily", "headingFont", "fontWeight", "letterSpacing",
    "buttonStyle", "navStyle",
  ];

  const result: Partial<DesignTokens> = {};

  for (const key of colorKeys) {
    result[key] = lerpColor(A[key] as string, B[key] as string, t) as never;
  }
  for (const key of pxKeys) {
    result[key] = lerpPx(A[key] as string, B[key] as string, t) as never;
  }
  for (const key of discreteKeys) {
    result[key] = (t < 0.5 ? A[key] : B[key]) as never;
  }

  // font size lerp
  const fsA = parseFloat(A.fontSize);
  const fsB = parseFloat(B.fontSize);
  result.fontSize = `${lerp(fsA, fsB, t).toFixed(1)}px`;

  return result as DesignTokens;
}

// ─── Which era label for a given year ────────────────────────────────────────
export function getEraLabel(year: number): string {
  if (year <= 2012) return "Skeuomorphic";
  if (year <= 2017) return "Material Design";
  if (year <= 2024) return "Glassmorphism";
  return "Neural Interface";
}

export function getEraAccent(year: number): string {
  const { from, to, t } = getSegment(year);
  return lerpColor(ERA_DATA[from].accent, ERA_DATA[to].accent, t);
}

export function getNearestEraYear(year: number): number {
  const distances = BREAKPOINTS.map((y) => ({ y, d: Math.abs(y - year) }));
  distances.sort((a, b) => a.d - b.d);
  return distances[0].y;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useEraInterpolation(year: number) {
  return useMemo(() => {
    const tokens = interpolateTokens(year);
    const label = getEraLabel(year);
    const accent = getEraAccent(year);
    const nearestYear = getNearestEraYear(year);
    return { tokens, label, accent, nearestYear };
  }, [year]);
}