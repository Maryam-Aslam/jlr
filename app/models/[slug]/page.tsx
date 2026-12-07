import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import Header from "@/components/Header";
import { getAllModels, getModelBySlug } from "@/lib/models";

interface ModelPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Generate a static route for each model.
 */
export async function generateStaticParams() {
  const models = await getAllModels();

  return models.map((model) => ({
    slug: model.slug,
  }));
}

/**
 * Prevent unknown model URLs from being generated.
 */
export const dynamicParams = false;

/**
 * Keep every model page out of search engine indexes
 * until its content has been approved.
 */
export async function generateMetadata({
  params,
}: ModelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = await getModelBySlug(slug);

  if (!model) {
    return {
      title: "Model Not Found",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {
    title: model.title,
    description: model.description,
    alternates: model.canonical
      ? {
          canonical: model.canonical,
        }
      : undefined,
    robots: {
      index: false,
      follow: true,
    },
  };
}

/**
 * Dynamic model detail page.
 */
export default async function ModelPage({ params }: ModelPageProps) {
  const { slug } = await params;

  const model = await getModelBySlug(slug);

  if (!model) {
    notFound();
  }

  return (
    <>
      <Header />

      {/* pt-[65px] sm:pt-[77px] offsets Header's negative margin so top content never collides */}
      <main className="relative isolate min-h-screen overflow-x-clip bg-[#F7F1EE] pt-[65px] font-[family-name:var(--font-montserrat)] text-[#121816] sm:pt-[77px]">
        {/* Soft masked /images/sectionone.png background matching Home & /models */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 88%, transparent 100%)",
          }}
        >
          <Image
            src="/images/sectionone.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-[#F7F1EE]/55" />
        </div>

        {/* Breadcrumb + Green Accent Layer */}
        <div className="border-b border-[#063C29]/12 bg-white/40 backdrop-blur-xs">
          <div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 lg:px-12">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-sans text-[14px] leading-normal text-[#68736C]"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[#08794D]"
              >
                Home
              </Link>

              <span aria-hidden className="text-[#8E9892]">
                /
              </span>

              <Link
                href="/models"
                className="transition-colors hover:text-[#08794D]"
              >
                Models
              </Link>

              <span aria-hidden className="text-[#8E9892]">
                /
              </span>

              <span className="font-normal text-[#08794D]" aria-current="page">
                {model.title}
              </span>
            </nav>
          </div>
          <div className="h-[3px] w-full bg-[linear-gradient(90deg,#063C29_0%,#08794D_55%,transparent_100%)]" />
        </div>

        {/* Model content */}
        <article className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          <div
            className="
              model-content
              [&_h1]:mb-6
              [&_h1]:font-[family-name:var(--font-cormorant)]
              [&_h1]:text-4xl
              [&_h1]:font-medium
              [&_h1]:leading-tight
              [&_h1]:text-[#063C29]
              sm:[&_h1]:text-5xl
              lg:[&_h1]:text-[58px]

              [&_h2]:mb-5
              [&_h2]:mt-12
              [&_h2]:font-[family-name:var(--font-cormorant)]
              [&_h2]:text-3xl
              [&_h2]:font-medium
              [&_h2]:leading-tight
              [&_h2]:text-[#063C29]
              sm:[&_h2]:text-4xl

              [&_h3]:mb-4
              [&_h3]:mt-8
              [&_h3]:font-[family-name:var(--font-cormorant)]
              [&_h3]:text-2xl
              [&_h3]:font-medium
              [&_h3]:text-[#063C29]

              [&_p]:mb-5
              [&_p]:font-[family-name:var(--font-montserrat)]
              [&_p]:text-sm
              [&_p]:leading-[1.8]
              [&_p]:text-[#46534B]
              sm:[&_p]:text-base

              [&_ul]:mb-6
              [&_ul]:list-disc
              [&_ul]:space-y-3
              [&_ul]:pl-6

              [&_ol]:mb-6
              [&_ol]:list-decimal
              [&_ol]:space-y-3
              [&_ol]:pl-6

              [&_li]:font-[family-name:var(--font-montserrat)]
              [&_li]:text-sm
              [&_li]:leading-[1.8]
              [&_li]:text-[#46534B]

              [&_strong]:font-semibold
              [&_strong]:text-[#063C29]

              [&_a]:text-[#08794D]
              [&_a]:underline
              [&_a]:underline-offset-4
              [&_a:hover]:text-[#063C29]

              [&_table]:my-8
              [&_table]:w-full
              [&_table]:border-collapse
              [&_table]:bg-white/75
              [&_table]:text-left

              [&_th]:border
              [&_th]:border-[#D8DCD5]
              [&_th]:bg-[#063C29]
              [&_th]:px-4
              [&_th]:py-3
              [&_th]:text-sm
              [&_th]:font-medium
              [&_th]:text-white

              [&_td]:border
              [&_td]:border-[#D8DCD5]
              [&_td]:px-4
              [&_td]:py-3
              [&_td]:text-sm
              [&_td]:text-[#46534B]

              [&_blockquote]:my-6
              [&_blockquote]:border-l-4
              [&_blockquote]:border-[#08794D]
              [&_blockquote]:bg-white/65
              [&_blockquote]:px-5
              [&_blockquote]:py-4

              [&_hr]:my-10
              [&_hr]:border-[#D8DCD5]
            "
            dangerouslySetInnerHTML={{
              __html: model.contentHtml,
            }}
          />
        </article>
      </main>
    </>
  );
}