import { NextResponse } from "next/server";
import { stats, properties, experts } from "@/lib/data";
import { inquiries } from "@/lib/store";

export async function GET() {
  return NextResponse.json({
    stats,
    counts: {
      properties: properties.length,
      verified: properties.filter((p) => p.verified).length,
      experts: experts.length,
      inquiries: inquiries.length,
    },
  });
}
