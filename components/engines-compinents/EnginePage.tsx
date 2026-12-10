
import Link from "next/link";

export type EnginePageData = {
  title: string;
  description?: string;
  canonical?: string;
  index?: boolean;
  html: string;
};

type EnginePageProps = {
  engine: EnginePageData;
};

const WRAP =
  "mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 min-[1440px]:px-[60px]";

export default function EnginePage({ engine }: EnginePageProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#1B1C1C]">
      {/* HERO */}
      <section className="relative border-b border-[#E5EAE6] bg-[#F7F9F7]">
        <div className={`${WRAP} relative py-24 sm:py-32 lg:py-40`}>
          {/* Background decoration */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#0A3821]/[0.04] to-transparent" />

          <div className="relative max-w-4xl">
            {/* Breadcrumb */}
            <div className="mb-8 flex flex-wrap items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#68746C]">
              <Link
                href="/"
                className="transition-colors hover:text-[#0A3821]"
              >
                Home
              </Link>

              <span>/</span>

              <Link
                href="/engines"
                className="transition-colors hover:text-[#0A3821]"
              >
                Engines
              </Link>

              <span>/</span>

              <span className="text-[#0A3821]">Engine Details</span>
            </div>

            {/* Eyebrow */}
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#0A3821] sm:text-sm">
              Jaguar Land Rover Engine Specialists
            </p>

            {/* Title */}
            <h1 className="max-w-4xl font-serif text-[42px] font-medium leading-[1.08] tracking-[-0.025em] text-[#1B1C1C] sm:text-[52px] lg:text-[58px]">
              {engine.title}
            </h1>

            {/* Description */}
            {engine.description && (
              <p className="mt-7 max-w-2xl font-sans text-base leading-8 text-[#59645D] sm:text-lg">
                {engine.description}
              </p>
            )}

            {/* CTA buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/get-a-quote/"
                className="inline-flex min-h-[52px] items-center justify-center bg-[#0A3821] px-7 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#174F31]"
              >
                Request Your Engine Quote
                <span className="ml-3 text-lg">→</span>
              </Link>

              <Link
                href="/engines"
                className="inline-flex min-h-[52px] items-center justify-center border border-[#CBD5CD] bg-white px-7 font-sans text-sm font-semibold text-[#0A3821] transition-colors hover:border-[#0A3821] hover:bg-[#F1F5F1]"
              >
                Browse All Engines
              </Link>
            </div>

            {/* Trust points */}
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#DDE4DE] pt-6">
              {[
                "JLR Engine Specialists",
                "12-Month Warranty Subject to Terms",
                "UK-Wide Service",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 font-sans text-xs font-medium text-[#536057] sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#174F31]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENGINE CONTENT FROM JSON */}
      <section className={`${WRAP} py-14 sm:py-20 lg:py-24`}>
        <article
          className="
            engine-content mx-auto max-w-[1050px]
            font-sans text-[15px] leading-[1.85] text-[#465149]
            sm:text-base

            [&_h1]:mb-7 [&_h1]:mt-12
            [&_h1]:font-serif [&_h1]:text-4xl
            [&_h1]:font-medium [&_h1]:leading-tight
            [&_h1]:text-[#1B1C1C]

            [&_h2]:mb-5 [&_h2]:mt-16
            [&_h2]:border-b [&_h2]:border-[#E3E9E4]
            [&_h2]:pb-4 [&_h2]:font-serif
            [&_h2]:text-3xl [&_h2]:font-medium
            [&_h2]:leading-tight [&_h2]:text-[#0A3821]
            sm:[&_h2]:text-[38px]

            [&_h3]:mb-3 [&_h3]:mt-9
            [&_h3]:font-serif [&_h3]:text-2xl
            [&_h3]:font-medium [&_h3]:text-[#1B1C1C]

            [&_p]:mb-5

            [&_strong]:font-semibold
            [&_strong]:text-[#1B1C1C]

            [&_ul]:mb-7 [&_ul]:ml-6
            [&_ul]:list-disc [&_ul]:space-y-2

            [&_ol]:mb-7 [&_ol]:ml-6
            [&_ol]:list-decimal [&_ol]:space-y-2

            [&_li]:pl-1

            [&_a]:font-medium [&_a]:text-[#0A3821]
            [&_a]:underline [&_a]:decoration-[#0A3821]/30
            [&_a]:underline-offset-4
            [&_a:hover]:decoration-[#0A3821]

            [&_blockquote]:my-8
            [&_blockquote]:border-l-4
            [&_blockquote]:border-[#174F31]
            [&_blockquote]:bg-[#F5F8F5]
            [&_blockquote]:px-6 [&_blockquote]:py-4

            [&_table]:my-8 [&_table]:w-full
            [&_table]:border-collapse
            [&_table]:text-left
            [&_table]:text-sm

            [&_thead]:bg-[#0A3821]
            [&_thead]:text-white

            [&_th]:px-4 [&_th]:py-4
            [&_th]:font-semibold

            [&_td]:border-b [&_td]:border-[#E3E9E4]
            [&_td]:px-4 [&_td]:py-4

            [&_tr:nth-child(even)]:bg-[#F7F9F7]

            [&_hr]:my-12 [&_hr]:border-[#E3E9E4]
          "
          dangerouslySetInnerHTML={{ __html: engine.html }}
        />
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0A3821]">
        <div
          className={`${WRAP} flex flex-col justify-between gap-8 py-14 sm:py-16 lg:flex-row lg:items-center`}
        >
          <div className="max-w-2xl">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#A9C5B0]">
              Need help identifying your engine?
            </p>

            <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              Get the Right Engine for Your Vehicle
            </h2>

            <p className="mt-4 font-sans text-sm leading-7 text-white/70 sm:text-base">
              Send us your registration and engine details. Our team will
              check compatibility and explain the available options in a
              written quotation.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/get-a-quote/"
              className="inline-flex min-h-[52px] items-center justify-center bg-white px-7 font-sans text-sm font-semibold text-[#0A3821] transition-colors hover:bg-[#EAF0EB]"
            >
              Request a Free Quote
              <span className="ml-3 text-lg">→</span>
            </Link>

            <a
              href="tel:02034884649"
              className="inline-flex min-h-[52px] items-center justify-center border border-white/40 px-7 font-sans text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Call 0203 488 4649
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
