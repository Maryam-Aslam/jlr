import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import { VARIANTS_NAV } from "@/lib/variants-nav";

type VariantJson = {
  title?: string;
  description?: string;
  canonical?: string;
  index?: boolean;
  contentHtml?: string;
  html?: string;
  content?: string;
};

const VARIANTS_DIR = path.join(process.cwd(), "src", "data", "variants");

async function getVariant(slug?: string) {
  if (!slug || typeof slug !== "string") return null;

  const normalized = slug.toLowerCase();
  const navItem = VARIANTS_NAV.find((item) => item.slug === normalized);
  if (!navItem) return null;

  try {
    const raw = await fs.readFile(
      path.join(VARIANTS_DIR, `${normalized}.json`),
      "utf8"
    );
    const data = JSON.parse(raw) as VariantJson;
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
  return VARIANTS_NAV.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const variant = await getVariant(slug);
  if (!variant) return { title: "Variant Not Found" };

  return {
    title: variant.title,
    description: variant.description,
    alternates: variant.canonical ? { canonical: variant.canonical } : undefined,
    robots: variant.index === false ? { index: false, follow: false } : undefined,
  };
}

export default async function VariantDetailPage({
  params,
}: {
  params: Promise<{ slug?: string }>;
}) {
  const { slug } = await params;
  const variant = await getVariant(slug);
  if (!variant) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
          {variant.title}
        </h1>
        {variant.description && (
          <p className="mt-3 text-base text-obsidian/70">{variant.description}</p>
        )}
        <article
          className="prose prose-slate mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: variant.html }}
        />
      </main>
    </>
  );
}