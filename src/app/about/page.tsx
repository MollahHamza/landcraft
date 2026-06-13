import { Building2, ShieldCheck, Sparkles, Target } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "About — Land Craft" };

const team = [
  { name: "Tajrin Nahar Jannat", role: "Chief Executive Officer" },
  { name: "Md Shifat Al Shakib", role: "Founder & CTO" },
  { name: "Jawhar Jajrive", role: "Co-Founder" },
  { name: "Naima Kaokab Shandhi", role: "Chief Operating Officer" },
  { name: "Dr. Afsana Haque", role: "Advisor" },
];

const pillars = [
  { icon: ShieldCheck, title: "Verification-Led Trust", desc: "We authenticate properties, land documents, and professionals to reduce fraud and misinformation." },
  { icon: Building2, title: "One Platform, One Journey", desc: "A unified platform for discovery, verification, design, and construction — end to end." },
  { icon: Target, title: "Direct Access", desc: "Connect directly with verified experts, minimizing broker dependency and ensuring accountability." },
  { icon: Sparkles, title: "Guided Ownership", desc: "Structured guidance and expert oversight with quality assurance throughout." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        highlight="Land Craft"
        subtitle="A verified, fraud-free digital ecosystem for buying land, verifying documents, and building homes in Bangladesh."
      />

      <section className="container-x py-14">
        <div className="rounded-3xl bg-brand-50 p-8 sm:p-10">
          <h2 className="text-2xl font-extrabold text-ink">The problem we solve</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
            Property transactions in Bangladesh average 4–6 months due to complex
            procedures and manual checks, while up to two-thirds of new buildings
            may be structurally unsound. Land Craft speeds up verification,
            simplifies the sales process, and secures transactions — reducing the
            high risk of fraud and financial loss for buyers and sellers alike.
          </p>
        </div>

        <h2 className="mt-14 text-2xl font-extrabold text-ink">Our solution</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-bold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{p.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-extrabold text-ink">Meet the team</h2>
        <p className="mt-1 text-ink-muted">
          Department of Urban and Regional Planning, Jahangirnagar University.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-soft"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-xl font-extrabold text-brand-600">
                {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <h3 className="mt-3 text-sm font-bold text-ink">{t.name}</h3>
              <p className="text-xs text-ink-muted">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
