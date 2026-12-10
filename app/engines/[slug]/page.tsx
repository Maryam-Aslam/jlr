import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import EnginePage, {
  type EnginePageData,
} from "@/components/engines-compinents/EnginePage";
import { ENGINES_NAV } from "@/lib/engines-nav";

type EngineJson = {
  title?: string;
  description?: string;
  canonical?: string;
  index?: boolean;
  html?: string;
  contentHtml?: string;
  content?: string;
  body?: string;
  [key: string]: unknown;
};

type LoadedEngine = EnginePageData & {
  index?: boolean;
  canonical?: string;
};

async function readEngineFile(slug: string): Promise<string | null> {
  const candidates = [
    path.join(process.cwd(), "src\\data", "engines", `${slug}.json`),
    path.join(process.cwd(), "src", "data", "engines", `${slug}.json`),
  ];

  for (const filePath of candidates) {
    try {
      return await fs.readFile(filePath, "utf8");
    } catch {
      // try next path
    }
  }
  return null;
}

async function getEngine(slug: string): Promise<LoadedEngine | null> {
  const normalized = slug.toLowerCase();
  const exists = ENGINES_NAV.some((engine) => engine.slug === normalized);

  if (!exists) {
    return null;
  }

  try {
    const file = await readEngineFile(normalized);
    if (!file) {
      console.error(`Engine JSON file not found for: ${normalized}`);
      return null;
    }

    const data = JSON.parse(file) as EngineJson;

    const html =
      data.html ??
      data.contentHtml ??
      data.content ??
      data.body ??
      "";

    if (typeof html !== "string" || !html.trim()) {
      console.error(`Engine content is missing or empty for: ${normalized}`);
      return null;
    }

    return {
      title: data.title ?? `${normalized.toUpperCase()} Engine`,
      description: data.description ?? "",
      canonical: data.canonical,
      index: data.index,
      html,
    };
  } catch (error) {
    console.error(`Could not load engine: ${normalized}`, error);
    return null;
  }
}

export function generateStaticParams() {
  return ENGINES_NAV.map((engine) => ({
    slug: engine.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const engine = await getEngine(slug);

  if (!engine) {
    return {
      title: "Engine Not Found",
      robots: { index: false, follow: true },
    };
  }

  return {
    title: engine.title,
    description: engine.description,
    alternates: engine.canonical ? { canonical: engine.canonical } : undefined,
    robots: {
      index: engine.index === true,
      follow: true,
    },
  };
}

export default async function EngineDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const engine = await getEngine(slug);

  if (!engine) {
    notFound();
  }

  return (
    <>
      <Header />
      <EnginePage engine={engine} />
    </>
  );
}