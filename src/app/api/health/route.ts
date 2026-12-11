import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ ok: true, service: "tmpfiles-api", provider: "https://tmpfiles.org", timestamp: new Date().toISOString() });
}

function methodNotAllowed() {
  return NextResponse.json({ ok: false, error: "method not allowed" }, { status: 405 });
}
export const POST = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
