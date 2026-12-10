import fs from "node:fs";
import path from "node:path";

export interface SourceProvenanceManifestItem {
  slug: string;
  sourceFile: string;
  jsonFile: string;
  extension: string;
  recordCount: number;
}

export interface SourceProvenanceDoc extends SourceProvenanceManifestItem {
  title: string;
  data: unknown;
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "source-provenance");

function toTitle(sourceFile: string): string {
  return sourceFile.replace(/\.[^.]+$/, "").replace(/[-_/]+/g, " ");
}

export function getSourceProvenanceManifest(): SourceProvenanceManifestItem[] {
  const manifestPath = path.join(DATA_DIR, "manifest.json");
  const raw = fs.readFileSync(manifestPath, "utf8");
  return JSON.parse(raw) as SourceProvenanceManifestItem[];
}

export function getAllSourceProvenanceDocs(): SourceProvenanceDoc[] {
  const manifest = getSourceProvenanceManifest();
  return manifest.map((item) => {
    const fullPath = path.join(DATA_DIR, item.jsonFile);
    const raw = fs.readFileSync(fullPath, "utf8");
    return {
      ...item,
      title: toTitle(item.sourceFile),
      data: JSON.parse(raw) as unknown,
    };
  });
}

export function getSourceProvenanceDocBySlug(slug?: string): SourceProvenanceDoc | null {
  if (!slug || typeof slug !== "string") return null;
  const normalized = slug.toLowerCase();
  return getAllSourceProvenanceDocs().find((doc) => doc.slug === normalized) ?? null;
}