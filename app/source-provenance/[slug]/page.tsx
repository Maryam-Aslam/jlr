import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
    title: `${formatTitle(doc.title)} | Source Provenance`,
    description: `Source provenance record for ${doc.sourceFile}.`,
  };
}

const UPPERCASE_WORDS = new Set([
  "qa",
  "jlr",
  "uk",
  "gdpr",
  "vat",
  "seo",
  "url",
  "id",
  "h1",
  "faq",
  "json",
  "csv",
  "xml",
]);

function formatTitle(raw: string): string {
  return raw
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => {
      const clean = word.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
      if (!clean) return word;
      const lower = clean.toLowerCase();
      if (UPPERCASE_WORDS.has(lower)) {
        return word.replace(clean, lower.toUpperCase());
      }
      return word.replace(
        clean,
        clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase()
      );
    })
    .join(" ");
}

function formatValue(val: unknown): string {
  if (val === null || val === undefined || val === "") return "—";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isSeparatorRow(cells: string[]): boolean {
  return (
    cells.length > 0 &&
    cells.every((cell) => /^:?-{2,}:?$/.test(cell.replace(/\s+/g, "")))
  );
}

function renderInline(text: string): ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  const tokens = text.split(tokenRegex).filter(Boolean);

  return tokens.map((token, idx) => {
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = href.startsWith("http");
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-medium text-emerald-900 underline decoration-emerald-900/40 underline-offset-2 transition hover:text-emerald-950 hover:decoration-emerald-950"
        >
          {label}
        </a>
      );
    }

    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-neutral-900">
          {token.slice(2, -2)}
        </strong>
      );
    }

    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-neutral-200/80 bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-emerald-950"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    return <span key={idx}>{token}</span>;
  });
}

function formatCodeBlock(lang: string, rawCode: string): string {
  if (lang.toLowerCase() === "json") {
    try {
      return JSON.stringify(JSON.parse(rawCode), null, 2);
    } catch {
      return rawCode;
    }
  }
  return rawCode;
}

