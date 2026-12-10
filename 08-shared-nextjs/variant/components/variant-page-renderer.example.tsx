/**
 * Next.js App Router wiring example, NOT a ready-to-run project.
 * Import paths below intentionally point to components your developer implements.
 * One renderer works for all approved /models/{model}/{variant}/ routes.
 */
import type { VariantPageData } from './variant-page.types';
import {
  VariantHero, VariantQuickFacts, VariantServicePricing,
  VariantFitmentMatrix, VariantRepairScope, VariantSymptomsDiagnostic,
  VariantDecisionMatrix, VariantEngineIdentification, VariantUsedReconExplainer,
  VariantQuoteSteps, VariantRelatedLinks, VariantFaq,
} from '@/components/variants';

export function VariantPageRenderer({ page }: { page: VariantPageData }) {
  const s = page.sections;
  const engines = page.identity.engineOptions;
  return (
    <main data-page-type="variant" data-variant-id={page.variantId}>
      <VariantHero
        {...s.VariantHero}
        engines={engines}
        model={page.identity.model}
        badge={page.identity.badge}
        // VariantHero MUST render its two internal panels in this order:
        //   1. VariantHeroPrimary — H1/3 service bullets/reg form on left, garage photo slot on right.
        //   2. VariantHeroDetail — engine photo slot on left, moved intro/price table on right.
        // Hero's client QuoteFormProvider must handle real service preselection.
      />
      <VariantQuickFacts {...s.VariantQuickFacts} engines={engines} />
      <VariantServicePricing {...s.VariantServicePricing} engines={engines} />
      <VariantFitmentMatrix {...s.VariantFitmentMatrix} engines={engines} />
      <VariantRepairScope {...s.VariantRepairScope} />
      <VariantSymptomsDiagnostic {...s.VariantSymptomsDiagnostic} />
      <VariantDecisionMatrix {...s.VariantDecisionMatrix} />
      <VariantEngineIdentification {...s.VariantEngineIdentification} />
      <VariantUsedReconExplainer {...s.VariantUsedReconExplainer} />
      <VariantQuoteSteps {...s.VariantQuoteSteps} variantId={page.variantId} />
      <VariantRelatedLinks {...s.VariantRelatedLinks} />
      <VariantFaq {...s.VariantFaq} />
      {/* Produce WebPage, BreadcrumbList, AutoRepair, WebSite, three Service and FAQ schema
          from page and sitewide verified business information. Do not double-output the
          same sitewide nodes on every page if your schema framework centralises them. */}
    </main>
  );
}

// Implementation essentials:
// 1. Replace the onServiceSelected placeholder with a real client-side callback using
//    a shared QuoteFormProvider/context or URL field and preselect the correct service.
// 2. Render the same component for 1, 2 or 3 engineOptions. Show a compact engine
//    selector only when length > 1; otherwise keep the same component in the tree.
// 3. In approved_register mode, render the exact numeric rebuild and supply-and-fit pair. In quote_only mode, render “Price on registration” for both. Engine-only remains unpriced in both modes. Use the shared price disclosure.
// 4. Generate metadata from page.seo; canonical/JSON-LD URLs must match page.url.
// 5. Use the master VAT disclaimer with the relevant pricing sections; never append VAT arithmetic to individual figures.
// 6. Never render buildOnly.pricingBasis or technical verification flags on the public site.
// 7. Render the image caption only where the image is actually illustrative.

// Hero asset slots have null src/alt until real images are supplied and verified.
// Never render the image brief as if it were an authentic customer-job photograph.
// The registration CTA must be connected to the actual quote form by the developer.
