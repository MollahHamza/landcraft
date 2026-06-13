"use client";

import { useEffect, useState } from "react";
import { Building2, BadgeCheck, Inbox, Loader2, Mailbox, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import type { Inquiry } from "@/lib/types";

interface Counts {
  properties: number;
  verified: number;
  experts: number;
  inquiries: number;
}

const kindLabel: Record<Inquiry["kind"], string> = {
  verify: "Land Verification",
  contact: "Contact",
  sell: "Sell Listing",
  build: "Build / Inspection",
  property: "Property Inquiry",
};

export default function DashboardPage() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/stats").then((r) => r.json()),
      fetch("/api/inquiries").then((r) => r.json()),
    ])
      .then(([s, i]) => {
        setCounts(s.counts);
        setInquiries(i.inquiries);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="Your"
        highlight="Dashboard"
        subtitle="A snapshot of platform activity and the requests submitted through the site."
      />
      <div className="container-x py-12">
        {loading ? (
          <div className="flex justify-center py-20 text-ink-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              <Stat icon={<Building2 />} label="Total Properties" value={counts?.properties ?? 0} />
              <Stat icon={<BadgeCheck />} label="Verified" value={counts?.verified ?? 0} />
              <Stat icon={<Users />} label="Expert Partners" value={counts?.experts ?? 0} />
              <Stat icon={<Mailbox />} label="Requests" value={counts?.inquiries ?? 0} />
            </div>

            <h2 className="mb-4 mt-12 text-xl font-extrabold text-ink">
              Recent requests
            </h2>
            {inquiries.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-200 py-16 text-center text-ink-muted">
                <Inbox className="h-10 w-10" />
                <p className="mt-3 font-medium">No requests yet.</p>
                <p className="text-sm">
                  Submit a form (Verify Land, Sell, Contact…) and it will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-soft">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-ink-muted">
                    <tr>
                      <th className="px-5 py-3">Type</th>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3 hidden sm:table-cell">Email</th>
                      <th className="px-5 py-3 hidden md:table-cell">Details</th>
                      <th className="px-5 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {inquiries.map((inq) => (
                      <tr key={inq.id} className="bg-white">
                        <td className="px-5 py-3">
                          <span className="chip">{kindLabel[inq.kind]}</span>
                        </td>
                        <td className="px-5 py-3 font-medium text-ink">{inq.name}</td>
                        <td className="px-5 py-3 hidden text-ink-muted sm:table-cell">
                          {inq.email}
                        </td>
                        <td className="px-5 py-3 hidden max-w-xs truncate text-ink-muted md:table-cell">
                          {inq.meta
                            ? Object.entries(inq.meta)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(" · ")
                            : inq.message || "—"}
                        </td>
                        <td className="px-5 py-3 text-ink-muted">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-soft">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </span>
      <p className="mt-4 text-3xl font-extrabold text-ink">{value}</p>
      <p className="text-sm text-ink-muted">{label}</p>
    </div>
  );
}
