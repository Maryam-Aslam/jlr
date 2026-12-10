import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import {
  getPricingManifest,
  getPricingSheetBySlug,
} from "@/lib/pricing-sheets";

type PricingSheetRecord = Record<string, unknown>;

export function generateStaticParams() {
  try {
    const manifest = getPricingManifest();
    if (!Array.isArray(manifest)) return [];
    return manifest
      .map((item) => {
        const slug =
          typeof item === "string"
            ? item
            : item && typeof item === "object" && "slug" in item
              ? String((item as { slug?: unknown }).slug ?? "")
              : "";
        return slug ? { slug } : null;
      })
      .filter((entry): entry is { slug: string } => entry !== null);
  } catch {
    return [];
  }
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sheet = slug ? getPricingSheetBySlug(slug) : null;

  if (!sheet) {
    return { title: "Pricing Sheet Not Found" };
  }

  const sheetName = sheet.meta?.sheetName ?? slug ?? "Pricing Sheet";
  const rowCount = sheet.meta?.rowCount ?? 0;

  return {
    title: `${sheetName} | Pricing`,
    description: `Workbook sheet ${sheetName} (${rowCount} rows).`,
  };
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value.toLocaleString("en-GB");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function isOfferPublicationAllowed(data: unknown): boolean {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const record = data as PricingSheetRecord;
  if (record.allowPublicOffers === true || record.publishable === true) {
    return true;
  }
  return false;
}

export default async function PricingSheetDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  if (!slug) {
    notFound();
  }

  const sheet = getPricingSheetBySlug(slug);
  if (!sheet) {
    notFound();
  }

  const publicationAllowed = isOfferPublicationAllowed(sheet.data);
  const rows: PricingSheetRecord[] = Array.isArray(sheet.data)
    ? sheet.data.filter(
        (item): item is PricingSheetRecord =>
          Boolean(item) && typeof item === "object" && !Array.isArray(item)
      )
    : sheet.data && typeof sheet.data === "object"
      ? [sheet.data as PricingSheetRecord]
      : [];

  const sheetName = sheet.meta?.sheetName ?? slug;
  const fileName = sheet.meta?.file ?? `${slug}.json`;
  const rowCount = sheet.meta?.rowCount ?? rows.length;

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
          {sheetName}
        </h1>
        <p className="mt-2 text-sm text-obsidian/70">
          File: <span className="font-mono">{fileName}</span> &middot; Rows:{" "}
          {rowCount} &middot; Public Offer Publishing:{" "}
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
              const priceId = formatCell(row["Price ID"] ?? row.priceId ?? row.id);
              const brand = formatCell(row["Brand"] ?? row.brand);
              const model = formatCell(row["Model"] ?? row.model);
              const title =
                priceId !== "—"
                  ? `${priceId} — ${brand !== "—" ? brand : ""} ${model !== "—" ? model : ""}`.trim()
                  : `Record ${index + 1}`;

              return (
                <article
                  key={String(row["_row"] ?? row.id ?? index)}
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
            <code>{JSON.stringify(sheet.data ?? {}, null, 2)}</code>
          </pre>
        )}
      </main>
    </>
  );
}