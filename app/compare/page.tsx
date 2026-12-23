import type { Metadata } from "next";
import Link from "next/link";
import { comparisons } from "@/lib/comparisons";

const description =
  "Browse every AI tool comparison on AI Tool Duel: chatbots, coding assistants, image and video generators, writing tools and more, side by side.";

export const metadata: Metadata = {
  title: "All AI Tool Comparisons (2026)",
  description,
  openGraph: { title: "All AI Tool Comparisons (2026)", description, url: "https://www.aitoolduel.com/compare", type: "website" },
  alternates: { canonical: "https://www.aitoolduel.com/compare" },
};

export default function CompareIndexPage() {
  const sorted = [...comparisons].sort((a, b) => a.tool1.name.localeCompare(b.tool1.name));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-ink mb-3">All AI Tool Comparisons</h1>
      <p className="text-lg text-ink-muted-48 mb-10">
        {comparisons.length} head-to-head matchups. Pick one to see pricing, pros and cons, and our verdict.
      </p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((c) => (
          <li key={c.slug}>
            <Link href={c.canonicalPath} className="card block h-full p-5 hover:border-primary/40 transition-colors">
              <h2 className="font-bold text-ink mb-1">
                {c.tool1.name} vs {c.tool2.name}
              </h2>
              <p className="text-sm text-ink-muted-48 line-clamp-2">{c.metaDescription}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
