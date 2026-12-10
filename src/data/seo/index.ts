import rawRedirects from "./redirects.json";
import rawAliases from "./aliases.json";
import rawRegistry from "./page-url-registry.json";
import rawLaunchPlan from "./city-launch-plan.json";
import rawSitemapCandidates from "./city-sitemap-candidates.json";
import rawLinkRemap from "./internal-link-remap.json";

export interface SeoRedirectEntry {
  from: string;
  to: string;
  permanent: boolean;
  reason?: string;
}

export interface EngineAliasEntry {
  code: string;
  targetCode: string;
  from: string;
  to: string;
  canonical: string;
  index: boolean;
  publishAsPage: boolean;
  redirectStatus: number;
  title: string;
  description: string;
  bodyMarkdown: string;
}

export interface PageUrlRegistryEntry {
  page_type: string;
  path: string;
  content_file: string;
  current_robots: string;
  release_gate: string;
}

export interface CityLaunchPlanEntry {
  slug: string;
  page_no: string;
  launch_status: string;
  merge_into: string;
  approx_road_miles: string;
}

export interface CitySitemapCandidateEntry {
  url: string;
  status: string;
  index_eligible_after_gate: string;
  notes: string;
}

export interface InternalLinkRemapEntry {
  unbuilt_source_route: string;
  replacement_existing_destination: string;
  references_rewritten: number;
  editorial_note: string;
}

function fixText(value: string): string {
  return value.replace(/\u00e2\u20ac\u201d|\u00e2\u0080\u2014|â€”/g, "—");
}

export const SEO_REDIRECTS = rawRedirects as SeoRedirectEntry[];
export const ENGINE_ALIASES = (rawAliases as EngineAliasEntry[]).map((a) => ({
  ...a,
  title: fixText(a.title),
  description: fixText(a.description),
  bodyMarkdown: fixText(a.bodyMarkdown),
}));
export const PAGE_URL_REGISTRY = rawRegistry as PageUrlRegistryEntry[];
export const CITY_LAUNCH_PLAN = rawLaunchPlan as CityLaunchPlanEntry[];
export const CITY_SITEMAP_CANDIDATES =
  rawSitemapCandidates as CitySitemapCandidateEntry[];
export const INTERNAL_LINK_REMAP = rawLinkRemap as InternalLinkRemapEntry[];

export const REDIRECTED_PATHS = new Set(
  SEO_REDIRECTS.map((r) => (r.from === "/" ? "/" : r.from.replace(/\/+$/, "")))
);
