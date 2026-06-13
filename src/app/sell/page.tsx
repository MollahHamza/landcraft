import { BadgeCheck, Camera, HandCoins, Megaphone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Sell Property — Land Craft" };

const steps = [
  { icon: BadgeCheck, title: "Get Verified", desc: "We verify your documents so buyers trust your listing." },
  { icon: Camera, title: "List with Photos", desc: "Professional listing with photos and full details." },
  { icon: Megaphone, title: "Reach Buyers", desc: "Your property is promoted to thousands of verified buyers." },
  { icon: HandCoins, title: "Close Securely", desc: "Safe, escrow-backed transactions with full support." },
];

export default function SellPage() {
  return (
    <>
      <PageHeader
        title="Sell Your"
        highlight="Property"
        subtitle="List your verified property and reach genuine, ready buyers — no broker dependency."
      />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">How selling works</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {steps.map((s) => (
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
          <h2 className="mb-4 text-2xl font-extrabold text-ink">List your property</h2>
          <InquiryForm
            kind="sell"
            submitLabel="Submit Listing Request"
            messagePlaceholder="Describe your property — size, condition, expected price..."
            extraFields={[
              { name: "ptype", label: "Property Type", placeholder: "Apartment / House / Land / Plot" },
              { name: "location", label: "Location", placeholder: "Area, City" },
              { name: "price", label: "Expected Price (BDT)", placeholder: "e.g., 12000000" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
