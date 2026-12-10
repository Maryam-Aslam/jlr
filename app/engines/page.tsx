import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { ENGINES_NAV } from "@/lib/engines-nav";

export const metadata: Metadata = {
  title: "Land Rover & Range Rover Engines | Complete Engine Directory",
  description:
    "Browse our complete directory of Land Rover, Range Rover, and Jaguar replacement, rebuilt, and reconditioned engines.",
};

function getEngineHeading(engine: Record<string, unknown>, slug: string): string {
  if (typeof engine.label === "string" && engine.label.trim()) {
    return engine.label;
  }
  if (typeof engine.title === "string" && engine.title.trim()) {
    return engine.title;
  }
  if (typeof engine.name === "string" && engine.name.trim()) {
    return engine.name;
  }
  return `${slug.toUpperCase()} Engine`; }  export default function EnginesDirectoryPage() { return ( <> <Header /> <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"> <div className="mb-10"> <h1 className="text-3xl font-bold tracking-tight sm:text-4xl"> All Engines </h1> <p className="mt-3 max-w-2xl text-base text-gray-600"> Select an engine code below to view full technical specifications, vehicle fitment, rebuild scope, and replacement options. </p> </div>  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"> {ENGINES_NAV.map((engine) => ( <Link key={engine.slug} href={`/engines/${engine.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-400 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-gray-700">
                  {engine.slug}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-gray-900 group-hover:underline">
                  {getEngineHeading(
                    engine as unknown as Record<string, unknown>,
                    engine.slug
                  )}
                </h2>
              </div>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-gray-700 group-hover:text-black">
                View engine details &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}