"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface FooterSubLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  id: string;
  title: string;
  href?: string;
  items: FooterSubLink[];
}

export interface FooterProps {
  groups?: FooterGroup[];
  pricingSubLinks?: FooterSubLink[];
  qaSubLinks?: FooterSubLink[];
  provenanceSubLinks?: FooterSubLink[];
  brandName?: string;
  tagline?: string;
}

function buildFooterGroups({
  groups,
  pricingSubLinks = [],
  qaSubLinks = [],
  provenanceSubLinks = [],
}: FooterProps): FooterGroup[] {
  if (groups && groups.length > 0) {
    return groups;
  }

  return [
    {
      id: "08",
      title: "08 · Engines & Fitment",
      href: "/engines",
      items: [
        { label: "Defender Engines", href: "/engines" },
        { label: "Models & Trims", href: "/models" },
        { label: "Engine Variants", href: "/variants" },
      ],
    },
    {
      id: "09",
      title: "09 · SEO & Discovery",
      href: "/seo",
      items: [
        { label: "SEO Overview", href: "/seo" },
        { label: "Sitemap XML", href: "/sitemap.xml" },
        { label: "Robots Rules", href: "/robots.txt" },
      ],
    },
    {
      id: "10",
      title: "10 · Pricing & Policy",
      href: "/pricing",
      items:
        pricingSubLinks.length > 0
          ? pricingSubLinks
          : [{ label: "Pricing Overview", href: "/pricing" }],
    },
    {
      id: "11",
      title: "11 · QA & Handover",
      href: "/qa-and-handover",
      items:
        qaSubLinks.length > 0
          ? qaSubLinks
          : [{ label: "QA Records", href: "/qa-and-handover" }],
    },
    {
      id: "12",
      title: "12 · Source Provenance",
      href: "/source-provenance",
      items:
        provenanceSubLinks.length > 0
          ? provenanceSubLinks
          : [{ label: "All Provenance Records", href: "/source-provenance" }],
    },
  ];
}

export default function Footer(props: FooterProps) {
  const {
    brandName = "JLR Engine Specialists",
    tagline = "Billericay JLR engine specialists — rebuilds, supply & fit, and sourcing across every Defender.",
  } = props;

  const navGroups = buildFooterGroups(props);

  return (
    <footer className="mt-auto border-t border-emerald-950/70 bg-racing text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Brand Column */}
          <div className="space-y-3 lg:col-span-4">
            <p className="font-serif text-2xl tracking-tight text-white">
              {brandName}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-white/70 sm:text-sm">
              {tagline}
            </p>
          </div>

          {/* Hover-Expandable Section Cards */}
          <nav
            aria-label="Footer navigation"
            className="grid items-start gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3"
          >
            {navGroups.map((group) => (
              <div
                key={group.id}
                tabIndex={0}
                className="group relative rounded-xl border border-white/12 bg-black/15 outline-none transition-colors duration-200 hover:border-white/30 hover:bg-black/25 focus-within:border-white/30 focus-within:bg-black/25"
              >
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  {group.href ? (
                    <Link
                      href={group.href}
                      className="min-w-0 flex-1 truncate text-xs font-medium tracking-wide text-white transition hover:text-emerald-200 sm:text-sm"
                    >
                      {group.title}
                    </Link>
                  ) : (
                    <span className="min-w-0 flex-1 truncate text-xs font-medium tracking-wide text-white sm:text-sm">
                      {group.title}
                    </span>
                  )}

                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/70 transition-transform duration-200 group-hover:rotate-180 group-hover:text-emerald-200 group-focus-within:rotate-180 group-focus-within:text-emerald-200"
                  />
                </div>

                {/* Only expands for the hovered or focused group */}
                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-200 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
                  <div className="overflow-hidden">
                    <ul className="max-h-56 space-y-1 overflow-y-auto border-t border-white/10 px-3 py-2.5">
                      {group.items.map((item) => (
                        <li key={`${group.id}-${item.href}`}>
                          <Link
                            href={item.href}
                            className="block rounded-lg px-2.5 py-1.5 text-xs text-white/80 transition hover:bg-white/10 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Footer Base */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-white/50">
            Hover any section to open sub-links
          </p>
        </div>
      </div>
    </footer>
  );
}