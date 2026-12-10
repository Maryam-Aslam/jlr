import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
    description: `QA and handover documentation for ${doc.sourceFile} (${doc.recordCount} entries).`,
  };
}

function formatValue(val: unknown): string {
  if (val === null || val === undefined || val === "") return "—";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex).filter(Boolean);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-neutral-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[12px] text-emerald-900"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function renderFormattedNotes(raw: string) {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: { marker: string; content: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    const current = [...listItems];
    listItems = [];
    blocks.push(
      <div key={`${keyPrefix}-list`} className="my-4 space-y-2.5">
        {current.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 rounded-lg border border-neutral-100 bg-neutral-50/70 px-4 py-3 text-sm leading-relaxed text-neutral-700"
          >
            <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-emerald-800">
              {item.marker}
            </span>
            <div className="min-w-0 flex-1">
              {renderInlineMarkdown(item.content)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (!trimmed) {
      flushList(`empty-${idx}`);
      return;
    }

    if (trimmed.startsWith("## ")) {
      flushList(`h2-${idx}`);
      blocks.push(
        <h3
          key={`h2-${idx}`}
          className="mt-6 border-b border-neutral-200 pb-2 text-base font-semibold tracking-tight text-neutral-900"
        >
          {renderInlineMarkdown(trimmed.slice(3))}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith("# ")) {
      flushList(`h1-${idx}`);
      blocks.push(
        <h2
          key={`h1-${idx}`}
          className="text-lg font-semibold tracking-tight text-neutral-900"
        >
          {renderInlineMarkdown(trimmed.slice(2))}
        </h2>
      );
      return;
    }

    const numberedMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
    if (numberedMatch) {
      listItems.push({ marker: numberedMatch[1], content: numberedMatch[2] });
      return;
    }

    const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (bulletMatch) {
      listItems.push({ marker: "•", content: bulletMatch[1] });
      return;
    }

    flushList(`p-${idx}`);
    blocks.push(
      <p
        key={`p-${idx}`}
        className="mt-2.5 text-sm leading-relaxed text-neutral-700"
      >
        {renderInlineMarkdown(trimmed)}
      </p>
    );
  });

  flushList("end");
  return blocks;
}

const CODE_EXTENSIONS = new Set([
  ".py",
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".sh",
  ".ps1",
  ".sql",
]);
const DOC_EXTENSIONS = new Set([".md", ".markdown", ".txt", ".log"]);

export default async function QaAndHandoverDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const doc = getQaHandoverDocBySlug(slug);
  if (!doc) notFound();

  const records = Array.isArray(doc.data)
    ? (doc.data as Record<string, unknown>[])
    : doc.data && typeof doc.data === "object"
    ? [doc.data as Record<string, unknown>]
    : [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/qa-and-handover"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
          >
            &larr; Back to QA &amp; Handover Records
          </Link>
        </div>

        <div className="border-b border-neutral-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Source file:{" "}
            <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800">
              {doc.sourceFile}
            </span>{" "}
            &middot; JSON:{" "}
            <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800">
              {doc.jsonFile}
            </span>{" "}
            &middot; Entries: <strong className="font-semibold text-neutral-900">{doc.recordCount}</strong>
          </p>
        </div>

        {records.length > 0 ? (
          <div className="mt-8 space-y-6">
            {records.map((item, idx) => {
              const extRaw = String(
                item.extension ?? item.EXTENSION ?? ""
              ).toLowerCase();
              const ext = extRaw.startsWith(".")
                ? extRaw
                : extRaw
                ? `.${extRaw}`
                : "";
              const isCodeFile = CODE_EXTENSIONS.has(ext);
              const isDocFile = DOC_EXTENSIONS.has(ext);

              const entries = Object.entries(item).filter(([key]) => {
                const lower = key.toLowerCase();
                return lower !== "content" && lower !== "lines";
              });

              const rawContent =
                typeof item.content === "string"
                  ? item.content
                  : typeof item.CONTENT === "string"
                  ? item.CONTENT
                  : null;

              const docstringMatch = rawContent?.match(/^"""([\s\S]*?)"""/);
              const scriptSummary = docstringMatch?.[1]?.trim();

              return (
                <article
                  key={idx}
                  className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
                >
                  <div className="grid gap-4 border-b border-neutral-200 bg-neutral-50/60 p-5 sm:grid-cols-3">
                    {entries.map(([key, value]) => (
                      <div key={key}>
                        <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                          {key}
                        </dt>
                        <dd className="mt-1 break-words text-sm font-medium text-neutral-900">
                          {formatValue(value)}
                        </dd>
                      </div>
                    ))}
                  </div>

                  {isCodeFile && scriptSummary && (
                    <div className="p-5">
                      <span className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                        Script Purpose
                      </span>
                      <p className="text-sm leading-relaxed text-neutral-700">
                        {scriptSummary}
                      </p>
                    </div>
                  )}

                  {isDocFile && rawContent && (
                    <div className="p-6">
                      <span className="mb-3 block font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                        Change Log &amp; Notes
                      </span>
                      <div>{renderFormattedNotes(rawContent)}</div>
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
    </>
  );
}