/** Particle model: spawn, drift and sway for sakura petals and snowflakes. */

import type { EffectKind } from "./types";

/** Pink palette for sakura petals. Snow uses white. */
const PETAL_COLORS = ["#f9a8d4", "#f472b6", "#fbcfe8", "#fda4af", "#f8b4d9"];

export interface Particle {
  x: number;
  y: number;
  /** Base radius in px (petal length is ~2x this). */
  size: number;
  /** Vertical speed, px per second. */
  fallSpeed: number;
  /** Horizontal sway amplitude in px. */
  swayAmp: number;
  /** Sway oscillation speed, radians per second. */
  swaySpeed: number;
  /** Current sway phase, radians. */
  swayPhase: number;
  /** Rotation in radians (petals only). */
  rotation: number;
  /** Rotation speed, radians per second. */
  rotSpeed: number;
  /** 0–1 opacity. */
  opacity: number;
  /** Fill color. */
  color: string;
  /** Base x the sway oscillates around. */
  anchorX: number;
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function spawnParticle(kind: Exclude<EffectKind, "off">, width: number, height: number, fromTop = false): Particle {
  const size = kind === "sakura" ? rand(5, 10) : rand(2, 5.5);
  const x = rand(0, width);
  const y = fromTop ? rand(-height * 0.2, -size) : rand(-size, height);
  return {
    x,
    y,
    size,
    fallSpeed: kind === "sakura" ? rand(28, 62) : rand(18, 48),
    swayAmp: kind === "sakura" ? rand(18, 55) : rand(8, 30),
    swaySpeed: rand(0.6, 1.6),
    swayPhase: rand(0, Math.PI * 2),
    rotation: rand(0, Math.PI * 2),
    rotSpeed: kind === "sakura" ? rand(-1.2, 1.2) : 0,
    opacity: kind === "sakura" ? rand(0.75, 1) : rand(0.5, 0.95),
    color: kind === "sakura" ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)] : "#ffffff",
    anchorX: x,
  };
}

/**
 * Advance one particle by `dt` seconds. `wind` is the current global wind
 * in px/s (positive blows right). Returns false when the particle has
 * fallen off the bottom and should be respawned at the top.
 */
export function stepParticle(p: Particle, dt: number, wind: number, width: number, height: number): boolean {
  p.swayPhase += p.swaySpeed * dt;
  p.rotation += p.rotSpeed * dt;
  p.y += p.fallSpeed * dt;
  p.anchorX += wind * dt;
  // Wrap the anchor horizontally so a steady wind never pushes everything off-screen.
  if (p.anchorX < -80) p.anchorX += width + 160;
  if (p.anchorX > width + 80) p.anchorX -= width + 160;
  p.x = p.anchorX + Math.sin(p.swayPhase) * p.swayAmp;
  return p.y < height + p.size * 2;
}
