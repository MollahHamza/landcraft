import { FileCheck2, Scale, ShieldCheck, Stamp } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Verify Land — Land Craft" };

const points = [
  { icon: FileCheck2, title: "Document Check", desc: "Deed, mutation, and tax records reviewed by experts." },
  { icon: Scale, title: "Legal Review", desc: "Title history and dispute check by property lawyers." },
  { icon: Stamp, title: "Survey Validation", desc: "On-ground survey to confirm boundaries and area." },
  { icon: ShieldCheck, title: "Verified Badge", desc: "Receive a verified report you can trust and share." },
];

export default function VerifyLandPage() {
  return (
    <>
      <PageHeader
        title="Verify Your"
        highlight="Land & Documents"
        subtitle="Eliminate fraud and uncertainty. Our lawyers and surveyors verify everything before you commit."
      />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">
            What we verify
          </h2>
          <p className="mt-2 text-ink-muted">
            A typical verification takes 3–7 working days, replacing a process
            that usually drags on for months.
          </p>
          <div className="mt-8 space-y-4">
            {points.map((p) => (
              <div key={p.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="text-sm text-ink-muted">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-ink">
            Request verification
          </h2>
          <InquiryForm
            kind="verify"
            submitLabel="Request Verification"
            messagePlaceholder="Plot details, mouza, dag/khatian number, etc."
            extraFields={[
              { name: "location", label: "Land Location", placeholder: "e.g., Mouza, Thana, District" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
