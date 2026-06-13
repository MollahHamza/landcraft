import { NextRequest, NextResponse } from "next/server";
import { properties } from "@/lib/data";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const listing = sp.get("listing"); // buy | rent
  const type = sp.get("type");
  const q = sp.get("q")?.toLowerCase().trim();
  const minPrice = Number(sp.get("minPrice")) || 0;
  const maxPrice = Number(sp.get("maxPrice")) || Infinity;
  const verifiedOnly = sp.get("verified") === "true";

  let result = [...properties];

  if (listing) result = result.filter((p) => p.listing === listing);
  if (type && type !== "all") result = result.filter((p) => p.type === type);
  if (verifiedOnly) result = result.filter((p) => p.verified);
  if (q) {
    result = result.filter(
      (p) =>
        p.location.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q)
    );
  }
  result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

  return NextResponse.json({ count: result.length, properties: result });
}
