"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, Briefcase, Loader2, MapPin, Star } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import type { Expert } from "@/lib/types";

const categories = [
  "all",
  "Lawyer",
  "Surveyor",
  "Architect",
  "Contractor",
  "Interior Designer",
];

export default function ExpertsPage() {
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/experts?category=${category}`)
      .then((r) => r.json())
      .then((d) => setExperts(d.experts))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <>
      <PageHeader
        title="Experts"
        highlight="Panel"
        subtitle="Connect directly with verified lawyers, surveyors, architects, and contractors — no middlemen."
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
              {c === "all" ? "All Experts" : c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-ink-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experts.map((e) => (
              <div
                key={e.id}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-soft transition hover:shadow-card"
              >
                <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt={e.name} className="h-full w-full object-cover" />
                </div>
                <h3 className="mt-4 flex items-center justify-center gap-1 font-bold text-ink">
                  {e.name}
                  {e.verified && <BadgeCheck className="h-4 w-4 text-brand-500" />}
                </h3>
                <p className="text-sm text-brand-600">{e.role}</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-ink-muted">
                  <MapPin className="h-3.5 w-3.5" /> {e.location}
                </p>
                <div className="mt-4 flex items-center justify-center gap-4 border-t border-gray-100 pt-4 text-sm">
                  <span className="flex items-center gap-1 font-semibold text-ink">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {e.rating}
                  </span>
                  <span className="text-ink-muted">({e.reviews})</span>
                  <span className="flex items-center gap-1 text-ink-muted">
                    <Briefcase className="h-4 w-4" /> {e.projects} jobs
                  </span>
                </div>
                <a href="/contact" className="btn-primary mt-5 w-full">
                  Hire {e.category}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
