import Link from "next/link";
import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Redirects & SEO | JLR Engine Specialists",
  description:
    "Redirects, sitemap, and robots crawl rules for JLR Engine Specialists.",
};

type RedirectJsonEntry = {
  source?: string;
  destination?: string;
  permanent?: boolean;
  statusCode?: number;
  title?: string;
  description?: string;
};

async function getSeoJsonEntries(): Promise<RedirectJsonEntry[]> {
  const candidateDirs = [
    path.join(process.cwd(), "src", "data", "redirects-and-seo"),
    path.join(process.cwd(), "src", "data", "09-redirects-and-seo"),
    path.join(process.cwd(), "data", "09-redirects-and-seo"),
  ];

  for (const dir of candidateDirs) {
    try {
      const files = (await fs.readdir(dir))
        .filter((file) => file.endsWith(".json"))
        .sort();

      if (files.length === 0) continue;

      const entries: RedirectJsonEntry[] = [];
      for (const file of files) {
        const rawText = (await fs.readFile(path.join(dir, file), "utf8")).replace(
          /^\uFEFF/,
          ""
        );
        const parsed = JSON.parse(rawText) as unknown;

        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && typeof item === "object") {
              entries.push(item as RedirectJsonEntry);
            }
          }
        } else if (parsed && typeof parsed === "object") {
          const obj = parsed as { redirects?: unknown; routes?: unknown };
          const list = Array.isArray(obj.redirects)
            ? obj.redirects
            : Array.isArray(obj.routes)
            ? obj.routes
            : [parsed];
          for (const item of list) {
            if (item && typeof item === "object") {
              entries.push(item as RedirectJsonEntry);
            }
          }
        }
      }

      if (entries.length > 0) return entries;
    } catch {
      // Try next candidate directory
    }
  }

  return [];
}

const CORE_SEO_ENDPOINTS = [
  {
    title: "XML Sitemap",
    href: "/sitemap.xml",
    summary: "Search engine sitemap XML output for indexed site routes.",
  },
  {
    title: "Robots.txt",
    href: "/robots.txt",
    summary: "Crawler allow/disallow rules and sitemap reference.",
  },
];

export default async function SeoOverviewPage() {
  const jsonEntries = await getSeoJsonEntries();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-16 pt-28">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Redirects &amp; SEO
          </h1>
          <p className="mt-2 max-w-2xl text-neutral-600">
            Crawl files and redirect records for search indexing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CORE_SEO_ENDPOINTS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-neutral-200 bg-white p-5 transition hover:border-emerald-800"
            >
              <h2 className="text-base font-semibold text-neutral-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-neutral-600">{item.summary}</p>
              <span className="mt-3 block font-mono text-xs text-emerald-800">
                {item.href}
              </span>
            </Link>
          ))}
        </div>

        {jsonEntries.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-lg font-semibold text-neutral-900">
              Configured Redirects &amp; SEO Entries ({jsonEntries.length})
            </h2>
            <div className="divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white">
              {jsonEntries.map((entry, idx) => (
                <div
                  key={`${entry.source ?? "item"}-${entry.destination ?? idx}-${idx}`}
                  className="flex flex-col justify-between gap-2 p-4 text-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-neutral-900">
                      {entry.title || entry.source || `Entry ${idx + 1}`}
                    </p>
                    {(entry.source || entry.destination) && (
                      <p className="mt-0.5 font-mono text-xs text-neutral-600">
                        {entry.source ?? ""} &rarr; {entry.destination ?? ""}
                      </p>
                    )}
                    {entry.description && (
                      <p className="mt-1 text-xs text-neutral-600">
                        {entry.description}
                      </p>
                    )}
                  </div>
                  {(entry.statusCode || typeof entry.permanent === "boolean") && (
                    <span className="w-fit rounded bg-neutral-100 px-2.5 py-1 font-mono text-xs text-neutral-700">
                      {entry.statusCode ?? (entry.permanent ? 308 : 307)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}