"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Copy, ShieldCheck, X } from "lucide-react";
import { sileo } from "sileo";
import { FileUpload, setUploadExpireSeconds, type QueuePhase, type UploadItem } from "@/src/components/file-upload";

interface ShareResult {
  id: string;
  name: string;
  url: string;
  pageUrl?: string;
}

const EXPIRES: [string, string][] = [
  ["3600", "1 hour"],
  ["21600", "6 hours"],
  ["86400", "24 hours"],
  ["172800", "48 hours"],
];

export function UploadPanel() {
  const [expire, setExpire] = useState("3600");
  const [results, setResults] = useState<ShareResult[]>([]);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const toasted = useRef(new Set<string>());

  // The dropzone's real uploader reads this before each POST.
  useEffect(() => {
    setUploadExpireSeconds(Number(expire));
  }, [expire]);

  const handleChange = useCallback((items: UploadItem[], phase: QueuePhase) => {
    const done = items.filter((i) => i.status === "done" && i.result);
    setResults(done.map((i) => ({ id: i.id, name: i.info.name, url: i.result!.url, pageUrl: i.result!.pageUrl })));
    setFailed(items.some((i) => i.status === "failed"));
    // Toast once per finished file; retries and removes never re-toast.
    for (const item of items) {
      if (item.status === "done" && item.result && !toasted.current.has(`ok-${item.id}`)) {
        toasted.current.add(`ok-${item.id}`);
        sileo.success({ title: `Upload complete — ${item.info.name}` });
        setMessage(`Uploaded to tmpfiles — deleted after ${Math.round(Number(expire) / 60)} min.`);
      }
      if (item.status === "failed" && !toasted.current.has(`err-${item.id}`)) {
        toasted.current.add(`err-${item.id}`);
        sileo.error({ title: `${item.info.name}: ${item.error || "upload failed"}`, description: "Check your connection and tap Retry." });
      }
    }
    if (phase === "empty") setMessage("");
  }, [expire]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Link copied.");
      sileo.success({ title: "Link copied." });
    } catch {
      setMessage("Couldn't copy the link — copy it manually.");
      sileo.error({ title: "Couldn't copy link", description: "Your browser blocked clipboard access — copy the link manually." });
    }
  }

  return (
    <div className="upload-card" id="upload">
      <div className="upload-topline"><div><div className="eyebrow">Guest uploader</div><h2>Drop a file. Get a share link.</h2></div><div className="upload-chip"><ShieldCheck size={14}/> Direct upload</div></div>
      <p className="upload-sub">Temporary files, direct links — tmpfiles.org. Guest cap 100 MB — Deleted after 1 hour by default (expire 60–172800s).</p>

      <div className="fuw-wrap">
        <FileUpload accent="#6D28D9" onChange={handleChange} />
      </div>

      <div className="expire-pills" role="group" aria-label="Delete after">
        {EXPIRES.map(([v, l]) => (
          <button key={v} type="button" className={expire === v ? "on" : ""} onClick={() => setExpire(v)}>{l}</button>
        ))}
      </div>

      {message && <div className={`upload-message ${failed ? "error" : results.length ? "success" : ""}`}>{results.length ? <CheckCircle2 size={16}/> : failed ? <X size={16}/> : <ShieldCheck size={16}/>}<span>{message}</span></div>}

      {results.map((r) => (
        <div className="share-result" key={r.id}>
          <div><span>Share URL · {r.name}</span><a href={r.url} target="_blank" rel="noreferrer">{r.url}</a></div>
          <button className="button ghost" onClick={() => void copy(r.url)}><Copy size={15}/> Copy</button>
        </div>
      ))}
    </div>
  );
}
