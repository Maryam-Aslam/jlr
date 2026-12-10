
import fs from "node:fs/promises";
import path from "node:path";

const ENGINES_DIRECTORY = path.join(
  process.cwd(),
  "src",
  "data",
  "engines"
);

export interface EngineData {
  slug: string;
  title: string;
  description?: string;
  canonical?: string;

  index?: boolean;

  robots?: {
    index: boolean;
    follow: boolean;
  };

  status: "draft" | "published";
  publishable: boolean;

  contentMarkdown: string;
  contentHtml: string;

  jsonLd: unknown | null;
  jsonLdFile: string | null;

  [key: string]: unknown;
}

// Read one engine JSON file.
async function readEngineFile(
  filename: string
): Promise<EngineData> {
  const filePath = path.join(
    ENGINES_DIRECTORY,
    filename
  );

  const fileContent = await fs.readFile(
    filePath,
    "utf8"
  );

  return JSON.parse(fileContent) as EngineData;
}

// Get all engine records.
export async function getAllEngines(): Promise<EngineData[]> {
  const files = await fs.readdir(ENGINES_DIRECTORY);

  const jsonFiles = files
    .filter((file) => file.endsWith(".json"))
    .sort();

  const engines = await Promise.all(
    jsonFiles.map((file) => readEngineFile(file))
  );

  return engines;
}

// Get one engine by URL slug.
export async function getEngineBySlug(
  slug: string
): Promise<EngineData | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  try {
    return await readEngineFile(`${slug}.json`);
  } catch (error) {
    if (
      (error as NodeJS.ErrnoException).code === "ENOENT"
    ) {
      return null;
    }

    throw error;
  }
}
