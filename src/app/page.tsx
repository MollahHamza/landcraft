import Link from "next/link";
import {
  ArrowRight,
  Building2,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  Hammer,
  Handshake,
  Home as HomeIcon,
  KeyRound,
  Palette,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Users,
} from "lucide-react";
import SearchBox from "@/components/SearchBox";
import { stats } from "@/lib/data";

const services = [
  { icon: Shield, title: "Verify", desc: "Land verification with legal experts", color: "bg-brand-500", href: "/verify-land" },
  { icon: HomeIcon, title: "Buy", desc: "Find your dream property", color: "bg-blue-500", href: "/buy" },
  { icon: Tag, title: "Sell", desc: "List and sell your property", color: "bg-orange-500", href: "/sell" },
  { icon: KeyRound, title: "Rent", desc: "Rent or lease properties", color: "bg-purple-500", href: "/rent" },
  { icon: Palette, title: "Design", desc: "Architecture & interior design", color: "bg-pink-500", href: "/build" },
  { icon: Store, title: "Marketplace", desc: "Construction materials & decor", color: "bg-cyan-500", href: "/marketplace" },
  { icon: Users, title: "Hire Expert", desc: "Connect with professionals", color: "bg-amber-500", href: "/experts" },
  { icon: Search, title: "Inspection", desc: "Quality inspection services", color: "bg-red-500", href: "/inspection" },
];

const reasons = [
  { icon: ShieldCheck, title: "Verified Land", desc: "All properties verified by legal experts and survey teams" },
  { icon: Handshake, title: "Safe Transactions", desc: "Secure buying and selling with trusted escrow services" },
  { icon: Users, title: "Trusted Contractors", desc: "Vetted professionals for construction and renovation" },
  { icon: Building2, title: "Full Construction", desc: "End-to-end home building services" },
  { icon: ShoppingBag, title: "Full Marketplace", desc: "Everything you need for home decor and materials" },
];

const steps = [
  { n: 1, icon: FileCheck2, title: "Submit Documents", desc: "Upload your land documents for verification" },
  { n: 2, icon: Shield, title: "Verification", desc: "Our lawyer and survey team verify everything" },
  { n: 3, icon: BadgeCheck, title: "Get Verified", desc: "Receive verified badge and list property" },
  { n: 4, icon: Users, title: "Choose Experts", desc: "Select designers and contractors" },
  { n: 5, icon: Hammer, title: "Build & Complete", desc: "Construction with quality monitoring" },
  { n: 6, icon: HomeIcon, title: "Move In", desc: "Rent or furnish your dream home" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-brand-50/40 to-white">
        <div className="container-x py-20 text-center sm:py-28">
          <span className="chip mx-auto animate-fade-up">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Trusted by thousands of property owners
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
            From Land to Living –{" "}
            <span className="text-brand-500">One Platform for All</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-muted sm:text-lg">
            Verify land, buy or sell property, build your dream home, and furnish
            it – all in one trusted platform.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/verify-land" className="btn-primary px-7 py-3.5 text-base">
              <Shield className="h-5 w-5" /> Verify Land
            </Link>
            <Link href="/buy" className="btn-outline px-7 py-3.5 text-base">
              Browse Properties <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS + SEARCH */}
      <section className="relative -mt-4 bg-white">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-soft"
              >
                <p className="text-2xl font-extrabold text-brand-500 sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-4xl">
            <SearchBox />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="container-x">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Complete Real Estate Solutions
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink-muted">
              Everything you need for your property journey, from verification to
              moving in.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.color} text-white`}
                >
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-gradient-to-b from-white to-brand-50/40 py-20">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Why Choose <span className="text-brand-500">Land Craft</span>?
            </h2>
            <p className="mt-3 max-w-lg text-ink-muted">
              We provide comprehensive, verified, and trustworthy real estate
              services that make property ownership simple and secure.
            </p>
            <div className="mt-8 space-y-3">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{r.title}</h3>
                    <p className="text-sm text-ink-muted">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-brand-100 to-brand-50">
              <Building2 className="h-40 w-40 text-brand-300" strokeWidth={1} />
            </div>
            <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
                <BadgeCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="font-bold text-ink">100% Verified</p>
                <p className="text-xs text-ink-muted">All listings checked</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="container-x">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              How Land Craft Works
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink-muted">
              A simple, transparent process from land verification to your dream
              home.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.n}
                className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-soft"
              >
                <span className="absolute -top-3 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white shadow-sm">
                  {s.n}
                </span>
                <span className="mt-2 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-500 py-16">
        <div className="container-x text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Start Your Property Journey?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-brand-50">
            Join thousands of satisfied clients who trust Land Craft for their
            real estate needs.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/verify-land"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-600 shadow-sm transition hover:bg-brand-50"
            >
              Verify Your Land
            </Link>
            <Link
              href="/buy"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
