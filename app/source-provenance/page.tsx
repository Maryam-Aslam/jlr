import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { getAllSourceProvenanceDocs } from "@/lib/source-provenance";

export const metadata: Metadata = {
  title: "Source Provenance | JLR Engine Specialists",
  description:
    "Browse source provenance records across original annotated pages, previous legal files, and variant QA/source datasets.",
};

const ACRONYMS = new Set(["qa", "jlr", "uk", "gdpr", "vat", "seo", "url", "id"]);

function formatDisplayTitle(raw: string): string {
  return raw
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export default function SourceProvenanceIndexPage() {
  const docs = getAllSourceProvenanceDocs();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-neutral-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
            Source Provenance ({docs.length})
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-obsidian/70 sm:text-base">
            Structured provenance records across annotated pages, legal archives,
            and variant QA datasets.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/source-provenance/${doc.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:border-emerald-800/50 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block max-w-full truncate rounded-md bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-600">
                    {doc.slug}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-neutral-500">
                    {doc.recordCount} {doc.recordCount === 1 ? "entry" : "entries"}
                  </span>
                </div>

                <h2 className="mt-3.5 text-lg font-semibold leading-snug text-neutral-900 transition group-hover:text-emerald-900">
                  {formatDisplayTitle(doc.title)}
                </h2>

                <p className="mt-2 truncate font-mono text-xs text-neutral-500">
                  {doc.sourceFile}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-emerald-900 transition group-hover:translate-x-0.5">
                View provenance record &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}