import { ClipboardCheck, Ruler, ScanSearch, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Inspection — Land Craft" };

const checks = [
  { icon: ScanSearch, title: "Structural Inspection", desc: "Detect structural risks before you buy or move in." },
  { icon: Ruler, title: "Measurement Audit", desc: "Confirm actual area matches the documents." },
  { icon: ShieldCheck, title: "Safety Compliance", desc: "Electrical, fire, and safety standard checks." },
  { icon: ClipboardCheck, title: "Detailed Report", desc: "A clear, photo-backed report with recommendations." },
];

export default function InspectionPage() {
  return (
    <>
      <PageHeader
        title="Quality"
        highlight="Inspection Services"
        subtitle="Up to two-thirds of new buildings may be structurally unsound. Inspect before you invest."
      />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">What we inspect</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {checks.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{c.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-ink">Book an inspection</h2>
          <InquiryForm
            kind="build"
            submitLabel="Request Inspection"
            messagePlaceholder="Property address and what you'd like inspected..."
            extraFields={[
              { name: "location", label: "Property Location", placeholder: "Area, City" },
            ]}
            meta={{ Service: "Inspection" }}
          />
        </div>
      </div>
    </>
  );
}
