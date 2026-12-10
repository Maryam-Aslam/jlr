import { getPricingManifest } from "@/lib/pricing-sheets";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import {
  SITE_POLICY,
  SF_PRICE_REGISTER,
  OPEN_DECISIONS,
  isOfferPublicationAllowed,
  getPublishablePriceRows,
} from "@/data/pricing";

export const metadata: Metadata = {
  title: `Pricing & Policy | ${SITE_POLICY.operator.legalName}`,
  description:
    "Workshop pricing policy, warranty terms, VAT rules, and offer verification status for JLR Engine Specialists Ltd.",
  robots: SITE_POLICY.status.allPagesShipNoindex
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function PricingPage() {
  const offersAllowed = isOfferPublicationAllowed();
  const publishableRows = getPublishablePriceRows();
  const vatPercent = Math.round(SITE_POLICY.pricing.standardVATRate * 100);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-12 pt-28 space-y-10">
        <header className="space-y-2 border-b pb-6">
          <p className="text-sm uppercase tracking-wider opacity-70">
            {SITE_POLICY.operator.legalName} (Company No. {SITE_POLICY.operator.companyNumber})
          </p>
          <h1 className="text-3xl font-semibold">Pricing &amp; Workshop Policy</h1>
          <p className="text-sm opacity-80">
            Workshop: {SITE_POLICY.operator.workshop} &bull; Tel: {SITE_POLICY.operator.telephone} &bull;{" "}
            {SITE_POLICY.operator.email}
          </p>
        </header>

        <section className="rounded-lg border p-6 space-y-3">
          <h2 className="text-xl font-medium">Offer Publication Status</h2>
          {offersAllowed ? (
            <p className="text-sm">
              Verified offers are cleared for publication ({publishableRows.length} rows passing gate
              and publishability checks).
            </p>
          ) : (
            <div className="space-y-2 text-sm">
              <p className="font-medium">
                Public offer publication is currently held pending verification and reconciliation.
              </p>
              <p className="opacity-80">
                Policy flags active: publishedOffersHeldUntilVerified ={" "}
                {String(SITE_POLICY.pricing.publishedOffersHeldUntilVerified)},
                accountantReconciliationRequired ={" "}
                {String(SITE_POLICY.pricing.accountantReconciliationRequired)}.
              </p>
              <p className="opacity-80">
                Register summary: {SF_PRICE_REGISTER.length} total register rows &bull;{" "}
                {publishableRows.length} rows marked PASS &amp; YES in workbook &bull;{" "}
                {OPEN_DECISIONS.length} open decisions logged.
              </p>
            </div>
          )}
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border p-6 space-y-3">
            <h2 className="text-xl font-medium">VAT &amp; Display Rules</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>Standard UK VAT Rate: {vatPercent}%</li>
              <li>
                Consumer Display Includes VAT:{" "}
                {SITE_POLICY.pricing.consumerDisplayIncludesVAT ? "Yes" : "No"}
              </li>
              <li>
                Engine-Only Hero Reference: &pound;{SITE_POLICY.pricing.engineOnlyHeroExVAT} ex VAT (&pound;
                {SITE_POLICY.pricing.engineOnlyHeroInclusiveVAT} incl. VAT)
              </li>
            </ul>
          </div>

          <div className="rounded-lg border p-6 space-y-3">
            <h2 className="text-xl font-medium">Warranty &amp; First Service</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                Rebuild Warranty: {SITE_POLICY.warranties.rebuild.months} months (
                {SITE_POLICY.warranties.rebuild.unlimitedMileage
                  ? "Unlimited mileage"
                  : "Mileage capped"}
                )
              </li>
              <li>
                Supply &amp; Fit Warranty: {SITE_POLICY.warranties.supplyAndFit.months} months (
                {SITE_POLICY.warranties.supplyAndFit.unlimitedMileage
                  ? "Unlimited mileage"
                  : "Mileage capped"}
                )
              </li>
              <li>
                Engine-Only Quoted Durations:{" "}
                {SITE_POLICY.warranties.engineOnly.possibleQuotedDurationsDays.join(", ")} days
                (statutory rights preserved)
              </li>
              <li>
                First Service Interval: {SITE_POLICY.warranties.firstService.calendarMonths} months
                or {SITE_POLICY.warranties.firstService.miles.toLocaleString()} miles (
                {SITE_POLICY.warranties.firstService.trigger}, workshop-only)
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-obsidian">
            Pricing Workbook Sheets
          </h2>
          <p className="mt-2 text-sm text-obsidian/70">
            Select a workbook dataset below to inspect its structured JSON
            records.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {getPricingManifest().map((sheet) => (
              <Link
                key={sheet.slug}
                href={`/pricing/${sheet.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-400 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-gray-700">
                    {sheet.slug}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:underline">
                    {sheet.sheetName}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {sheet.rowCount} rows &middot; {sheet.file}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                  View sheet data &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}