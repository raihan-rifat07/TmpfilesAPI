import { NextRequest, NextResponse } from "next/server";
import { tmpfilesUpload, TMPFILES_MAX_BYTES } from "@/src/lib/tmpfiles-client";
export const runtime = "nodejs";

// Guest upload for tmpfiles — one multipart POST:
//   POST /api/upload  (form: file, expireSeconds? for tmpfiles)
//   -> { ok, shareUrl, directUrl?, deleteUrl?, pageUrl?, note? }
function methodNotAllowed() {
  return NextResponse.json({ ok: false, error: "method not allowed" }, { status: 405 });
}
export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(req: NextRequest) {
  // Reject oversize bodies from the header before formData() buffers them.
  const contentLength = Number(req.headers.get("content-length") || 0);
  if (contentLength > TMPFILES_MAX_BYTES + 1024 * 1024) {
    return NextResponse.json({ ok: false, error: "tmpfiles.org guest limit is 100 MB per file." }, { status: 413 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "expected multipart/form-data with a file field" }, { status: 400 });
  }
  try {
    const file = form.get("file");
    if (!(file instanceof Blob) || file.size === 0) {
      return NextResponse.json({ ok: false, error: "file is required" }, { status: 400 });
    }
    const filename = (file as File).name || "upload";
    if (file.size > TMPFILES_MAX_BYTES) return NextResponse.json({ ok: false, error: "tmpfiles.org guest limit is 100 MB per file." }, { status: 413 });
    const expireRaw = Number(form.get("expireSeconds") || 3600);
    const expireSeconds = Number.isFinite(expireRaw) ? Math.min(172800, Math.max(60, Math.floor(expireRaw))) : 3600;
    const result = await tmpfilesUpload({ file, filename, expireSeconds });
    return NextResponse.json({
      ok: true,
      shareUrl: result.directUrl || result.pageUrl,
      directUrl: result.directUrl,
      pageUrl: result.pageUrl,
      note: `Uploaded to tmpfiles — deleted after ${Math.round(expireSeconds / 60)} min.`
    });
  } catch (error) {
    const raw = error instanceof Error ? error.message : "";
    const message = /fetch failed|aborted|timeout|network/i.test(raw)
      ? "tmpfiles.org is unreachable right now — try again in a moment."
      : raw || "Upload failed";
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
