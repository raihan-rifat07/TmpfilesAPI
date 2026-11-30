import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ ok: true, service: "tmpfiles-api", provider: "https://tmpfiles.org", timestamp: new Date().toISOString() });
}
