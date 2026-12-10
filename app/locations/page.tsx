import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { LOCATIONS_NAV } from "@/lib/locations-nav";

export const metadata: Metadata = {
  title: "Shared Locations | JLR Engine Specialists",
  description:
    "Browse shared regional and city locations converted from 08-shared-nextjs.",
};

export default function LocationsIndexPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-medium tracking-tight text-obsidian sm:text-4xl">
            Locations ({LOCATIONS_NAV.length})
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-obsidian/70">
            Select a location below to view local service coverage, logistics, and
            engine replacement information.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS_NAV.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-5 transition hover:border-racing"
            >
              <div>
                <span className="inline-block rounded-md bg-[#F8FAF8] px-2.5 py-1 font-mono text-xs text-obsidian/70">
                  {loc.slug}
                </span>
                <h2 className="mt-2.5 font-serif text-xl font-medium text-obsidian group-hover:text-racing">
                  {loc.name}
                </h2>
              </div>
              <span className="mt-4 inline-flex items-center font-sans text-sm font-medium text-racing">
                Open location &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}