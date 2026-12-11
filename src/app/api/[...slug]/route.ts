import { NextResponse } from "next/server";
export const runtime = "nodejs";

// Unknown /api/* paths get the same JSON error shape as the real routes,
// not Next's HTML 404 page.
function notFound() {
  return NextResponse.json({ ok: false, error: "no such endpoint" }, { status: 404 });
}
export const GET = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
