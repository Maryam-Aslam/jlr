/**
 * JaguarLandRoverSpecialist.uk — canonical input for variant-v2 pages.
 * Implementation contract only; copy lives in nextjs-data/*.json.
 * All 12 components are required, in the fixed order in the renderer.
 */
export type ServiceType = 'rebuild' | 'supply-fit' | 'engine-only';
export type VariantEngineOption = {
  engineCode: string;
  engineName: string;
  outputPS: number;
  fuel: string;
  fromYear: string | null;
  toYear: string | null;
  priceRegisterId: string | null;
  rebuildPriceFrom: number | null;
  supplyFitPriceFrom: number | null;
  fitmentRule: string;
};
export type VariantServiceOption = {
  type: ServiceType;
  label: string;
  priceFrom: number | null;
  priceDisplay: string;
  warranty: string;
};
export type VariantLink = { text: string; url: string };
export type VariantFaqItem = { q: string; a: string };
export type VariantPageData = {
  schemaVersion: 'variant-v2';
  pageType: 'variant';
  variantId: string;
  url: string;
  seo: {
    title: string;
    description: string;
    canonical: string;
    robots: string;
  };
  identity: {
    brand: string;
    model: string;
    generation: string;
    badge: string;
    body_styles: string;
    engine_code: string;
    fuel: string;
    output_ps: number;
    outputDisplay: string;
    years: string;
    /** One to three engine configurations, not just one string. */
    engineOptions: VariantEngineOption[];
  };
  keywordCluster: {
    transactional: string[];
    pricing: string[];
    problem_solution: string[];
    identity: string[];
    product_comparison: string[];
  };
  sections: {
    VariantHero: {
      h1: string;
      intro: string;
      priceOptions: VariantServiceOption[];
      image: { type: 'genuine-or-illustrative'; alt: string; caption: string };
      primaryCTA: string;
      secondaryCTA: string;
      priceDisclaimer: 'Displayed consumer starting prices include VAT.';
      /** Hero-only layout upgrade. Both panels remain within the existing VariantHero component. */
      layoutVersion: 'split-hero-v1';
      primary: {
        h1: string;
        engineDescriptor: string;
        summary: string;
        serviceBullets: {type: ServiceType; label: string; priceDisplay: string; description: string}[];
        priceDisclaimer: string;
        registrationBox: {
          label: string; fieldLabel: string; fieldName: 'registration'; submitLabel: string;
          submitUrl: string; alternativeLabel: string; alternativeUrl: string; note: string;
        };
        garageImage: {src: string | null; alt: string | null; brief: string; status: 'asset-required'};
      };
      detail: {
        h2: string; originalIntro: string; symptomSummary: string;
        options: VariantServiceOption[]; priceDisclaimer: string; scopeCaveat: string;
        ctaLabel: string; ctaUrl: string;
        engineImage: {src: string | null; alt: string | null; brief: string; status: 'asset-required'};
      };
    };
    VariantQuickFacts: {
      engineName: string;
      code: string;
      years: string;
      outputPS: number;
      bodyStyles: string;
      detail: string;
    };
    VariantServicePricing: {
      priceOptions: VariantServiceOption[];
      disclaimer: string | null;
      keyCaveat: string;
    };
    VariantFitmentMatrix: {
      rows: { application: string; engine: string; confirmation: string }[];
      bodyNote: string;
    };
    VariantRepairScope: {
      summary: string;
      checks: string[];
      costFactors: string[];
    };
    VariantSymptomsDiagnostic: {
      rows: { symptom: string; inspection: string; nextStep: string }[];
      note: string;
    };
    VariantDecisionMatrix: {
      rebuild: string;
      supplyFit: string;
      engineOnly: string;
    };
    VariantEngineIdentification: {
      howTo: string;
      requiredInputs: string[];
    };
    VariantUsedReconExplainer: {
      lead: string;
      decision: string;
    };
    VariantQuoteSteps: {
      steps: string[];
      cta: string;
    };
    VariantRelatedLinks: {
      parent: string;
      engine: string;
      siblings: VariantLink[];
      services: VariantLink[];
    };
    VariantFaq: { items: VariantFaqItem[] };
  };
  /** Never render this on the public site. */
  buildOnly: {
    priceRegisterId: string | null;
    priceStatus: 'DIRECT_REGISTER' | 'QUOTE_ONLY';
    pricingBasis: 'approved_register' | 'quote_only';
    researchSources: string[];
    notes: string[];
    publicationApproved: boolean;
    contentStatus: 'CONTENT_DRAFT_PRICE_REVIEW' | 'CONTENT_DRAFT_TECH_REVIEW' | 'CONTENT_APPROVED' | 'PUBLICATION_APPROVED';
  };
};

/** Validate before building; this is illustrative and can be implemented in Zod. */
export function assertVariantData(page: VariantPageData): void {
  if (page.schemaVersion !== 'variant-v2' || page.pageType !== 'variant') throw Error('Invalid template');
  if (!page.url.startsWith('/models/') || !page.url.endsWith('/')) throw Error('Invalid canonical route');
  if (page.identity.engineOptions.length < 1 || page.identity.engineOptions.length > 3) throw Error('Expected 1–3 engines');
  if (page.sections.VariantFaq.items.length < 6 || page.sections.VariantFaq.items.length > 8) throw Error('FAQ count must be 6–8');
  if (page.sections.VariantServicePricing.priceOptions.length !== 3) throw Error('Expected three service options');
  const p = page.sections.VariantServicePricing.priceOptions;
  const [rebuild, fitted, engineOnly] = p;
  if (rebuild.type !== 'rebuild' || fitted.type !== 'supply-fit' || engineOnly.type !== 'engine-only') throw Error('Wrong service order');
  if (page.buildOnly.pricingBasis === 'approved_register') {
    if (!(rebuild.priceFrom !== null && rebuild.priceFrom > 0) ||
        !(fitted.priceFrom !== null && fitted.priceFrom > rebuild.priceFrom)) {
      throw Error('Approved-register variant must use a valid approved rebuild and fitted pair');
    }
  } else if (page.buildOnly.pricingBasis === 'quote_only') {
    if (rebuild.priceFrom !== null || fitted.priceFrom !== null) throw Error('Quote-only variant must have no published rebuild or fitted prices');
    if (rebuild.priceDisplay !== 'Price on registration' || fitted.priceDisplay !== 'Price on registration') {
      throw Error('Quote-only variant must request price on registration');
    }
  } else throw Error('Unknown pricing basis');
  if (engineOnly.priceFrom !== null) throw Error('Engine-only must not have a published price');
  if (page.sections.VariantServicePricing.disclaimer !== 'All prices shown exclude VAT.') throw Error('Pricing disclosure missing');
  if (page.sections.VariantHero.priceDisclaimer !== 'All prices shown exclude VAT.') throw Error('Hero pricing disclosure missing');
  const hero = page.sections.VariantHero;
  if (hero.layoutVersion !== 'split-hero-v1') throw Error('Split hero layout required');
  if (hero.primary.serviceBullets.length !== 3 || hero.detail.options.length !== 3) throw Error('Expected three hero options in each panel');
  if (hero.detail.originalIntro !== hero.intro) throw Error('Hero introduction was changed during migration');
  if (hero.primary.priceDisclaimer !== hero.priceDisclaimer || hero.detail.priceDisclaimer !== hero.priceDisclaimer) throw Error('Split hero VAT disclosure mismatch');
  if (hero.primary.garageImage.status !== 'asset-required' || hero.detail.engineImage.status !== 'asset-required') throw Error('Unverified hero images must remain placeholders');
}
