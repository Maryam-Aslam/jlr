import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { CITIES_NAV } from "@/lib/cities-nav";

export const metadata: Metadata = {
  title: "Locations & Cities | Land Rover & Range Rover Specialists",
  description:
    "Browse city and regional locations for Land Rover, Range Rover, and Jaguar engine services.",
};

export default function CitiesDirectoryPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
            All Locations ({CITIES_NAV.length})
          </h1>
          <p className="mt-3 max-w-2xl text-base text-obsidian/70">
            Select a city below to view local service details, engine
            rebuilding, and replacement coverage.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES_NAV.map((city) => (
            <Link
              key={city.slug}
              href={`/cities/${city.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-400 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-gray-700">
                  {city.slug}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-gray-900 group-hover:underline">
                  {city.name}
                </h2>
              </div>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                View city details &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}