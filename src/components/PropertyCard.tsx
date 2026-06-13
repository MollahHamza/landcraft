import Link from "next/link";
import { BadgeCheck, Bath, BedDouble, Maximize, MapPin } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatBDT } from "@/lib/format";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/property/${property.id}`}
      className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          {property.listing === "rent" ? "For Rent" : "For Sale"}
        </span>
        {property.verified && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate font-semibold text-ink">{property.title}</h3>
        </div>
        <p className="mt-1 flex items-center gap-1 text-sm text-ink-muted">
          <MapPin className="h-3.5 w-3.5 text-brand-500" />
          {property.location}, {property.city}
        </p>
        <p className="mt-3 text-lg font-extrabold text-brand-600">
          {formatBDT(property.price)}
          {property.listing === "rent" && (
            <span className="text-xs font-medium text-ink-muted">/mo</span>
          )}
        </p>
        <div className="mt-3 flex items-center gap-4 border-t border-gray-100 pt-3 text-xs text-ink-muted">
          {property.beds > 0 && (
            <span className="flex items-center gap-1">
              <BedDouble className="h-4 w-4" /> {property.beds} Beds
            </span>
          )}
          {property.baths > 0 && (
            <span className="flex items-center gap-1">
              <Bath className="h-4 w-4" /> {property.baths} Baths
            </span>
          )}
          <span className="flex items-center gap-1">
            <Maximize className="h-4 w-4" /> {property.area} sqft
          </span>
        </div>
      </div>
    </Link>
  );
}
