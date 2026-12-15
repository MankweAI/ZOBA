import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const property = String(body.property || body.company || "").trim();
    const email = String(body.email || "").trim();

    if (!property || !email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Enter your property name and a valid work email." },
        { status: 400 }
      );
    }

    console.info("[zoba-inquiry]", {
      timestamp: new Date().toISOString(),
      property,
      email,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process inquiry payload." },
      { status: 400 }
    );
  }
}
