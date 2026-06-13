import { NextResponse } from "next/server";
import { properties } from "@/lib/data";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }
  return NextResponse.json({ property });
}
