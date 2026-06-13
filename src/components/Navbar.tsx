"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, User, X } from "lucide-react";

const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/verify-land", label: "Verify Land" },
  { href: "/buy", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { href: "/rent", label: "Rent" },
  { href: "/build", label: "Build" },
  { href: "/experts", label: "Experts Panel" },
  { href: "/marketplace", label: "Marketplace" },
];

const moreLinks = [
  { href: "/inspection", label: "Inspection" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-extrabold text-white shadow-sm">
            L
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold text-ink">
              Land Craft
            </span>
            <span className="block text-[10px] font-medium text-ink-muted">
              End-to-End Land Solutions
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {mainLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-2 text-[13px] font-medium transition ${
                isActive(l.href)
                  ? "bg-brand-50 text-brand-600"
                  : "text-ink-soft hover:text-brand-600"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-ink-soft transition hover:text-brand-600">
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full w-44 rounded-xl border border-gray-100 bg-white p-1.5 shadow-card">
                {moreLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="block rounded-lg px-3 py-2 text-[13px] font-medium text-ink-soft hover:bg-brand-50 hover:text-brand-600"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-soft hover:text-brand-600"
          >
            <User className="h-4 w-4" /> Dashboard
          </Link>
          <Link href="/verify-land" className="btn-primary px-5 py-2.5">
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {[...mainLinks, ...moreLinks].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(l.href)
                    ? "bg-brand-50 text-brand-600"
                    : "text-ink-soft"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="btn-outline flex-1"
              >
                Dashboard
              </Link>
              <Link
                href="/verify-land"
                onClick={() => setOpen(false)}
                className="btn-primary flex-1"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
