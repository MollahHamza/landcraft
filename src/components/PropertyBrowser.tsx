"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, SearchX } from "lucide-react";
import PropertyCard from "./PropertyCard";
import type { Property } from "@/lib/types";

const types = ["all", "Apartment", "House", "Land", "Plot", "Commercial"];

export default function PropertyBrowser({ listing }: { listing: "buy" | "rent" }) {
  const params = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("all");
  const [q, setQ] = useState(params.get("q") ?? "");

  useEffect(() => {
    setQ(params.get("q") ?? "");
  }, [params]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    const sp = new URLSearchParams();
    sp.set("listing", listing);
    if (type !== "all") sp.set("type", type);
    if (q) sp.set("q", q);
    const min = params.get("minPrice");
    const max = params.get("maxPrice");
    if (min) sp.set("minPrice", min);
    if (max) sp.set("maxPrice", max);

    fetch(`/api/properties?${sp.toString()}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((d) => setProperties(d.properties))
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [listing, type, q, params]);

  return (
    <div className="container-x py-12">
      {/* Filter bar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by location or title..."
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                type === t
                  ? "bg-brand-500 text-white"
                  : "border border-gray-200 text-ink-soft hover:border-brand-300"
              }`}
            >
              {t === "all" ? "All" : t}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-ink-muted">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : properties.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center text-ink-muted">
          <SearchX className="h-10 w-10" />
          <p className="mt-3 font-medium">No properties match your search.</p>
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-ink-muted">
            {properties.length} propert{properties.length === 1 ? "y" : "ies"} found
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
