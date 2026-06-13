"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { Inquiry } from "@/lib/types";

interface Props {
  kind: Inquiry["kind"];
  submitLabel?: string;
  showMessage?: boolean;
  messagePlaceholder?: string;
  extraFields?: { name: string; label: string; placeholder?: string }[];
  meta?: Record<string, string>;
}

export default function InquiryForm({
  kind,
  submitLabel = "Submit Request",
  showMessage = true,
  messagePlaceholder = "Tell us a bit more about what you need...",
  extraFields = [],
  meta = {},
}: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const fd = new FormData(e.currentTarget);
    const extraMeta: Record<string, string> = { ...meta };
    extraFields.forEach((f) => {
      const v = fd.get(f.name);
      if (v) extraMeta[f.label] = String(v);
    });

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: fd.get("message"),
          meta: extraMeta,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-500" />
        <h3 className="mt-3 text-lg font-bold text-ink">Request received!</h3>
        <p className="mt-1 text-sm text-ink-muted">
          Our team will reach out to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-outline mt-5"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-soft sm:p-7"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field name="name" label="Full Name" placeholder="Your name" required />
        <Field
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </div>
      <Field name="phone" label="Phone" placeholder="+880 1XXX-XXXXXX" />

      {extraFields.map((f) => (
        <Field key={f.name} name={f.name} label={f.label} placeholder={f.placeholder} />
      ))}

      {showMessage && (
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-soft">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder={messagePlaceholder}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      )}

      {status === "error" && (
        <p className="text-sm font-medium text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label} {required && <span className="text-brand-500">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
      />
    </div>
  );
}
