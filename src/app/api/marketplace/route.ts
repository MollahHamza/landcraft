import { NextRequest, NextResponse } from "next/server";
import { marketItems } from "@/lib/data";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  let result = [...marketItems];
  if (category && category !== "all") {
    result = result.filter((m) => m.category === category);
  }
  return NextResponse.json({ count: result.length, items: result });
}
