import Footer, { type FooterSubLink } from "@/components/Footer";
import { getPricingManifest } from "@/lib/pricing-sheets";
import { getAllQaHandoverDocs } from "@/lib/qa-and-handover";
import { getAllSourceProvenanceDocs } from "@/lib/source-provenance";

export default function FooterServer() {
  let pricingSubLinks: FooterSubLink[] = [];
  let qaSubLinks: FooterSubLink[] = [];
  let provenanceSubLinks: FooterSubLink[] = [];

  try {
    pricingSubLinks = getPricingManifest().map((sheet) => ({
      label: `${sheet.sheetName} (${sheet.rowCount})`,
      href: `/pricing/${sheet.slug}`,
    }));
  } catch {
    pricingSubLinks = [];
  }

  try {
    qaSubLinks = getAllQaHandoverDocs().map((doc) => ({
      label: doc.title,
      href: `/qa-and-handover/${doc.slug}`,
    }));
  } catch {
    qaSubLinks = [];
  }

  try {
    provenanceSubLinks = getAllSourceProvenanceDocs().map((doc) => ({
      label: doc.title,
      href: `/source-provenance/${doc.slug}`,
    }));
  } catch {
    provenanceSubLinks = [];
  }

  return (
    <Footer
      pricingSubLinks={pricingSubLinks}
      qaSubLinks={qaSubLinks}
      provenanceSubLinks={provenanceSubLinks}
    />
  );
}