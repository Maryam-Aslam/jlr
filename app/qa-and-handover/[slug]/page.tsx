import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import {
  getAllQaHandoverDocs,
  getQaHandoverDocBySlug,
} from "@/lib/qa-and-handover";

export function generateStaticParams() {
  return getAllQaHandoverDocs().map((doc) => ({ slug: doc.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getQaHandoverDocBySlug(slug);
  if (!doc) return { title: "Record Not Found" };

  return {
    title: `${doc.title} | QA & Handover`,
    description: `Converted JSON record for ${doc.sourceFile} (${doc.recordCount} entries).`,
  };
}

export default async function QaAndHandoverDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const doc = getQaHandoverDocBySlug(slug);
  if (!doc) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/qa-and-handover"
            className="text-sm font-medium text-obsidian/70 hover:text-obsidian"
          >
            &larr; Back to QA &amp; Handover Records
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