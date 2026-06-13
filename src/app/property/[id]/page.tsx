import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Bath, BedDouble, Maximize, MapPin } from "lucide-react";
import { properties } from "@/lib/data";
import { formatBDT } from "@/lib/format";
import InquiryForm from "@/components/InquiryForm";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default function PropertyDetail({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) notFound();

  return (
    <div className="container-x py-10">
      <Link
        href={property.listing === "rent" ? "/rent" : "/buy"}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to listings
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="relative overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={property.image}
              alt={property.title}
              className="aspect-[16/10] w-full object-cover"
            />
            {property.verified && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1.5 text-sm font-semibold text-white">
                <BadgeCheck className="h-4 w-4" /> Verified
              </span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
                {property.title}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-ink-muted">
                <MapPin className="h-4 w-4 text-brand-500" />
                {property.location}, {property.city}
              </p>
            </div>
            <p className="text-2xl font-extrabold text-brand-600">
              {formatBDT(property.price)}
              {property.listing === "rent" && (
                <span className="text-sm font-medium text-ink-muted">/mo</span>
              )}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Spec icon={<BedDouble className="h-5 w-5" />} label="Bedrooms" value={property.beds || "—"} />
            <Spec icon={<Bath className="h-5 w-5" />} label="Bathrooms" value={property.baths || "—"} />
            <Spec icon={<Maximize className="h-5 w-5" />} label="Area" value={`${property.area} sqft`} />
            <Spec icon={<BadgeCheck className="h-5 w-5" />} label="Type" value={property.type} />
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink">Description</h2>
            <p className="mt-2 leading-relaxed text-ink-muted">{property.description}</p>
          </div>
        </div>

        {/* Contact / inquiry */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h2 className="mb-3 text-lg font-bold text-ink">Interested?</h2>
            <p className="mb-4 text-sm text-ink-muted">
              Send an inquiry and our team will connect you with the property
              owner.
            </p>
            <InquiryForm
              kind="property"
              submitLabel="Send Inquiry"
              messagePlaceholder="I'm interested in this property..."
              meta={{ Property: property.title, "Property ID": property.id }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-soft">
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </span>
      <p className="mt-2 text-sm font-semibold text-ink">{value}</p>
      <p className="text-xs text-ink-muted">{label}</p>
    </div>
  );
}
