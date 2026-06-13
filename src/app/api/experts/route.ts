import { NextRequest, NextResponse } from "next/server";
import { experts } from "@/lib/data";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  let result = [...experts];
  if (category && category !== "all") {
    result = result.filter((e) => e.category === category);
  }
  return NextResponse.json({ count: result.length, experts: result });
}
