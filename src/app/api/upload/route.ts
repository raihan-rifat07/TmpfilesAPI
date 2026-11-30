import { NextRequest, NextResponse } from "next/server";
import { tmpfilesUpload, TMPFILES_MAX_BYTES } from "@/src/lib/tmpfiles-client";
export const runtime = "nodejs";

// Guest upload for tmpfiles — one multipart POST:
//   POST /api/upload  (form: file, expireSeconds? for tmpfiles)
//   -> { ok, shareUrl, directUrl?, deleteUrl?, pageUrl?, note? }
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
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
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Upload failed" }, { status: 502 });
  }
}
