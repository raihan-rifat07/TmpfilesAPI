<!-- ==================== HEADER ==================== -->

<p align="center">
  <img src="public/favicon.svg" alt="TmpfilesAPI Logo" width="110">
</p>

<h1 align="center">TmpfilesAPI</h1>

<p align="center">
  <strong>Share it now. Gone when you say so.</strong>
</p>

<p align="center">
  A clean, airy guest uploader for <a href="https://tmpfiles.org">tmpfiles.org</a> — no account, no API key, up to 100 MB per file, and you pick the expiry.
</p>

<p align="center">
  <a href="https://github.com/raihan-rifat07/TmpfilesAPI">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/raihan-rifat07/TmpfilesAPI?style=for-the-badge&logo=github&label=Stars" alt="Stars">
  <img src="https://img.shields.io/github/forks/raihan-rifat07/TmpfilesAPI?style=for-the-badge&logo=github&label=Forks" alt="Forks">
  <img src="https://img.shields.io/github/issues/raihan-rifat07/TmpfilesAPI?style=for-the-badge&label=Issues" alt="Issues">
  <img src="https://img.shields.io/github/last-commit/raihan-rifat07/TmpfilesAPI?style=for-the-badge&label=Last Commit" alt="Last Commit">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5.2-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19.1.1-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-%3E%3D%2020-3c873a?style=flat-square&logo=node.js&logoColor=white" alt="Node">
  <img src="https://img.shields.io/badge/provider-tmpfiles.org-6D28D9?style=flat-square" alt="Provider">
  <img src="https://img.shields.io/badge/guest%20cap-100%20MB-6D28D9?style=flat-square" alt="Guest cap">
  <img src="https://img.shields.io/badge/deploy-Render%20%7C%20Docker-0ea5e9?style=flat-square" alt="Deploy">
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#api-reference">API Reference</a> ·
  <a href="#provider-protocol">Provider Protocol</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#self-hosting">Self-Hosting</a> ·
  <a href="#limitations">Limitations</a> ·
  <a href="#changelog">Changelog</a>
</p>

---

## Screenshots

Fresh shots of the current UI, taken from a local run (2026-12-13).

![Upload — timer card, expiry pills and cloud dropzone, desktop](docs/screenshots/upload-1440.png)
![Upload in progress — real per-file progress, desktop](docs/screenshots/upload-queue-1440.png)
![Effects menu — Off / Sakura / Snow + density, desktop](docs/screenshots/effects-toggle-1440.png)
![Sakura petals falling, desktop](docs/screenshots/effects-sakura-1440.png)
![Snowfall, desktop](docs/screenshots/effects-snow-1440.png)
![Upload — mobile](docs/screenshots/upload-360.png)

## Overview

