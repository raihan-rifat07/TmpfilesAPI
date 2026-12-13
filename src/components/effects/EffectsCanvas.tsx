"use client";

import { useEffect, useRef } from "react";
import { EffectsEngine, type EffectSettings } from "@/src/lib/effects";

/**
 * Full-viewport canvas overlay for the sakura/snow effect.
 * pointer-events: none, sits under the sticky header (z-index 15 vs nav 20).
 */
export function EffectsCanvas({ settings }: { settings: EffectSettings }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<EffectsEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new EffectsEngine(canvas);
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setSettings(settings);
  }, [settings]);

  return (
    <canvas
      ref={canvasRef}
      className="effects-canvas"
      aria-hidden="true"
    />
  );
}
