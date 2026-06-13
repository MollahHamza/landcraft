"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Home, MapPin, Search, SlidersHorizontal } from "lucide-react";

const types = ["Apartment", "House", "Land", "Plot", "Commercial"];

export default function SearchBox() {
  const router = useRouter();
  const [listing, setListing] = useState<"buy" | "rent">("buy");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  function submit() {
    const params = new URLSearchParams();
    if (location) params.set("q", location);
    if (type) params.set("type", type);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/${listing}?${params.toString()}`);
  }

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-card sm:p-7">
      {/* Buy / Rent toggle */}
      <div className="mb-5 flex justify-center">
        <div className="inline-flex rounded-full bg-gray-50 p-1">
          {(["buy", "rent"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setListing(l)}
              className={`rounded-full px-7 py-2 text-sm font-semibold capitalize transition ${
                listing === l
                  ? "bg-brand-500 text-white shadow-sm"
                  : "text-ink-soft hover:text-brand-600"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="relative flex-1">
          <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Enter location (e.g., Gulshan, Bashundhara)"
            className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="relative lg:w-56">
          <Home className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 py-3.5 pl-11 pr-9 text-sm text-ink-soft outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          >
            <option value="">Property Type</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <button onClick={submit} className="btn-primary lg:w-44">
          <Search className="h-4 w-4" /> Search
        </button>
      </div>

      {showAdvanced && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            type="number"
            placeholder="Min price (BDT)"
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
          <input
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            type="number"
            placeholder="Max price (BDT)"
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      )}

      <button
        onClick={() => setShowAdvanced((v) => !v)}
        className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        <SlidersHorizontal className="h-4 w-4" />
        {showAdvanced ? "Hide Advanced Filters" : "Show Advanced Filters"}
      </button>
    </div>
  );
}
