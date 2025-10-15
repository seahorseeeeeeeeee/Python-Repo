import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.name || !body.email || !body.message) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  // For demo, we log to server console. In production, send to email/service.
  console.log("Contact submission:", body);

  return NextResponse.json({ ok: true });
}
