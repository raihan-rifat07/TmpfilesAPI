"use client";

import { Link2, ShieldCheck, Timer } from "lucide-react";
import { SiteShell } from "@/src/components/site-shell";
import { UploadPanel } from "@/src/components/upload-panel";

export default function Home() {
  return <SiteShell>
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">tmpfiles.org — temporary files</div>
          <h1>Share it now.<br/><em>Gone</em> when you say so.</h1>
          <p className="hero-copy">A clean guest uploader for tmpfiles.org. Pick a file, pick how long it lives, get a direct download link. No account, no key.</p>
          <div className="hero-badges">
            <span className="mini-badge"><span className="mini-dot"/> Guest upload — no key</span>
            <span className="mini-badge">Up to 100 MB</span>
            <span className="mini-badge">You pick the expiry</span>
          </div>
        </div>
        <div className="timer-card">
          <div className="label">Default lifetime</div>
          <div className="timer-big">60:00</div>
          <p className="timer-sub">Minutes left before the file auto-deletes. Choose longer when you upload.</p>
          <div className="timer-chips"><span className="on">1 hour</span><span>6 hours</span><span>24 hours</span><span>48 hours</span></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container"><UploadPanel/></div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head center">
          <div className="eyebrow">Built for shipping</div>
          <h2>Small surface. Serious functionality.</h2>
          <p>Each upload goes straight to the provider — no account, no key, no storage on this server.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon"><ShieldCheck size={18}/></div><h3>Guest upload, no key</h3><p>tmpfiles needs no account and no API key — the official upload API, proxied through /api/upload.</p></article>
          <article className="feature-card"><div className="feature-icon"><Timer size={18}/></div><h3>You pick the expiry</h3><p>Files delete after 1 hour by default; choose 1 h, 6 h, 24 h or 48 h in the uploader.</p></article>
          <article className="feature-card"><div className="feature-icon"><Link2 size={18}/></div><h3>Direct links</h3><p>The share URL is the direct /dl/ download link — no preview page, no waiting room.</p></article>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">API</div>
          <h2>Use it from your own apps.</h2>
          <p>One multipart POST. No auth.</p>
        </div>
        <pre className="code">{`const form = new FormData();
form.set("file", file, file.name);
form.set("expireSeconds", "3600");
const res = await fetch("/api/upload", { method: "POST", body: form });
const data = await res.json(); // { ok, shareUrl, directUrl, pageUrl, note }`}</pre>
      </div>
    </section>
  </SiteShell>;
}
