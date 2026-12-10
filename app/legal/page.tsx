import Link from "next/link";
import fs from "node:fs/promises";
import path from "node:path";
import Header from "@/components/Header";

export type LegalDoc = {
  slug: string;
  title?: string;
  description?: string;
};

async function getAllLegalDocs(): Promise<LegalDoc[]> {
  const dir = path.join(process.cwd(), "src", "data", "legal");
  const files = (await fs.readdir(dir))
    .filter((file) => file.endsWith(".json"))
    .sort();

  const docs: LegalDoc[] = [];
  for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    try {
      const raw = JSON.parse(await fs.readFile(path.join(dir, file), "utf8"));
      const fallback = slug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      docs.push({
        slug,
        title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim() : fallback,
        description:
          typeof raw.description === "string" && raw.description.trim()
            ? raw.description.trim()
            : undefined,
      });
    } catch {
      // Skip unreadable file
    }
  }
  return docs;
}

export default async function LegalIndexPage() {
  const docs = await getAllLegalDocs();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-16 pt-28">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Legal Policies &amp; Warranties ({docs.length})
          </h1>
          <p className="mt-2 text-neutral-600">
            Select a policy, warranty, or terms document below to review full details.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/legal/${doc.slug}`}
              className="rounded-lg border border-neutral-200 p-5 transition hover:border-emerald-800"
            >
              <h2 className="text-base font-medium text-neutral-900">{doc.title}</h2>
              {doc.description && (
                <p className="mt-2 line-clamp-2 text-sm text-neutral-600">
                  {doc.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}