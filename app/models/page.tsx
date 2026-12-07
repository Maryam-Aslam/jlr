import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import Header from "@/components/Header";
import { getAllModels } from "@/lib/models";

export const metadata: Metadata = {
  title: "All Models | JLR Engine Specialists",
  description:
    "Browse all Land Rover, Range Rover, and Jaguar models for engine rebuilds, supply & fit, and replacement engines.",
};

const WRAP =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

const GLASS_CARD =
  "border border-[#063C29]/18 bg-[linear-gradient(135deg,rgba(255,255,255,0.65)_0%,rgba(255,255,255,0.34)_100%)] shadow-[0_14px_38px_rgba(6,60,41,0.08),inset_0_1px_0_rgba(255,255,255,0.82)] backdrop-blur-xl";

const GREEN_DIVIDER =
  "bg-[linear-gradient(180deg,#0C5B3A_0%,#063C29_100%)] text-white";

function detectBrand(
  slug: string,
  title: string
): "Land Rover" | "Range Rover" | "Jaguar" {
  const hay = `${slug} ${title}`.toLowerCase();
  if (
    hay.includes("range-rover") ||
    hay.includes("range rover") ||
    hay.includes("velar") ||
    hay.includes("evoque")
  ) {
    return "Range Rover";
  }
  if (
    hay.includes("jaguar") ||
    /\b(xe|xf|xj|xk|e-pace|f-pace|f-type|s-type|x-type)\b/.test(hay)
  ) {
    return "Jaguar";
  }
  return "Land Rover";
}

export default async function ModelsPage() {
  const allModels = await getAllModels();

  const grouped: Record<"Land Rover" | "Range Rover" | "Jaguar", typeof allModels> = {
    "Land Rover": [],
    "Range Rover": [],
    Jaguar: [],
  };

  for (const model of allModels) {
    grouped[detectBrand(model.slug, model.title)].push(model);
  }

  return (
    <>
      <Header />

      {/* pt-[65px] sm:pt-[77px] clears sticky Header negative margin */}
      <main className="relative isolate min-h-screen overflow-x-clip bg-[#FCF7F3] pt-[65px] font-[family-name:var(--font-montserrat)] text-[#121816] sm:pt-[77px]">
        {/* Soft masked /images/sectionone.png background matching Home */}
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
            priority
            sizes="100vw"
            className="object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-[#FCF7F3]/45" />
        </div>

        {/* Top Section: Breadcrumb + Intro + Land Rover & Range Rover */}
        <div className={`${WRAP} pt-6 pb-12 sm:pt-8 sm:pb-16`}>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 font-sans text-[14px] leading-normal text-[#68736C]"
          >
            <Link href="/" className="transition-colors hover:text-[#08794D]">
              Home
            </Link>
            <span aria-hidden className="text-[#8E9892]">
              /
            </span>
            <span className="font-normal text-[#08794D]" aria-current="page">
              Models
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span aria-hidden className="h-[2px] w-7 bg-[#063C29]" />
            <span className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#121816]">
              Vehicle Directory • {allModels.length} Models
            </span>
            <span
              aria-hidden
              className="hidden h-px max-w-[240px] flex-1 bg-gradient-to-r from-[#121816]/35 to-transparent sm:block"
            />
          </div>

          <h1 className="mt-2.5 max-w-[860px] font-[family-name:var(--font-cormorant)] text-[34px] font-medium leading-[1.12] tracking-[-0.015em] text-[#063C29] sm:text-[46px] lg:text-[54px]">
            Land Rover, Range Rover &amp; Jaguar
            <span className="block italic text-[#08794D]">Models Directory</span>
          </h1>

          <p className="mt-3 max-w-[700px] text-[15px] leading-[1.75] text-[#46534B] sm:text-[16px]">
            Select any model below to open its dedicated page with engine specifications, rebuild options, and replacement guidance.
          </p>

          {/* Land Rover */}
          <section aria-labelledby="lr-models" className="mt-10">
            <div className="mb-4 flex items-baseline justify-between border-b border-[#063C29]/15 pb-2.5">
              <h2
                id="lr-models"
                className="font-[family-name:var(--font-cormorant)] text-[28px] font-medium text-[#063C29] sm:text-[34px]"
              >
                Land Rover
              </h2>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#08794D]">
                {grouped["Land Rover"].length} Models
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {grouped["Land Rover"].map((m) => (
                <ModelCard
                  key={m.slug}
                  brand="Land Rover"
                  slug={m.slug}
                  title={m.title}
                  description={m.description}
                />
              ))}
            </div>
          </section>

          {/* Range Rover */}
          <section aria-labelledby="rr-models" className="mt-12">
            <div className="mb-4 flex items-baseline justify-between border-b border-[#063C29]/15 pb-2.5">
              <h2
                id="rr-models"
                className="font-[family-name:var(--font-cormorant)] text-[28px] font-medium text-[#063C29] sm:text-[34px]"
              >
                Range Rover
              </h2>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#08794D]">
                {grouped["Range Rover"].length} Models
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {grouped["Range Rover"].map((m) => (
                <ModelCard
                  key={m.slug}
                  brand="Range Rover"
                  slug={m.slug}
                  title={m.title}
                  description={m.description}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Green Section Divider Layer */}
        <div
          className={`${GREEN_DIVIDER} relative overflow-hidden border-y border-[#063C29]`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.14),transparent_55%)]"
          />
          <div
            className={`${WRAP} relative flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center sm:py-8`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-200">
                Jaguar Lineup
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-cormorant)] text-[26px] font-medium leading-tight text-white sm:text-[32px]">
                Jaguar Saloons, SUVs &amp; Sports Models
              </h2>
            </div>
            <Link
              href="/#how-to-order"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#063C29]"
            >
              Request Free Engine Quote <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Jaguar */}
        <div className={`${WRAP} pt-10 pb-16 sm:pt-12 sm:pb-20`}>
          <section aria-labelledby="jag-models">
            <div className="mb-4 flex items-baseline justify-between border-b border-[#063C29]/15 pb-2.5">
              <h2
                id="jag-models"
                className="font-[family-name:var(--font-cormorant)] text-[28px] font-medium text-[#063C29] sm:text-[34px]"
              >
                Jaguar
              </h2>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#08794D]">
                {grouped.Jaguar.length} Models
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {grouped.Jaguar.map((m) => (
                <ModelCard
                  key={m.slug}
                  brand="Jaguar"
                  slug={m.slug}
                  title={m.title}
                  description={m.description}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

function ModelCard({
  brand,
  slug,
  title,
  description,
}: {
  brand: string;
  slug: string;
  title: string;
  description?: string;
}) {
  return (
    <Link
      href={`/models/${slug}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] p-5 transition-all hover:-translate-y-0.5 hover:border-[#08794D]/50 ${GLASS_CARD}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#08794D] transition-colors group-hover:bg-[#063C29]"
      />

      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#08794D]">
          {brand}
        </span>

        <h3 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[25px] font-medium leading-snug text-[#063C29] transition-colors group-hover:text-[#08794D]">
          {title}
        </h3>

        {description && (
          <p className="mt-2 line-clamp-2 text-[13px] leading-[1.65] text-[#46534B]">
            {description}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#063C29]/10 pt-3 text-[13px] font-medium text-[#063C29] group-hover:text-[#08794D]">
        <span>Open model page</span>
        <ArrowRight
          size={15}
          className="transition-transform group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}