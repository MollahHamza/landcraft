import type { Inquiry } from "./types";

// Simple in-memory store. Good enough for a demo / "for show" deployment.
// On Vercel serverless this resets on cold start — acceptable per the brief.
const globalForStore = globalThis as unknown as { __inquiries?: Inquiry[] };

if (!globalForStore.__inquiries) {
  globalForStore.__inquiries = [];
}

export const inquiries = globalForStore.__inquiries;

export function addInquiry(data: Omit<Inquiry, "id" | "createdAt">): Inquiry {
  const inquiry: Inquiry = {
    ...data,
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  inquiries.unshift(inquiry);
  return inquiry;
}
