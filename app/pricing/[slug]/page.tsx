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
    description: `Workbook sheet ${sheet.meta.sheetName} (${sheet.meta.rowCount} rows) in JSON format.`,
  };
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

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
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

        <pre className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-gray-950 p-6 text-xs leading-relaxed text-gray-100">
          <code>{JSON.stringify(sheet.data, null, 2)}</code>
        </pre>
      </main>
    </>
  );
}