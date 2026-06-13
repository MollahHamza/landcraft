import { NextRequest, NextResponse } from "next/server";
import { addInquiry, inquiries } from "@/lib/store";
import type { Inquiry } from "@/lib/types";

const VALID_KINDS: Inquiry["kind"][] = [
  "verify",
  "contact",
  "sell",
  "build",
  "property",
];

export async function GET() {
  // Lightweight admin view for the dashboard.
  return NextResponse.json({ count: inquiries.length, inquiries });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const kind = body.kind as Inquiry["kind"];
  const name = (body.name as string)?.trim();
  const email = (body.email as string)?.trim();

  if (!VALID_KINDS.includes(kind)) {
    return NextResponse.json({ error: "Invalid inquiry kind" }, { status: 400 });
  }
  if (!name || !email) {
    return NextResponse.json(
      { error: "Name and email are required" },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const inquiry = addInquiry({
    kind,
    name,
    email,
    phone: (body.phone as string)?.trim(),
    message: (body.message as string)?.trim(),
    meta: (body.meta as Record<string, string>) || undefined,
  });

  return NextResponse.json(
    { ok: true, message: "Your request has been received.", inquiry },
    { status: 201 }
  );
}
