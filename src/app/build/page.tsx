import { Hammer, HardHat, PencilRuler, Sofa } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Build & Design — Land Craft" };

const services = [
  { icon: PencilRuler, title: "Architecture", desc: "Custom home and building design by licensed architects." },
  { icon: HardHat, title: "Construction", desc: "Turnkey construction with quality monitoring at every stage." },
  { icon: Sofa, title: "Interior Design", desc: "Full interior design and furnishing for your new home." },
  { icon: Hammer, title: "Renovation", desc: "Remodel and upgrade existing properties with trusted teams." },
];

export default function BuildPage() {
  return (
    <>
      <PageHeader
        title="Build & Design Your"
        highlight="Dream Home"
        subtitle="From blueprint to handover — guided construction with vetted experts and full quality control."
      />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">Our build services</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-ink">Start a project</h2>
          <InquiryForm
            kind="build"
            submitLabel="Request a Consultation"
            messagePlaceholder="Tell us about your project — plot size, scope, timeline..."
            extraFields={[
              { name: "service", label: "Service Needed", placeholder: "Architecture / Construction / Interior" },
              { name: "location", label: "Project Location", placeholder: "Area, City" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
