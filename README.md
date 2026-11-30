# tmpfiles — guest file uploader

A clean, minimal guest uploader for **https://tmpfiles.org**, with the SfileX
design (same layout, fonts and upload card as the SfileUploaderAPI suite —
hero, floating glass nav, upload card, feature grid).

- Guest upload, no account, no API key.
- Guest cap: **100 MB** per file. Deleted after 1 hour by default (expire 60–172800s).
- Any file type.
- One API route: `POST /api/upload` (multipart `file`, `expireSeconds?` for
  tmpfiles) → `{ ok, shareUrl, directUrl?, deleteUrl?, note? }`.
- `GET /api/health` for deploy smoke checks.

## Provider protocol

Official API docs (`https://tmpfiles.org/api`, read live 2026-11-30):

- `POST https://tmpfiles.org/api/v1/upload`, form field `file` (max 100 MB), optional `expire` seconds (60–172800, default 3600).
- Response: `{ "status": "success", "data": { "url": "https://tmpfiles.org/<id>/<name>" } }`.
- The returned URL is a **preview page**, not the file. The direct link is inside it: `https://tmpfiles.org/dl/<token>/<id>/<name>` — the token is minted fresh on every preview-page view.

**Verified 2026-11-30:** 68 B PNG uploaded (200) → preview URL → `/dl/<token>/…` downloaded **byte-identical**, through the API and through this app's UI. One quirk fixed: the preview-page GET throws transiently inside the Next.js server while the upload POST succeeds, so the resolver retries 3× before falling back to the preview URL.

## Verification

VERIFIED end to end (2026-11-30): upload + direct /dl/ download byte-identical, API and UI.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Deploy (Render)

Blueprint included (`render.yaml`, Docker). No env vars are required — the
provider URL has a sane default; see `.env.example` to override it.

## Stack

Next.js 15 / React 19 / TypeScript, no database, no storage — files go
straight to the provider.
