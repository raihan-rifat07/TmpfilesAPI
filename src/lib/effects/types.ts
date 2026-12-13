/** Shared types for the canvas effects engine. */

export type EffectKind = "off" | "sakura" | "snow";

export interface EffectSettings {
  kind: EffectKind;
  /** Particle count, clamped to 20–100 by the engine. */
  density: number;
}

export const EFFECT_STORAGE_KEY = "tmpfiles.effects";

export const DEFAULT_EFFECT_SETTINGS: EffectSettings = {
  kind: "off",
  density: 50,
};

export const MIN_DENSITY = 20;
export const MAX_DENSITY = 100;

export function clampDensity(n: number): number {
  if (!Number.isFinite(n)) return DEFAULT_EFFECT_SETTINGS.density;
  return Math.min(MAX_DENSITY, Math.max(MIN_DENSITY, Math.round(n)));
}

export function parseEffectSettings(raw: string | null): EffectSettings {
  if (!raw) return { ...DEFAULT_EFFECT_SETTINGS };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return { ...DEFAULT_EFFECT_SETTINGS };
    const { kind, density } = parsed as Partial<EffectSettings>;
    return {
      kind: kind === "sakura" || kind === "snow" ? kind : "off",
      density: clampDensity(typeof density === "number" ? density : DEFAULT_EFFECT_SETTINGS.density),
    };
  } catch {
    return { ...DEFAULT_EFFECT_SETTINGS };
  }
}
