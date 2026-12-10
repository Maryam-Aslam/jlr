import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import { getPricingManifest } from "@/lib/pricing-sheets";

type JsonRecord = Record<string, unknown>;

interface PricingPageConfig {
  legalName: string;
  companyNumber: string;
  workshop: string;
  telephone: string;
  email: string;
  vatPercent: number;
  allowPublicOffers: boolean;
  offersVerified: boolean;
  noindex: boolean;
  registerRows: JsonRecord[];
  openDecisions: JsonRecord[];
}

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function loadPricingPageConfig(): PricingPageConfig {
  const defaults: PricingPageConfig = {
    legalName: "JLR Engine Specialists Ltd",
    companyNumber: "",
    workshop: "Essex Workshop",
    telephone: "",
    email: "",
    vatPercent: 20,
    allowPublicOffers: false,
    offersVerified: false,
    noindex: true,
    registerRows: [],
    openDecisions: [],
  };

  try {
    const rulesPath = path.join(
      process.cwd(),
      "src",
      "data",
      "pricing",
      "sf-pricing-rules.json"
    );
    if (!fs.existsSync(rulesPath)) {
      return defaults;
    }

    const raw = fs.readFileSync(rulesPath, "utf8").replace(/^\uFEFF/, "").trim();
    if (!raw) {
      return defaults;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!isRecord(parsed)) {
      return defaults;
    }

    const operator = isRecord(parsed.operator) ? parsed.operator : {};
    const status = isRecord(parsed.status) ? parsed.status : {};
    const pricing = isRecord(parsed.pricing) ? parsed.pricing : {};

    const rawVat =
      typeof pricing.standardVATRate === "number"
        ? pricing.standardVATRate
        : typeof parsed.standardVATRate === "number"
          ? parsed.standardVATRate
          : 0.2;
    const vatPercent =
      rawVat > 0 && rawVat <= 1 ? Math.round(rawVat * 100) : Math.round(rawVat);

    const rawRows =
      (Array.isArray(parsed.register) && parsed.register) ||
      (Array.isArray(parsed.priceRegister) && parsed.priceRegister) ||
      (Array.isArray(parsed.rows) && parsed.rows) ||
      [];

    const rawDecisions =
      (Array.isArray(parsed.openDecisions) && parsed.openDecisions) ||
      (Array.isArray(parsed.OPEN_DECISIONS) && parsed.OPEN_DECISIONS) ||
      [];

    return {
      legalName: String(operator.legalName ?? defaults.legalName),
      companyNumber: String(operator.companyNumber ?? defaults.companyNumber),
      workshop: String(operator.workshop ?? defaults.workshop),
      telephone: String(operator.telephone ?? defaults.telephone),
      email: String(operator.email ?? defaults.email),
      vatPercent,
      allowPublicOffers: Boolean(
        pricing.allowPublicOffers ?? parsed.allowPublicOffers ?? false
      ),
      offersVerified: Boolean(
        status.offersVerified ?? parsed.offersVerified ?? false
      ),
      noindex: Boolean(
        status.allPagesShipNoindex ?? parsed.allPagesShipNoindex ?? true
      ),
      registerRows: rawRows.filter(isRecord),
      openDecisions: rawDecisions.filter(isRecord),
    };
  } catch {
    return defaults;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const config = loadPricingPageConfig();
  return {
    title: `Pricing & Policy | ${config.legalName}`,
    description: `Workshop pricing policy, warranty terms, VAT rules, and offer verification status for ${config.legalName}.`,
    robots: config.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value.toLocaleString("en-GB");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default function PricingPage() {
  const config = loadPricingPageConfig();
  const offersAllowed = config.allowPublicOffers && config.offersVerified;

  const publishableRows = offersAllowed
    ? config.registerRows.filter((row) => {
        if (row.publishable === false || row.verified === false) return false;
        const rowStatus = String(row.status ?? "").toLowerCase();
        return rowStatus !== "draft" && rowStatus !== "pending" && rowStatus !== "held";
      })
    : [];

  let sheets: Array<{ slug: string; sheetName: string; rowCount?: number }> = [];
  try {
    const manifest = getPricingManifest();
    if (Array.isArray(manifest)) {
      sheets = manifest
        .map((item, idx) => {
          if (!isRecord(item)) return null;
          const slug = String(item.slug ?? "").trim();
          if (!slug) return null;
          const meta = isRecord(item.meta) ? item.meta : item;
          return {
            slug,
            sheetName: String(meta.sheetName ?? item.sheetName ?? slug ?? `Sheet ${idx + 1}`),
            rowCount:
              typeof meta.rowCount === "number"
                ? meta.rowCount
                : typeof item.rowCount === "number"
                  ? item.rowCount
                  : undefined,
          };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
    }
  } catch {
    sheets = [];
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-12 pt-28 space-y-10">
        <header className="space-y-2 border-b pb-6">
          <p className="text-sm uppercase tracking-wider opacity-70">
            {config.legalName}
            {config.companyNumber ? ` (Company No. ${config.companyNumber})` : ""}
          </p>
          <h1 className="text-3xl font-semibold">Pricing &amp; Workshop Policy</h1>
          <p className="text-sm opacity-80">
            Workshop: {config.workshop}
            {config.telephone ? ` • Tel: ${config.telephone}` : ""}
            {config.email ? ` • ${config.email}` : ""}
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Standard VAT Rate
            </p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">
              {config.vatPercent}%
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Public Offer Publishing
            </p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {offersAllowed ? "Allowed" : "Held Pending Verification"}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Pricing Sheets
            </p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">
              {sheets.length}
            </p>
          </div>
        </section>

        {sheets.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Pricing Sheets</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {sheets.map((sheet) => (
                <Link
                  key={sheet.slug}
                  href={`/pricing/${sheet.slug}`}
                  className="block rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-gray-400"
                >
                  <p className="font-medium text-gray-900">{sheet.sheetName}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    {typeof sheet.rowCount === "number"
                      ? `${sheet.rowCount} rows • `
                      : ""}
                    /pricing/{sheet.slug}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Published Price Register</h2>
          {publishableRows.length > 0 ? (
            <div className="space-y-3">
              {publishableRows.map((row, idx) => (
                <article
                  key={String(row.id ?? row.slug ?? idx)}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <p className="font-medium text-gray-900">
                    {formatValue(row.title ?? row.model ?? row.id ?? `Item ${idx + 1}`)}
                  </p>
                  <dl className="mt-2 grid gap-2 sm:grid-cols-3 text-sm">
                    {Object.entries(row)
                      .filter(([k]) => !k.startsWith("_"))
                      .slice(0, 6)
                      .map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-xs text-gray-500">{k}</dt>
                          <dd className="text-gray-900">{formatValue(v)}</dd>
                        </div>
                      ))}
                  </dl>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
              Public offer rows are currently held pending verification or no rows are marked publishable.
            </p>
          )}
        </section>

        {config.openDecisions.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Open Pricing Decisions</h2>
            <ul className="space-y-2">
              {config.openDecisions.map((item, idx) => (
                <li
                  key={String(item.id ?? idx)}
                  className="rounded-lg border border-gray-200 bg-white p-3 text-sm"
                >
                  <span className="font-medium">
                    {formatValue(item.id ?? `DEC-${idx + 1}`)}:
                  </span>{" "}
                  {formatValue(item.title ?? item.notes ?? item.status)}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}