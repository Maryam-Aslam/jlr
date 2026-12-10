import centralSitePolicy from "./central-site-policy.json";
import sfPriceRegister from "./sf-price-register.json";
import sfPricingRules from "./sf-pricing-rules.json";
import sfPageLookup from "./sf-page-lookup.json";
import rebuildPriceRegister from "./rebuild-price-register.json";
import openDecisions from "./open-decisions.json";
import readmeData from "./readme.json";
import workbookManifest from "./workbook-manifest.json";

export interface PricingRecord {
  _row: number;
  [key: string]: unknown;
}

export const SITE_POLICY = centralSitePolicy;
export const WORKBOOK_MANIFEST = workbookManifest;
export const README_NOTES = readmeData as PricingRecord[];
export const SF_PRICE_REGISTER = sfPriceRegister as PricingRecord[];
export const SF_PRICING_RULES = sfPricingRules as PricingRecord[];
export const SF_PAGE_LOOKUP = sfPageLookup as PricingRecord[];
export const REBUILD_PRICE_REGISTER = rebuildPriceRegister as PricingRecord[];
export const OPEN_DECISIONS = openDecisions as PricingRecord[];

export function isOfferPublicationAllowed(): boolean {
  return (
    !SITE_POLICY.pricing.publishedOffersHeldUntilVerified &&
    !SITE_POLICY.pricing.accountantReconciliationRequired
  );
}

export function getPublishablePriceRows(): PricingRecord[] {
  return SF_PRICE_REGISTER.filter((row) => {
    const gate = String(row["Gate result"] ?? "").trim().toUpperCase();
    const publishable = String(row["Publishable?"] ?? "").trim().toUpperCase();
    const override = String(row["Override (type EXCLUDE to block)"] ?? "").trim().toUpperCase();
    return gate === "PASS" && publishable === "YES" && override !== "EXCLUDE";
  });
}