"use client";

import Link from "next/link";
import { ArrowRight, Link2, ShieldCheck, Timer } from "lucide-react";
import { SiteShell } from "@/src/components/site-shell";
import { UploadPanel } from "@/src/components/upload-panel";

export default function Home() {
  return <SiteShell>
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">tmpfiles / Guest uploader</div>
          <h1>Share files with a <em>temporary</em> interface.</h1>
          <p className="hero-copy">A clean guest uploader for tmpfiles.org. No account, no key: pick a file, get a direct download link that expires when you say so.</p>
          <div className="hero-badges"><span className="mini-badge"><span className="mini-dot"/> Guest upload — no key</span><span className="mini-badge">Up to 100 MB</span><span className="mini-badge">Deleted after 1 hour by default (expire 60–172800s)</span></div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <div className="glow" />
          <div className="device">
            <div className="device-screen">
              <div className="device-bar"><div className="device-dots"><span/><span/><span/></div><span>tmpfiles / upload</span><span>•••</span></div>
              <div className="device-search">Drop a file, get a share link…</div>
              <div className="device-card"><strong>Temporary files, direct links — tmpfiles.org</strong><small>Guest cap 100 MB · Deleted after 1 hour by default (expire 60–172800s)</small>
                <div className="device-row"><div className="device-file"><i>FX</i><div><b>your-file.zip</b><span>100 MB max</span></div></div><span className="device-pill">share link</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section" id="upload">
      <div className="container"><div className="section-head"><div><div className="eyebrow">Start here</div><h2>Upload once. Share everywhere.</h2><p>One file, one POST, one share link — the provider's own guest flow behind a clean interface.</p></div></div><UploadPanel/></div>
    </section>

    <section className="section alt">
      <div className="container"><div className="section-head center"><div className="eyebrow">Built for shipping</div><h2>Small surface. Serious functionality.</h2><p>Each upload goes straight to the provider — no account, no key, no storage on this server.</p></div>
        <div className="feature-grid">        <article className="feature-card"><div className="feature-icon"><ShieldCheck size={18}/></div><h3>Guest upload, no key</h3><p>tmpfiles needs no account and no API key — the official upload API, proxied through /api/upload.</p></article>
        <article className="feature-card"><div className="feature-icon"><Timer size={18}/></div><h3>You pick the expiry</h3><p>Files delete after 1 hour by default; choose 1 h, 6 h, 24 h or 48 h in the uploader (expire 60–172800s).</p></article>
        <article className="feature-card"><div className="feature-icon"><Link2 size={18}/></div><h3>Direct links</h3><p>The share URL is the direct /dl/ download link — no preview page, no waiting room.</p></article></div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head split"><div><div className="eyebrow">API</div><h2>Use it from your own apps.</h2><p>One multipart POST. No auth.</p></div></div>
        <pre className="code">{`const form = new FormData();
form.set("file", file, file.name);
const res = await fetch("/api/upload", { method: "POST", body: form });
const data = await res.json(); // { ok, shareUrl, directUrl?, deleteUrl?, note? }`}</pre>
      </div>
    </section>
  </SiteShell>;
}
