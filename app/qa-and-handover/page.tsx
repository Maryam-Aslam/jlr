import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { getAllQaHandoverDocs } from "@/lib/qa-and-handover";

export const metadata: Metadata = {
  title: "QA & Handover Records | JLR Engine Specialists",
  description:
    "Browse converted QA reports, manifests, launch gates, and handover records.",
};

export default function QaAndHandoverIndexPage() {
  const docs = getAllQaHandoverDocs();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
            QA &amp; Handover Records ({docs.length})
          </h1>
          <p className="mt-3 max-w-2xl text-base text-obsidian/70">
            Select a converted handover or QA record below to inspect its
            structured JSON data and source details.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/qa-and-handover/${doc.slug}`}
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
                  Source: {doc.sourceFile} ({doc.recordCount} records)
                </p>
              </div>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                View record details &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}