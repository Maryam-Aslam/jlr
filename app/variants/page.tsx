import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { VARIANTS_NAV } from "@/lib/variants-nav";

export const metadata: Metadata = {
  title: "Engine Variants | Land Rover & Range Rover",
  description:
    "Explore rebuild, replacement, and supply options across Land Rover and Range Rover engine variants.",
};

export default function VariantsDirectoryPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Engine Variants
          </h1>
          <p className="mt-3 max-w-2xl text-base text-gray-600">
            Select a variant below to view full details, options, and fitment
            information.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VARIANTS_NAV.map((variant) => (
            <Link
              key={variant.slug}
              href={`/variants/${variant.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-400 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-gray-700">
                  {variant.slug}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-gray-900 group-hover:underline">
                  {variant.name}
                </h2>
              </div>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                View variant details &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}