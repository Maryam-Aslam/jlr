import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import { LOCATIONS_NAV } from "@/lib/locations-nav";

interface LocationRecord {
  slug: string;
  city: string;
  region?: string;
  county?: string;
  title?: string;
  metaTitle?: string;
  metaDescription?: string;
  description?: string;
  hero?: {
    eyebrow?: string;
    heading?: string;
    subheading?: string;
  };
  sections?: Array<{
    heading?: string;
    title?: string;
    body?: string;
    content?: string;
    bullets?: string[];
    items?: string[];
  }>;
  faqs?: Array<{
    question?: string;
    q?: string;
    answer?: string;
    a?: string;
  }>;
  [key: string]: unknown;
}

const LOCATIONS_DIR = path.join(process.cwd(), "src", "data", "locations");

function getLocationData(slug: string): LocationRecord | null {
  const filePath = path.join(LOCATIONS_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw) as LocationRecord;
}

export function generateStaticParams() {
  return LOCATIONS_NAV.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getLocationData(slug);

  if (!data) {
    return { title: "Location Not Found | JLR Engine Specialists" };
  }

  return {
    title:
      data.metaTitle ||
      data.title ||
      `Land Rover & Range Rover Engine Specialists in ${data.city} | JLR Engine Specialists`,
    description:
      data.metaDescription ||
      data.description ||
      `Engine rebuilding, replacement engines, and UK-wide vehicle recovery serving ${data.city}.`,
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getLocationData(slug);

  if (!data) {
    notFound();
  }

  const heading =
    data.hero?.heading ||
    data.title ||
    `JLR Engine Specialists — ${data.city}`;

  const subheading =
    data.hero?.subheading ||
    data.description ||
    `Independent Essex workshop providing engine rebuilding, supply and fit, and UK-wide recovery for Land Rover, Range Rover, and Jaguar owners in ${data.city}.`;

  const sections = Array.isArray(data.sections) ? data.sections : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-racing hover:underline"
          >
            <ArrowLeft size={15} />
            Back to All Locations ({LOCATIONS_NAV.length})
          </Link>
        </div>

        {/* Hero Card */}
        <section className="rounded-2xl border border-hairline bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-racing">
            <MapPin size={14} />
            <span>
              {data.hero?.eyebrow ||
                [data.city, data.county, data.region].filter(Boolean).join(" · ")}
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-obsidian sm:text-4xl lg:text-[42px]">
            {heading}
          </h1>

          <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-obsidian/75">
            {subheading}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
            <Link href="/services/get-a-quote" className="btn-cta">
              Request a Free Quote <ArrowRight size={16} />
            </Link>
            <a
              href="tel:02034884649"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-hairline bg-[#F8FAF8] px-5 font-sans text-sm font-medium text-obsidian transition-colors hover:border-racing hover:text-racing"
            >
              <Phone size={15} className="text-racing" />
              0203 488 4649
            </a>
          </div>
        </section>

        {/* Structured Content Sections */}
        {sections.length > 0 && (
          <div className="mt-8 space-y-6">
            {sections.map((section, idx) => {
              const secTitle = section.heading || section.title;
              const secBody = section.body || section.content;
              const list = section.bullets || section.items || [];

              return (
                <section
                  key={idx}
                  className="rounded-2xl border border-hairline bg-white p-6 sm:p-8"
                >
                  {secTitle && (
                    <h2 className="font-serif text-2xl font-medium text-obsidian">
                      {secTitle}
                    </h2>
                  )}
                  {secBody && (
                    <p className="mt-3 font-sans text-[15px] leading-relaxed text-obsidian/80">
                      {secBody}
                    </p>
                  )}
                  {list.length > 0 && (
                    <ul className="mt-4 space-y-2 font-sans text-[14.5px] text-obsidian/80">
                      {list.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-racing" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* FAQs */}
        {faqs.length > 0 && (
          <section className="mt-8 rounded-2xl border border-hairline bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-obsidian">
              Frequently Asked Questions — {data.city}
            </h2>
            <div className="mt-5 divide-y divide-hairline">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-sans text-base font-semibold text-obsidian">
                    {faq.question || faq.q}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-obsidian/75">
                    {faq.answer || faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}