
import fs from "node:fs/promises";
import path from "node:path";

const MODELS_DIRECTORY = path.join(
  process.cwd(),
  "src",
  "data",
  "models"
);

export interface ModelData {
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

  [key: string]: unknown;
}

/**
 * Read and parse one model JSON file.
 */
async function readModelFile(
  filename: string
): Promise<ModelData> {
  const filePath = path.join(MODELS_DIRECTORY, filename);

  const fileContent = await fs.readFile(filePath, "utf8");

  return JSON.parse(fileContent) as ModelData;
}

/**
 * Get all available model records.
 */
export async function getAllModels(): Promise<ModelData[]> {
  const files = await fs.readdir(MODELS_DIRECTORY);

  const jsonFiles = files
    .filter((file) => file.endsWith(".json"))
    .sort();

  const models = await Promise.all(
    jsonFiles.map((file) => readModelFile(file))
  );

  return models;
}

/**
 * Get one model using its URL slug.
 */
export async function getModelBySlug(
  slug: string
): Promise<ModelData | null> {
  // Only allow safe URL slugs.
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  try {
    return await readModelFile(`${slug}.json`);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}