**TmpfilesAPI** is a single-purpose guest uploader for [tmpfiles.org](https://tmpfiles.org). The web UI is light lavender with a violet gradient (`#6D28D9 → #2563EB`), a timer card showing the default 60:00 lifetime, and expiry pills for 1 h / 6 h / 24 h / 48 h. The backend is one API route that proxies the file straight to tmpfiles — nothing is stored on this server: no database, no disk storage, no accounts.

The share URL is the **direct download link** (`https://tmpfiles.org/dl/<token>/<id>/<name>`) — no preview page, no waiting room. The file auto-deletes after the expiry you choose.

> **Live demo:** none linked — the Render service (`tmpfilesapi.onrender.com`) returned 404 on `/api/health` when checked on 2026-12-01, and again on 2026-12-05 (both `/` and `/api/health` return 404), so no Live Demo button is included rather than linking a dead URL. Deploy it yourself with the [Render blueprint](#self-hosting) and the health check will tell you it is up.

### Project Highlights

| Component | Technology |
|---|---|
| Framework | Next.js 15.5.2 (App Router) |
| Frontend | React 19.1.1 + TypeScript 5.9.2 |
| Styling | Plain CSS, Plus Jakarta Sans |
| Upload API | `POST /api/upload` (multipart) |
| Health Probe | `GET /api/health` |
| Provider | tmpfiles.org official upload API |
| Storage | None — no database, no disk, no accounts |
| Deployment | Render blueprint (Docker) or Docker directly |

## Features

### Upload

| Feature | Details |
|---|---|
| Drag and drop | Cloud dropzone — drop files anywhere on the well, or click to pick them; multi-file queue with real per-file progress, retry and remove |
| Any file type | Images, video, audio, documents, archives — no allowlist |
| 100 MB guest cap | Oversize files are rejected up front with a clear message |
| You pick the expiry | 1 h, 6 h, 24 h or 48 h pills in the uploader (60–172800 s via the API); default 1 hour |
| Live progress | Real upload progress from the actual upload (no simulated progress): progress bar with stage label (`idle → uploading → done / error`) and per-file share URLs |
| One-click copy | Copy the share link to the clipboard; toast confirms or tells you to copy manually |
| Toasts | Sileo toasts for success, copy, and error states |

### Interface

| Feature | Details |
|---|---|
| Light lavender design | Airy light surfaces, violet gradient accent, Plus Jakarta Sans |
| Timer card | Big `60:00` countdown showing the default lifetime before the file auto-deletes |
| Expiry pills | 1 hour / 6 hours / 24 hours / 48 hours, selectable before upload |
| Responsive | Single-column layout that works on desktop and mobile |
| Lucide icons | No emoji anywhere in the UI |

### Appearance

| Feature | Details |
|---|---|
| Canvas effects | Falling sakura petals or snowfall from the gear button in the header — Off / Sakura / Snow with a density slider (20–100 particles) |
| Persistent choice | The effect and density are saved in the browser and restored on the next visit; off by default |
| Respects the user | The animation pauses on a hidden tab and stays off when reduced motion is preferred; the canvas never blocks clicks |

### API

| Feature | Details |
|---|---|
| One upload route | `POST /api/upload`, multipart `file` + optional `expireSeconds` |
| Health probe | `GET /api/health` for deploy smoke checks |
| No auth | No token, key, or session needed for either endpoint |
| Direct-link resolution | The server resolves the `/dl/` direct link from the preview page (3 retries), falling back to the preview URL |
| Structured errors | `{ ok: false, error }` with honest HTTP status codes (see [API reference](#api-reference)) |

### Deployment

| Feature | Details |
|---|---|
| Render blueprint | `render.yaml` — Docker, free plan, `/api/health` health check |
| Docker | Multi-stage `node:20-alpine` build, Next.js standalone output |
| Zero required env vars | The provider URL has a sane default; see [Configuration](#configuration) |

## Architecture

```mermaid
flowchart LR
    subgraph Client
        UI[Web UI
        light lavender · timer card · expiry pills · drag & drop]
        Q[Upload queue
        file-upload/ cloud well
        XHR · real progress]
        FX[Effects
        canvas engine + gear menu
        Off / Sakura / Snow · localStorage]
    end

    UI --> Q
    UI --> FX
    Q -->|multipart file + expireSeconds| API

    subgraph TmpfilesAPI - Next.js 15
        API[POST /api/upload
        400 empty · 413 over 100 MB · clamp 60–172800 s] --> TF[tmpfiles-client.ts
        upload + /dl/ resolver · 3 retries]

        API --> H[GET /api/health]
    end

    TF -->|POST /api/v1/upload
    file + expire| UP[(tmpfiles.org)]

    UP -->|preview page URL| TF

    TF -->|GET preview page
    extract /dl/ link| DL[(tmpfiles.org/dl/...
    direct download)]

    DL --> UI
```

No database and no disk storage — the UI queues files and uploads them one at a time; each file streams from the browser through the Next.js route to tmpfiles in a single request, and the direct link is resolved in the same request.

## API Reference

Base URL: your deployment, e.g. `http://localhost:3000`.

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/upload` | Upload one file (multipart `file`, optional `expireSeconds`) to tmpfiles as a guest |
| `GET` | `/api/health` | Liveness probe — `{ ok, service, provider, timestamp }` |

### `POST /api/upload`

**Request** — `multipart/form-data`:

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | file | yes | The file to upload, max 100 MB |
| `expireSeconds` | number | no | Seconds until the provider deletes the file — 60–172800, default 3600 (1 h). Out-of-range values are clamped |

**Success response** — `200`:

```json
{
  "ok": true,
  "shareUrl": "https://tmpfiles.org/dl/AbC123xYz/wuAsY52fWZ3N/sfilex-test.png",
  "directUrl": "https://tmpfiles.org/dl/AbC123xYz/wuAsY52fWZ3N/sfilex-test.png",
  "pageUrl": "https://tmpfiles.org/wuAsY52fWZ3N/sfilex-test.png",
  "note": "Uploaded to tmpfiles — deleted after 60 min."
}
```

`shareUrl` is the direct `/dl/` link when the server could resolve it; otherwise it falls back to the preview `pageUrl`. The note states the lifetime in minutes.

**Error response** — `{ ok: false, error }`:

```json
{ "ok": false, "error": "file is required" }
```

| Status | Meaning |
|---|---|
| `400` | No file in the request, or an empty file |
| `413` | File is larger than the 100 MB guest limit |
| `502` | tmpfiles.org was unreachable, timed out (60 s), or returned an unexpected response |

### `GET /api/health`

```json
{
  "ok": true,
  "service": "tmpfiles-api",
  "provider": "https://tmpfiles.org",
  "timestamp": "2026-12-01T12:00:00.000Z"
}
```

### cURL examples

```bash
# Upload a file, default 1-hour expiry
curl -X POST http://localhost:3000/api/upload \
  -F "file=@photo.png"

# Upload a file that lives 24 hours (86400 seconds)
curl -X POST http://localhost:3000/api/upload \
  -F "file=@photo.png" \
  -F "expireSeconds=86400"

# Health check
curl http://localhost:3000/api/health
```

### JavaScript example

```js
const form = new FormData();

form.set("file", file, file.name);
form.set("expireSeconds", "3600");

const res = await fetch("/api/upload", { method: "POST", body: form });

const data = await res.json(); // { ok, shareUrl, directUrl, pageUrl, note }
```

## Provider Protocol

tmpfiles.org's official API ([docs](https://tmpfiles.org/api), read live 2026-11-30). Implemented in [`src/lib/tmpfiles-client.ts`](src/lib/tmpfiles-client.ts).

| Step | Detail |
|---|---|
| Endpoint | `POST https://tmpfiles.org/api/v1/upload` |
| Form fields | `file` (max 100 MB), optional `expire` seconds (60–172800, default 3600) |
| Success | `{ "status": "success", "data": { "url": "https://tmpfiles.org/<id>/<name>" } }` |
| Preview vs direct | The returned URL is a **preview page**, not the file. The direct link is inside it: `https://tmpfiles.org/dl/<token>/<id>/<name>` — the token is minted fresh on every preview-page view |
| Direct-link resolution | The server fetches the preview page and extracts the `/dl/` URL (regex on the page HTML), retrying 3× with backoff — the preview GET can fail transiently while the upload POST succeeds |
| Timeout | 60 s (`TMPFILES_TIMEOUT_MS`), browser `User-Agent` header sent |

**Verification (2026-11-30):** a 68 B PNG uploaded (200) through the API and through this app's UI → preview URL → `/dl/…` downloaded **byte-identical**. Verified end to end, API and UI.

## Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,nodejs,docker,git,github" alt="Technology Stack">
</p>

| Technology | Purpose |
|---|---|
| Next.js 15.5.2 | Full-stack framework (App Router) |
| React 19.1.1 | UI |
| TypeScript 5.9.2 | Language |
| Node.js 20+ | Runtime |
| Lucide | Icons |
| Sileo | Toasts |
| Docker | Deployment (`node:20-alpine`, standalone output) |

## Installation

### Requirements

- Node.js 20+
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/raihan-rifat07/TmpfilesAPI.git
cd TmpfilesAPI
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Locally

```bash
npm run dev # http://localhost:3000
```

### 4. Production Build

```bash
npm run build && npm run start
```

### 5. Open the Application

```text
http://localhost:3000
```

## Configuration

Everything is optional. A `.env` file in the project root is read by Next.js.

| Variable | Default | Description |
|---|---|---|
| `TMPFILES_BASE_URL` | `https://tmpfiles.org` | Provider base URL — override only if the provider moves |
| `TMPFILES_TIMEOUT_MS` | `60000` | Upstream request timeout in milliseconds |

### Example Configuration

```env
TMPFILES_BASE_URL=https://tmpfiles.org
TMPFILES_TIMEOUT_MS=60000
```

## Project Structure

```text
TmpfilesAPI/
├── docs/
│   ├── banner.png            # README banner image
│   └── screenshots/          # Fresh UI screenshots
│
├── public/
│   ├── favicon.svg           # Site icon (metadata `icon`)
│   ├── icon.svg              # Apple touch icon (metadata `apple`)
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── health/route.ts   # GET /api/health
│   │   │   └── upload/route.ts   # POST /api/upload
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── effects/          # EffectsToggle + canvas (sakura / snow)
│   │   ├── file-upload/      # Cloud well + queue + real-progress upload
│   │   ├── site-shell.tsx    # Header, nav, footer
│   │   └── upload-panel.tsx  # Dropzone, expiry pills, progress, result
│   └── lib/
│       ├── effects/              # Canvas effects engine + persisted settings
│       └── tmpfiles-client.ts  # tmpfiles.org adapter + /dl/ resolver
│
├── .env.example
├── .gitignore
├── Dockerfile
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── package-lock.json
├── render.yaml
└── tsconfig.json
```

## Self-Hosting

### Deploy on Render

1. Push the project to GitHub.
2. In Render choose **New → Blueprint** and select the repository. `render.yaml` configures everything (Docker, free plan, health check on `/api/health`).
3. No env vars are required.

### Docker

```bash
docker build -t tmpfiles-api .
docker run -d --name tmpfiles-api -p 3000:3000 tmpfiles-api
```

Multi-stage `node:20-alpine` build; the runner stage ships the Next.js standalone output plus `public/`.

### Render Configuration

| Setting | Value |
|---|---|
| Runtime | Docker |
| Service name | `tmpfilesapi` |
| Plan | Free |
| Health check path | `/api/health` |

## Testing

There is no test suite. Before opening a PR, run:

```bash
npm run typecheck
npm run build
```

## Limitations

- **Temporary by design.** Files are deleted after the expiry you choose (1 hour by default, max 48 hours). This is a sharing link, not storage — do not upload anything you need to keep.
- **No delete link.** The UI has a slot for a `deleteUrl`, but the route does not return one — tmpfiles' API returns only the preview URL. Once uploaded, you cannot delete early or extend the lifetime.
- **One file per API request.** The web UI queues several files and uploads them one at a time; send parallel requests for several files over the API.
- **Direct link depends on the preview page.** If the preview-page fetch fails 3×, `shareUrl` falls back to the preview page URL instead of the direct `/dl/` link — the upload itself still succeeded.
- **Single provider.** This repo is the tmpfiles mirror only. The sibling projects are [CatboxAPI](https://github.com/raihan-rifat07/CatboxAPI) (permanent-ish direct links, 200 MB) and [UploadKonAPI](https://github.com/raihan-rifat07/UploadKonAPI).

### Responsible use

tmpfiles.org has its own terms of service. You are responsible for the content uploaded through your instance — do not use it to host illegal, abusive, or infringing material. Because links self-delete, do not use this service for anything that must be retained or audited later.

## Changelog

| Version | Date | Notes |
|---|---|---|
| v1.0.0 | 2026-11-30 | Standalone SfileX-style guest uploader, no key |
| v1.1.0 | 2026-11-30 | Own distinct UI (Sfile-inspired only) + anchor fix |
| _unreleased_ | 2026-12-13 | Cloud dropzone upload UI (multi-file queue, real progress) + canvas effects (sakura petals / snowfall, header toggle, persisted choice) |
| _unreleased_ | 2026-12-01 | Sileo toasts and gooey search tabs (`24d37cd`, on `main`, no tag yet) |

## Roadmap

- Show the exact deletion time (not just minutes) in the result card
- Optional direct-link-only mode that fails loudly instead of falling back to the preview URL

## Contributing

Small, focused pull requests are welcome. Keep the scope to one provider and one feature, keep the UI light/violet and emoji-free, and do not add a database or server-side storage — the no-storage design is the point. Run `npm run typecheck` and `npm run build` before opening a PR.

## License
Copyright (C) 2026 Raihan A. (raihan-rifat07).
Licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). See LICENSE for the full text.

---

<p align="center">
  <strong>TmpfilesAPI</strong>
  <br>
  A lightweight guest uploader for tmpfiles.org — no account, no key, no storage.
  <br><br>
  <a href="https://github.com/raihan-rifat07/TmpfilesAPI">GitHub Repository</a>
  <br>
  <sub>Built with Next.js · React · TypeScript</sub>
</p>
