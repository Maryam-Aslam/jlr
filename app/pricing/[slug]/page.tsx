import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import {
  getPricingManifest,
  getPricingSheetBySlug,
} from "@/lib/pricing-sheets";
import { isOfferPublicationAllowed } from "@/data/pricing";

export function generateStaticParams() {
  return getPricingManifest().map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sheet = getPricingSheetBySlug(slug);
  if (!sheet) return { title: "Pricing Sheet Not Found" };

  return {
    title: `${sheet.meta.sheetName} | Pricing`,
    description: `Workbook sheet ${sheet.meta.sheetName} (${sheet.meta.rowCount} rows).`,
  };
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value.toLocaleString("en-GB");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default async function PricingSheetDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const sheet = getPricingSheetBySlug(slug);
  if (!sheet) notFound();

  const publicationAllowed = isOfferPublicationAllowed();
  const rows = Array.isArray(sheet.data)
    ? (sheet.data as Record<string, unknown>[])
    : sheet.data && typeof sheet.data === "object"
    ? [sheet.data as Record<string, unknown>]
    : [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/pricing"
            className="text-sm font-medium text-obsidian/70 hover:text-obsidian"
          >
            &larr; Back to Pricing
          </Link>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
          {sheet.meta.sheetName}
        </h1>
        <p className="mt-2 text-sm text-obsidian/70">
          File: <span className="font-mono">{sheet.meta.file}</span> &middot;
          Rows: {sheet.meta.rowCount} &middot; Public Offer Publishing:{" "}
          <span className="font-semibold">
            {publicationAllowed ? "Allowed" : "Held Pending Verification"}
          </span>
        </p>

        {rows.length > 0 ? (
          <div className="mt-8 space-y-4">
            {rows.map((row, index) => {
              const entries = Object.entries(row).filter(
                ([key]) => !key.startsWith("_")
              );
              const priceId = formatCell(row["Price ID"]);
              const brand = formatCell(row["Brand"]);
              const model = formatCell(row["Model"]);
              const title =
                priceId !== "—"
                  ? `${priceId} — ${brand !== "—" ? brand : ""} ${model !== "—" ? model : ""}`.trim()
                  : `Record ${index + 1}`;

              return (
                <article
                  key={String(row["_row"] ?? index)}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <h2 className="border-b border-gray-100 pb-2.5 text-base font-semibold text-gray-900">
                    {title}
                  </h2>
                  <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {entries.map(([key, value]) => (
                      <div key={key}>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-gray-500">
                          {key}
                        </dt>
                        <dd className="mt-0.5 break-words text-sm text-gray-900">
                          {formatCell(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        ) : (
          <pre className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-gray-950 p-6 text-xs leading-relaxed text-gray-100">
            <code>{JSON.stringify(sheet.data, null, 2)}</code>
          </pre>
        )}
      </main>
    </>
  );
}