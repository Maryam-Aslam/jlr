import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import { CITIES_NAV } from "@/lib/cities-nav";

type CityJson = {
  title?: string;
  description?: string;
  canonical?: string;
  index?: boolean;
  contentHtml?: string;
  html?: string;
  content?: string;
};

const CITIES_DIR = path.join(process.cwd(), "src", "data", "cities");

async function getCity(slug?: string) {
  if (!slug || typeof slug !== "string") return null;

  const normalized = slug.toLowerCase();
  const navItem = CITIES_NAV.find((item) => item.slug === normalized);
  if (!navItem) return null;

  try {
    const raw = await fs.readFile(
      path.join(CITIES_DIR, `${normalized}.json`),
      "utf8"
    );
    const data = JSON.parse(raw) as CityJson;
    const html = data.contentHtml ?? data.html ?? data.content ?? "";

    if (!html.trim()) return null;

    return {
      title: data.title ?? navItem.name,
      description: data.description ?? "",
      canonical: data.canonical,
      index: data.index,
      html,
    };
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return CITIES_NAV.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = await getCity(slug);
  if (!city) return { title: "City Not Found" };

  return {
    title: city.title,
    description: city.description,
    alternates: city.canonical ? { canonical: city.canonical } : undefined,
    robots: city.index === false ? { index: false, follow: false } : undefined,
  };
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const city = await getCity(slug);
  if (!city) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
          {city.title}
        </h1>
        {city.description && (
          <p className="mt-3 text-base text-obsidian/70">{city.description}</p>
        )}
        <article
          className="prose prose-slate mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: city.html }}
        />
      </main>
    </>
  );
}
