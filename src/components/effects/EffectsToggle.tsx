"use client";

import { useEffect, useRef, useState } from "react";
import { Settings2 } from "lucide-react";
import { MAX_DENSITY, MIN_DENSITY, type EffectKind, type EffectSettings } from "@/src/lib/effects";
import "./effects.css";

const OPTIONS: { kind: EffectKind; label: string }[] = [
  { kind: "off", label: "Off" },
  { kind: "sakura", label: "Sakura" },
  { kind: "snow", label: "Snow" },
];

export function EffectsToggle({
  settings,
  onChange,
}: {
  settings: EffectSettings;
  onChange: (next: EffectSettings) => void;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the popover on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open ]);

  return (
    <div className="effects-toggle" ref={menuRef}>
      <button
        type="button"
        className="effects-gear"
        onClick={() => setOpen((v) => !v)}
        aria-label="Effects settings"
        aria-expanded={open}
        aria-haspopup="menu"
        title="Effects: sakura / snow"
      >
        <Settings2 size={18} />
      </button>
      {open && (
        <div className="effects-menu" role="menu" aria-label="Canvas effects">
          <div className="effects-menu-title">Effects</div>
          <div className="effects-options" role="group" aria-label="Effect">
            {OPTIONS.map((opt) => (
              <button
                key={opt.kind}
                type="button"
                role="menuitemradio"
                aria-checked={settings.kind === opt.kind}
                className={`effects-option${settings.kind === opt.kind ? " active" : ""}`}
                onClick={() => onChange({ ...settings, kind: opt.kind })}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <label className="effects-density" htmlFor="effects-density">
            <span>Density</span>
            <span className="effects-density-value">{settings.density}</span>
          </label>
          <input
            id="effects-density"
            className="effects-slider"
            type="range"
            min={MIN_DENSITY}
            max={MAX_DENSITY}
            step={1}
            value={settings.density}
            disabled={settings.kind === "off"}
            onChange={(e) => onChange({ ...settings, density: Number(e.target.value) })}
            aria-label="Effect density"
          />
        </div>
      )}
    </div>
  );
}
