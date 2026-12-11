import { notFound } from "next/navigation";

export const metadata = { title: "Page not found" };

// Catches every dashboard address that no page matches, so it shows
// dashboard/not-found.js inside the dashboard instead of the bare one.
export default function MissingPage() {
  notFound();
}
