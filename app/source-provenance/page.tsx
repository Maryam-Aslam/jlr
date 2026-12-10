import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { getAllSourceProvenanceDocs } from "@/lib/source-provenance";

export const metadata: Metadata = {
  title: "Source Provenance | JLR Engine Specialists",
  description:
    "Browse source provenance records across original annotated pages, previous legal files, and variant QA/source datasets.",
};

export default function SourceProvenanceIndexPage() {
  const docs = getAllSourceProvenanceDocs();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
            Source Provenance ({docs.length})
          </h1>
          <p className="mt-3 max-w-2xl text-base text-obsidian/70">
            Select a provenance record below to inspect its converted JSON
            dataset and original file path.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/source-provenance/${doc.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-400 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-gray-700">
                  {doc.slug}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-gray-900 group-hover:underline">
                  {doc.title}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Source: {doc.sourceFile} ({doc.recordCount} entries)
                </p>
              </div>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                View provenance record &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}