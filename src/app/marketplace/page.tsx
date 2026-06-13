"use client";

import { useEffect, useState } from "react";
import { Loader2, Star } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import type { MarketItem } from "@/lib/types";
import { formatBDT } from "@/lib/format";

const categories = ["all", "Construction", "Finishing", "Interior", "Electrical"];

export default function MarketplacePage() {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/marketplace?category=${category}`)
      .then((r) => r.json())
      .then((d) => setItems(d.items))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <>
      <PageHeader
        title="BuildMart"
        highlight="Marketplace"
        subtitle="Source verified construction materials, finishings, and home decor from trusted vendors."
      />
      <div className="container-x py-12">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                category === c
                  ? "bg-brand-500 text-white"
                  : "border border-gray-200 text-ink-soft hover:border-brand-300"
              }`}
            >
              {c === "all" ? "All Items" : c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-ink-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((m) => (
              <div
                key={m.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.image} alt={m.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <span className="chip">{m.category}</span>
                  <h3 className="mt-2 font-semibold text-ink">{m.name}</h3>
                  <p className="text-xs text-ink-muted">by {m.vendor}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="font-extrabold text-brand-600">
                      {formatBDT(m.price)}
                      <span className="text-xs font-medium text-ink-muted">
                        /{m.unit}
                      </span>
                    </p>
                    <span className="flex items-center gap-1 text-sm font-semibold text-ink">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {m.rating}
                    </span>
                  </div>
                  <button className="btn-outline mt-4 w-full">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
