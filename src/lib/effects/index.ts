/** Barrel export for the effects engine. */
export { EffectsEngine } from "./engine";
export { spawnParticle, stepParticle } from "./particles";
export type { Particle } from "./particles";
export { drawPetal, drawFlake } from "./renderer";
export {
  EFFECT_STORAGE_KEY,
  DEFAULT_EFFECT_SETTINGS,
  MIN_DENSITY,
  MAX_DENSITY,
  clampDensity,
  parseEffectSettings,
} from "./types";
export type { EffectKind, EffectSettings } from "./types";
