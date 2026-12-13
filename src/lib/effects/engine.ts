/**
 * EffectsEngine — a small zero-dependency canvas particle engine.
 *
 * Owns the animation loop, particle set, resize handling, wind and the
 * pause-on-hidden / reduced-motion behaviour. It knows nothing about React;
 * see `EffectsCanvas` for the component wrapper.
 */

import { clampDensity, type EffectKind, type EffectSettings } from "./types";
import { spawnParticle, stepParticle, type Particle } from "./particles";
import { drawFlake, drawPetal } from "./renderer";

const MAX_DPR = 2;

export class EffectsEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private kind: EffectKind = "off";
  private density = 50;
  private rafId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private running = false;
  private destroyed = false;
  private width = 0;
  private height = 0;
  private reducedMotion: MediaQueryList | null = null;

  private onResize = () => this.resize();

  private onVisibilityChange = () => {
    if (document.hidden) this.stopLoop();
    else if (this.kind !== "off" && !this.reducedMotion?.matches) this.startLoop();
  };

  private onReducedMotionChange = () => {
    if (this.reducedMotion?.matches) this.stopLoop();
    else if (this.kind !== "off" && !document.hidden) this.startLoop();
  };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("EffectsEngine: 2d canvas context unavailable");
    this.ctx = ctx;
    this.resize();
    window.addEventListener("resize", this.onResize);
    if (typeof window.matchMedia === "function") {
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reducedMotion.addEventListener("change", this.onReducedMotionChange);
    }
    document.addEventListener("visibilitychange", this.onVisibilityChange);
  }

  /** Apply new settings; starting/stopping the loop as needed. */
  setSettings(settings: EffectSettings): void {
    const kindChanged = settings.kind !== this.kind;
    this.kind = settings.kind;
    const density = clampDensity(settings.density);
    if (density !== this.density || kindChanged) {
      this.density = density;
      this.syncParticleCount();
    }
    if (this.kind === "off" || this.reducedMotion?.matches) {
      this.stopLoop();
      this.clear();
    } else if (!document.hidden) {
      this.startLoop();
    }
  }

  destroy(): void {
    this.destroyed = true;
    this.stopLoop();
    window.removeEventListener("resize", this.onResize);
    this.reducedMotion?.removeEventListener("change", this.onReducedMotionChange);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.clear();
  }

  private resize(): void {
    // The canvas is fixed to the viewport (inset: 0, 100vw/100vh), so size
    // from the viewport — not from the parent, which is the full page height.
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    this.width = Math.max(1, window.innerWidth);
    this.height = Math.max(1, window.innerHeight);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.syncParticleCount();
  }

  private syncParticleCount(): void {
    if (this.kind === "off") {
      this.particles = [];
      return;
    }
    while (this.particles.length < this.density) {
      this.particles.push(spawnParticle(this.kind, this.width, this.height));
    }
    this.particles.length = Math.min(this.particles.length, this.density);
  }

  private startLoop(): void {
    if (this.running || this.destroyed) return;
    this.running = true;
    this.lastTime = performance.now();
    const tick = (now: number) => {
      if (!this.running) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.elapsed += dt;
      this.frame(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  private clear(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  /** Slowly oscillating global wind, px/s, shared by all particles. */
  private wind(): number {
    return Math.sin(this.elapsed * 0.25) * 22 + Math.sin(this.elapsed * 0.07) * 10;
  }

  private frame(dt: number): void {
    const kind = this.kind;
    if (kind === "off") return;
    const wind = this.wind();
    this.clear();
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!stepParticle(p, dt, wind, this.width, this.height)) {
        this.particles[i] = spawnParticle(kind, this.width, this.height, true);
        continue;
      }
      if (kind === "sakura") drawPetal(this.ctx, p);
      else drawFlake(this.ctx, p);
    }
  }
}
