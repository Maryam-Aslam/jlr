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

function toSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

function parseMarkdownToHomepageDoc(markdown: string, jsonLdExists: boolean): HomepageV14Doc {
  const normalized = markdown.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
  const titleMatch = normalized.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : "Jaguar Land Rover Engine Specialist";

  const lines = normalized.split("\n");
  const sections: HomepageSection[] = [];
  let currentHeading = "Overview";
  let currentLevel = 0;
  let currentSlug = "overview";
  let buffer: string[] = [];
  let order = 0;

  const flush = () => {
    const content = buffer.join("\n").trim();
    if (currentHeading !== "Overview" || content.length > 0) {
      order += 1;
      sections.push({
        order,
        id: `${currentSlug}-${order}`,
        heading: currentHeading,
        level: currentLevel,
        content,
      });
    }
    buffer = [];
  };

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      flush();
      currentLevel = headingMatch[1].length;
      currentHeading = headingMatch[2].trim();
      currentSlug = toSlug(currentHeading);
    } else {
      buffer.push(line);
    }
  }
  flush();

  return {
    slug: "homepage-v14-final",
    title,
    sourceFile: "01-homepage/homepage-v14-final.md",
    jsonLdRef: jsonLdExists ? "01-homepage/json-ld/homepage-v14.json" : null,
    updatedAt: new Date().toISOString().slice(0, 10),
    sectionCount: sections.length,
    characterCount: normalized.length,
    sections,
    rawMarkdown: normalized,
  };
}

export function getHomepageV14Doc(): HomepageV14Doc {
  if (cachedHomepageDoc) {
    return cachedHomepageDoc;
  }

  const baseDir = path.join(process.cwd(), "01-homepage");
  const jsonFilePath = path.join(baseDir, "homepage-v14-final.json");
  const mdFilePath = path.join(baseDir, "homepage-v14-final.md");
  const jsonLdPath = path.join(baseDir, "json-ld", "homepage-v14.json");

  if (fs.existsSync(jsonFilePath)) {
    const raw = fs.readFileSync(jsonFilePath, "utf8").replace(/^\uFEFF/, "");
    cachedHomepageDoc = JSON.parse(raw) as HomepageV14Doc;
    return cachedHomepageDoc;
  }

  if (fs.existsSync(mdFilePath)) {
    const rawMd = fs.readFileSync(mdFilePath, "utf8").replace(/^\uFEFF/, "");
    cachedHomepageDoc = parseMarkdownToHomepageDoc(rawMd, fs.existsSync(jsonLdPath));
    return cachedHomepageDoc;
  }

  return {
    slug: "homepage-v14-final",
    title: "Jaguar Land Rover Engine Specialist",
    sourceFile: "01-homepage/homepage-v14-final.md",
    jsonLdRef: null,
    updatedAt: "",
    sectionCount: 0,
    characterCount: 0,
    sections: [],
    rawMarkdown: "",
  };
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