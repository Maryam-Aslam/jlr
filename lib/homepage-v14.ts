import fs from "node:fs";
import path from "node:path";

export interface HomepageSection {
  order: number;
  id: string;
  heading: string;
  level: number;
  content: string;
}

export interface HomepageV14Doc {
  slug: string;
  title: string;
  sourceFile: string;
  jsonLdRef: string | null;
  updatedAt: string;
  sectionCount: number;
  characterCount: number;
  sections: HomepageSection[];
  rawMarkdown: string;
}

export interface HomePageData {
  title: string;
  updatedAt: string;
  jsonLd: Record<string, unknown> | null;
  hero: HomepageSection | null;
  whyChoose: HomepageSection | null;
  engineCodes: HomepageSection[];
  howItWorks: HomepageSection | null;
  models: HomepageSection[];
  services: HomepageSection[];
  diagnosticsAndCare: HomepageSection[];
  faqs: HomepageSection[];
  quote: HomepageSection | null;
  allSections: HomepageSection[];
}

let cachedHomepageDoc: HomepageV14Doc | null = null;
let cachedJsonLd: Record<string, unknown> | null = null;

export function getHomepageV14Doc(): HomepageV14Doc {
  if (cachedHomepageDoc) {
    return cachedHomepageDoc;
  }

  const filePath = path.join(process.cwd(), "01-homepage", "homepage-v14-final.json");
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  cachedHomepageDoc = JSON.parse(raw) as HomepageV14Doc;
  return cachedHomepageDoc;
}

export function getHomepageSections(options?: { includeEmptyOverview?: boolean }): HomepageSection[] {
  const doc = getHomepageV14Doc();
  if (options?.includeEmptyOverview) {
    return doc.sections;
  }
  return doc.sections.filter(
    (sec) => !(sec.level === 0 && sec.heading === "Overview" && sec.content.trim() === "")
  );
}

export function getHomepageSectionById(id: string): HomepageSection | undefined {
  return getHomepageSections().find((sec) => sec.id === id);
}

export function getHomepageSectionsInRange(startOrder: number, endOrder: number): HomepageSection[] {
  return getHomepageSections().filter((sec) => sec.order >= startOrder && sec.order <= endOrder);
}

export function getHomepageJsonLd(): Record<string, unknown> | null {
  if (cachedJsonLd) {
    return cachedJsonLd;
  }

  const jsonLdPath = path.join(process.cwd(), "01-homepage", "json-ld", "homepage-v14.json");
  if (!fs.existsSync(jsonLdPath)) {
    return null;
  }

  const raw = fs.readFileSync(jsonLdPath, "utf8").replace(/^\uFEFF/, "");
  cachedJsonLd = JSON.parse(raw) as Record<string, unknown>;
  return cachedJsonLd;
}

export function getHomePageData(): HomePageData {
  const doc = getHomepageV14Doc();
  const sections = getHomepageSections();

  return {
    title: doc.title,
    updatedAt: doc.updatedAt,
    jsonLd: getHomepageJsonLd(),
    hero:
      getHomepageSectionById(
        "jaguar-land-rover-engine-specialist---used-or-rebuilt-with-supply-fit-2"
      ) ?? null,
    whyChoose: getHomepageSectionById("why-choose-jlr-engine-specialist-3") ?? null,
    engineCodes: getHomepageSectionsInRange(4, 7),
    howItWorks: getHomepageSectionById("how-it-works-8") ?? null,
    models: getHomepageSectionsInRange(9, 12),
    services: getHomepageSectionsInRange(13, 15),
    diagnosticsAndCare: getHomepageSectionsInRange(16, 20),
    faqs: sections.filter((sec) => sec.order >= 22 && sec.order <= 29),
    quote:
      getHomepageSectionById(
        "request-your-jaguar-land-rover-or-range-rover-engine-quote-30"
      ) ?? null,
    allSections: sections,
  };
}