import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_CITIES_DIR = path.join(ROOT, "08-shared-nextjs", "city", "src", "data", "cities");
const SRC_TYPES_FILE = path.join(ROOT, "08-shared-nextjs", "city", "src", "types", "city-page.ts");
const SRC_COMPONENT_FILE = path.join(ROOT, "08-shared-nextjs", "city", "src", "components", "cities", "CityPage.tsx");

const OUT_DATA_DIR = path.join(ROOT, "src", "data", "locations");
const OUT_NAV_FILE = path.join(ROOT, "lib", "locations-nav.ts");
const OUT_META_FILE = path.join(ROOT, "src", "data", "locations-shared.json");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function toTitleFromSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function readJsonSafely(filePath) {
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw);
}

function convertCities() {
  if (!fs.existsSync(SRC_CITIES_DIR)) {
    throw new Error(`Source directory not found: ${SRC_CITIES_DIR}`);
  }

  ensureDir(OUT_DATA_DIR);
  ensureDir(path.dirname(OUT_NAV_FILE));

  const entries = fs
    .readdirSync(SRC_CITIES_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(".json") && d.name !== "index.json")
    .sort((a, b) => a.name.localeCompare(b.name));

  const navItems = [];

  for (const entry of entries) {
    const slug = entry.name.replace(/\.json$/i, "");
    const srcPath = path.join(SRC_CITIES_DIR, entry.name);
    const data = readJsonSafely(srcPath);

    const cityName =
      typeof data.city === "string" && data.city.trim()
        ? data.city.trim()
        : typeof data.name === "string" && data.name.trim()
          ? data.name.trim()
          : toTitleFromSlug(slug);

    const normalized = {
      slug,
      city: cityName,
      ...data,
    };

    const outPath = path.join(OUT_DATA_DIR, `${slug}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");

    navItems.push({
      slug,
      name: cityName,
    });
  }

  const navContent = `export interface LocationNavItem {
  slug: string;
  name: string;
}

export const LOCATIONS_NAV: LocationNavItem[] = ${JSON.stringify(navItems, null, 2)};
`;
  fs.writeFileSync(OUT_NAV_FILE, navContent, "utf8");

  const sharedMeta = {
    sourceFolder: "08-shared-nextjs",
    totalLocationsConverted: navItems.length,
    hasTypesSource: fs.existsSync(SRC_TYPES_FILE),
    hasComponentSource: fs.existsSync(SRC_COMPONENT_FILE),
  };
  fs.writeFileSync(OUT_META_FILE, `${JSON.stringify(sharedMeta, null, 2)}\n`, "utf8");

  console.log(`Converted ${navItems.length} location JSON files into ${OUT_DATA_DIR}`);
  console.log(`Generated navigation index at ${OUT_NAV_FILE}`);
}

convertCities();
