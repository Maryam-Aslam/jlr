import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Header from "@/components/Header";

type LegalPageData = {
  slug: string;
  title?: string;
  description?: string;
  contentHtml: string;
  jsonLd?: unknown;
};

const LEGAL_DIR = path.join(process.cwd(), "src", "data", "legal");

async function getLegalDoc(slug: string): Promise<LegalPageData | null> {
  const safeSlug = slug.toLowerCase();
  if (!/^[a-z0-9-]+$/.test(safeSlug)) return null;
  const filePath = path.join(LEGAL_DIR, `${safeSlug}.json`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as LegalPageData;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const files = await fs.readdir(LEGAL_DIR);
    return files
      .filter((f) => f.endsWith(".json"))
      .map((f) => ({ slug: f.replace(/\.json$/, "") }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getLegalDoc(slug);
  if (!doc) return { title: "Policy Not Found" };

  const fallbackTitle = doc.slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    title: doc.title || fallbackTitle,
    description: doc.description,
  };
}

export default async function LegalSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getLegalDoc(slug);
  if (!doc) notFound();

  const fallbackTitle = doc.slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 pb-16 pt-28">
        <div className="mb-8">
          <Link
            href="/legal"
            className="text-sm font-medium text-emerald-800 hover:underline"
          >
            &larr; All Legal Policies &amp; Warranties
          </Link>
        </div>

        <article>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            {doc.title || fallbackTitle}
          </h1>
          {doc.description && (
            <p className="mt-3 text-neutral-600">{doc.description}</p>
          )}

          <div
            className="mt-8 space-y-4 text-neutral-800 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-medium [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-neutral-300 [&_th]:bg-neutral-100 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-neutral-300 [&_td]:px-3 [&_td]:py-2"
            dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
          />
        </article>

        {Boolean(doc.jsonLd) && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(doc.jsonLd) }}
          />
        )}
      </main>
    </>
  );
}