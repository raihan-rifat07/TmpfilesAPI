"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { EffectsCanvas } from "./effects/EffectsCanvas";
import { EffectsToggle } from "./effects/EffectsToggle";
import {
  DEFAULT_EFFECT_SETTINGS,
  EFFECT_STORAGE_KEY,
  parseEffectSettings,
  type EffectSettings,
} from "@/src/lib/effects";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [effects, setEffects] = useState<EffectSettings>(DEFAULT_EFFECT_SETTINGS);

  // Load the persisted effect choice (default: off) after mount.
  useEffect(() => {
    try {
      setEffects(parseEffectSettings(window.localStorage.getItem(EFFECT_STORAGE_KEY)));
    } catch {
      // localStorage unavailable — stay with the default (off).
    }
  }, []);

  const onEffectsChange = (next: EffectSettings) => {
    setEffects(next);
    try {
      window.localStorage.setItem(EFFECT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Non-fatal: the effect still applies for this session.
    }
  };

  return (
    <div className="app-shell">
      <EffectsCanvas settings={effects} />
      <header className="nav-wrap">
        <div className="nav-glass">
          <Link href="/" className="brand" aria-label="tmpfiles home" onClick={() => setOpen(false)}>
            <span className="brand-dot">t</span>
            <span>tmp<span className="brand-accent">files</span></span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            <Link href="/#upload" className={pathname === "/" ? "nav-link active" : "nav-link"}>Upload</Link>
            <a href="https://tmpfiles.org" target="_blank" rel="noreferrer" className="nav-link">tmpfiles.org ↗</a>
          </nav>
          <div className="nav-actions">
            <span className="expire-note">⏱ Expires in 1h by default</span>
            <Link className="upload-nav" href="/#upload"><UploadCloud size={16}/> Upload</Link>
            <EffectsToggle settings={effects} onChange={onEffectsChange} />
            <button className="mobile-toggle" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </div>
        {open && (
          <div className={`mobile-menu${open ? " open" : ""}`}>
            <Link href="/#upload" onClick={() => setOpen(false)}><UploadCloud size={15}/> Start an upload</Link>
            <a href="https://tmpfiles.org" target="_blank" rel="noreferrer">tmpfiles.org ↗</a>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="footer container">
        <div className="footer-brand"><span className="brand-dot">t</span><span>tmpfiles</span></div>
        <div className="footer-copy">Independent TypeScript client · guest upload · self-deleting links</div>
        <div className="footer-links"><a href="https://tmpfiles.org" target="_blank" rel="noreferrer">tmpfiles.org</a></div>
      </footer>
    </div>
  );
}
