import type { Metadata } from "next";
import React from "react";
import { getHomePageData, type HomepageSection } from "@/lib/homepage-v14";

export const metadata: Metadata = {
  title: "Jaguar Land Rover Engine Specialist - Used or Rebuilt with Supply & Fit",
};

function renderFormattedText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function SectionBlock({
  section,
  headingTag = "h2",
}: {
  section: HomepageSection;
  headingTag?: "h1" | "h2" | "h3";
}) {
  const Heading = headingTag;
  const headingClass =
    headingTag === "h1"
      ? "text-3xl sm:text-4xl font-semibold tracking-tight"
      : headingTag === "h2"
        ? "text-2xl font-semibold tracking-tight"
        : "text-xl font-medium";

  const paragraphs = section.content
    ? section.content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

  return (
    <section id={section.id} className="min-w-0">
      <Heading className={headingClass}>{section.heading}</Heading>
      {paragraphs.length > 0 && (
        <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {renderFormattedText(paragraph)}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

export default function HomeRoutePage() {
  const data = getHomePageData();

  return (
    <main className="min-w-0 overflow-x-clip pt-24 sm:pt-28">
      {data.jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data.jsonLd) }}
        />
      )}

      <div className="mx-auto max-w-6xl px-6 py-12 space-y-14">
        {data.hero && <SectionBlock section={data.hero} headingTag="h1" />}

        {data.whyChoose && <SectionBlock section={data.whyChoose} headingTag="h2" />}

        {data.engineCodes.length > 0 && (
          <div className="space-y-8">
            {data.engineCodes.map((sec) => (
              <SectionBlock
                key={sec.id}
                section={sec}
                headingTag={sec.level === 2 ? "h2" : "h3"}
              />
            ))}
          </div>
        )}

        {data.howItWorks && <SectionBlock section={data.howItWorks} headingTag="h2" />}

        {data.models.length > 0 && (
          <div className="space-y-8">
            {data.models.map((sec) => (
              <SectionBlock
                key={sec.id}
                section={sec}
                headingTag={sec.level === 2 ? "h2" : "h3"}
              />
            ))}
          </div>
        )}

        {data.services.length > 0 && (
          <div className="space-y-8">
            {data.services.map((sec) => (
              <SectionBlock key={sec.id} section={sec} headingTag="h2" />
            ))}
          </div>
        )}

        {data.diagnosticsAndCare.length > 0 && (
          <div className="space-y-8">
            {data.diagnosticsAndCare.map((sec) => (
              <SectionBlock key={sec.id} section={sec} headingTag="h2" />
            ))}
          </div>
        )}

        {data.faqs.length > 0 && (
          <section
            id="frequently-asked-questions-about-jlr-engine-rebuilds-and-replacements-21"
            className="min-w-0 space-y-6"
          >
            <h2 className="text-2xl font-semibold tracking-tight">
              Frequently Asked Questions About JLR Engine Rebuilds and Replacements
            </h2>
            <div className="space-y-6">
              {data.faqs.map((faq) => (
                <SectionBlock key={faq.id} section={faq} headingTag="h3" />
              ))}
            </div>
          </section>
        )}

        {data.quote && <SectionBlock section={data.quote} headingTag="h2" />}
      </div>
    </main>
  );
}