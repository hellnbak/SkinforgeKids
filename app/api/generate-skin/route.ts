import { NextRequest, NextResponse } from "next/server";
import { generateSkinOptions } from "@/lib/aiSkin";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = String(body.prompt || "");
    const result = generateSkinOptions(prompt);
    if (!result.ok) return NextResponse.json(result, { status: 400 });
    return NextResponse.json({ ok: true, provider: "local-safe-generator", skin: result.skin });
  } catch {
    return NextResponse.json({ ok: false, reason: "Invalid request body." }, { status: 400 });
  }
}
