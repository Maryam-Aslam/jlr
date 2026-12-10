import Link from "next/link";

const REMAINING_FOLDERS = [
  { code: "01", folder: "01-homepage", label: "Homepage", href: "/" },
  { code: "08", folder: "08-shared-nextjs", label: "Shared Next.js", href: "/locations" },
  { code: "09", folder: "09-redirects-and-seo", label: "Redirects & SEO", href: "/sitemap.xml" },
  { code: "10", folder: "10-pricing", label: "Pricing", href: "/services/pricing" },
  { code: "11", folder: "11-QA-and-handover", label: "QA & Handover", href: "/services/faqs" },
  { code: "12", folder: "12-source-provenance", label: "Source Provenance", href: "/services/company-information" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-racing text-white/85">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-12 sm:px-6 lg:px-10 min-[1440px]:px-[60px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5"
              aria-label="JLR Engine Specialists home"
            >
              <span className="font-serif text-[40px] font-medium leading-none tracking-[-0.03em] text-white">
                JLR
              </span>
              <span className="h-8 w-px bg-white/30" />
              <span className="font-sans text-[11px] font-medium leading-[1.25] tracking-[0.24em] text-white">
                ENGINE
                <br />
                SPECIALISTS
              </span>
            </Link>

            <p className="mt-4 max-w-sm font-sans text-[13.5px] leading-relaxed text-white/75">
              Unit A5, Billericay, Essex, CM11 1QE · 0203 488 4649
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Remaining Sections (01 &amp; 08–12)
            </h2>
            <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2 font-sans text-[13.5px]">
              {REMAINING_FOLDERS.map((item) => (
                <li key={item.folder}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-white/55">
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 font-sans text-[12px] text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} JLR Engine Specialists. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal" className="hover:text-white">
              Legal Policies
            </Link>
            <Link href="/legal/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/legal/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/legal/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
