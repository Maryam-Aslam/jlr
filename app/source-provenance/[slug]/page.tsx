import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import {
  getAllSourceProvenanceDocs,
  getSourceProvenanceDocBySlug,
} from "@/lib/source-provenance";

export function generateStaticParams() {
  return getAllSourceProvenanceDocs().map((doc) => ({ slug: doc.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getSourceProvenanceDocBySlug(slug);
  if (!doc) return { title: "Provenance Record Not Found" };

  return {
    title: `${doc.title} | Source Provenance`,
    description: `Converted JSON provenance record for ${doc.sourceFile} (${doc.recordCount} entries).`,
  };
}

export default async function SourceProvenanceDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const doc = getSourceProvenanceDocBySlug(slug);
  if (!doc) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/source-provenance"
            className="text-sm font-medium text-obsidian/70 hover:text-obsidian"
          >
            &larr; Back to Source Provenance
          </Link>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-2 text-sm text-obsidian/70">
          Source file: <span className="font-mono">{doc.sourceFile}</span> &middot;
          JSON: <span className="font-mono">{doc.jsonFile}</span> &middot;
          Entries: {doc.recordCount}
        </p>

        <pre className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-gray-950 p-6 text-xs leading-relaxed text-gray-100">
          <code>{JSON.stringify(doc.data, null, 2)}</code>
        </pre>
      </main>
    </>
  );
}