function renderMarkdownContent(raw: string): ReactNode {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line || line === "---") {
      if (line === "---") {
        blocks.push(
          <hr key={`hr-${i}`} className="my-7 border-neutral-200" />
        );
      }
      i += 1;
      continue;
    }

    // Fenced code block (e.g. ```json ... ```)
    const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || "code";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length && lines[i].trim().startsWith("```")) {
        i += 1;
      }

      const formatted = formatCodeBlock(lang, codeLines.join("\n").trim());
      blocks.push(
        <div
          key={`code-${i}`}
          className="my-6 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950"
        >
          <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 py-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-400">
              {lang}
            </span>
          </div>
          <pre className="max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed text-neutral-100">
            <code>{formatted}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Markdown table block
    if (line.startsWith("|") && i + 1 < lines.length) {
      const nextCells = parseTableRow(lines[i + 1]);
      if (isSeparatorRow(nextCells)) {
        const headers = parseTableRow(line);
        const bodyRows: string[][] = [];
        i += 2;

        while (i < lines.length && lines[i].trim().startsWith("|")) {
          const rowCells = parseTableRow(lines[i]);
          if (!isSeparatorRow(rowCells)) {
            bodyRows.push(rowCells);
          }
          i += 1;
        }

        const isKeyValueTable =
          headers.length === 2 &&
          headers[0].toLowerCase() === "field" &&
          headers[1].toLowerCase() === "value";

        blocks.push(
          <div
            key={`table-${i}`}
            className="my-6 overflow-hidden rounded-xl border border-neutral-200 bg-white"
          >
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
                <thead className="bg-neutral-50/90">
                  <tr>
                    {headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        className={`px-4 py-3 text-xs font-semibold tracking-wide text-neutral-600 ${
                          isKeyValueTable && hIdx === 0 ? "w-1/3" : ""
                        }`}
                      >
                        {renderInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {bodyRows.map((cells, rIdx) => (
                    <tr
                      key={rIdx}
                      className="align-top transition-colors hover:bg-neutral-50/70"
                    >
                      {headers.map((_, cIdx) => (
                        <td
                          key={cIdx}
                          className={`break-words px-4 py-3 ${
                            isKeyValueTable && cIdx === 0
                              ? "font-medium text-neutral-700"
                              : "text-neutral-900"
                          }`}
                        >
                          {renderInline(cells[cIdx] ?? "—")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
        continue;
      }
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="mt-6 text-base font-semibold text-neutral-900"
        >
          {renderInline(line.slice(4))}
        </h4>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-7 border-b border-neutral-200 pb-2.5 text-lg font-semibold tracking-tight text-neutral-900"
        >
          {renderInline(line.slice(3))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-2 text-xl font-semibold tracking-tight text-neutral-900"
        >
          {renderInline(line.slice(2))}
        </h2>
      );
      i += 1;
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      lines[i].trim() !== "---" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("|")
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p
          key={`p-${i}`}
          className="mt-3 text-sm leading-7 text-neutral-700"
        >
          {renderInline(paraLines.join(" "))}
        </p>
      );
    }
  }

  return <div>{blocks}</div>;
}

export default async function SourceProvenanceDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const doc = getSourceProvenanceDocBySlug(slug);
  if (!doc) notFound();

  const records = Array.isArray(doc.data)
    ? (doc.data as Record<string, unknown>[])
    : doc.data && typeof doc.data === "object"
    ? [doc.data as Record<string, unknown>]
    : [];

  return (
    <div className="min-w-0 overflow-x-clip">
      <Header />
      <main className="mx-auto max-w-5xl min-w-0 px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/source-provenance"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition hover:text-emerald-900"
          >
            &larr; Back to Source Provenance
          </Link>
        </div>

        <header className="border-b border-neutral-200 pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-900">
            Provenance Record
          </p>
          <h1 className="mt-1.5 break-words text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            {formatTitle(doc.title)}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-neutral-600">
            <span className="break-all font-mono text-neutral-700">
              {doc.sourceFile}
            </span>
            <span className="text-neutral-300">&bull;</span>
            <span>
              <strong className="font-semibold text-neutral-800">
                {doc.recordCount}
              </strong>{" "}
              {doc.recordCount === 1 ? "entry" : "entries"}
            </span>
          </div>
        </header>

        {records.length > 0 ? (
          <div className="mt-8 space-y-6">
            {records.map((item, idx) => {
              const metaEntries = Object.entries(item).filter(([key]) => {
                const lower = key.toLowerCase();
                return lower !== "content" && lower !== "lines";
              });

              const rawContent =
                typeof item.content === "string"
                  ? item.content
                  : typeof item.CONTENT === "string"
                  ? item.CONTENT
                  : null;

              return (
                <article
                  key={idx}
                  className="min-w-0 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs"
                >
                  {metaEntries.length > 0 && (
                    <dl className="grid grid-cols-1 gap-4 border-b border-neutral-200/80 bg-neutral-50/70 px-6 py-5 sm:grid-cols-3">
                      {metaEntries.map(([key, value]) => (
                        <div key={key} className="min-w-0">
                          <dt className="text-xs font-medium text-neutral-500">
                            {formatTitle(key)}
                          </dt>
                          <dd className="mt-1 break-words font-mono text-xs font-medium text-neutral-900 sm:text-sm sm:font-sans">
                            {formatValue(value)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {rawContent && (
                    <div className="min-w-0 px-6 py-6 sm:px-8 sm:py-7">
                      {renderMarkdownContent(rawContent)}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <pre className="mt-8 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-6 text-xs leading-relaxed text-neutral-100">
            <code>{JSON.stringify(doc.data, null, 2)}</code>
          </pre>
        )}
      </main>
    </div>
  );
}