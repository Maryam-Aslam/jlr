import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve("09-redirects-and-seo");
const outDir = path.resolve("src/data/seo");
fs.mkdirSync(outDir, { recursive: true });

function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((cell) => cell.trim() !== ""));
  if (nonEmpty.length === 0) return [];

  const headers = nonEmpty[0].map((h) => h.trim());
  return nonEmpty.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (cells[idx] ?? "").trim();
    });
    return obj;
  });
}

function cleanMojibake(str) {
  return str
    .replace(/\u00e2\u20ac\u201d|\u00e2\u0080\u2014|â€”/g, "—")
    .replace(/\u00c2\u00b7|Â·/g, "·");
}

const rawRedirects = JSON.parse(
  fs.readFileSync(path.join(srcDir, "redirects.json"), "utf8")
);

const aliasMd = cleanMojibake(
  fs.readFileSync(path.join(srcDir, "204dtf-alias.md"), "utf8")
);
const fmMatch = aliasMd.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
const frontmatter = {};
if (fmMatch) {
  for (const line of fmMatch[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx > -1) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^"|"$/g, "");
      frontmatter[key] = val;
    }
  }
}

const pageUrlRegistry = parseCsv(
  fs.readFileSync(path.join(srcDir, "ALL-PAGE-URL-REGISTRY.csv"), "utf8")
);
const cityLaunchPlan = parseCsv(
  fs.readFileSync(path.join(srcDir, "city-launch-plan.csv"), "utf8")
);
const citySitemapCandidates = parseCsv(
  fs.readFileSync(path.join(srcDir, "city-sitemap-candidates.csv"), "utf8")
);
const internalLinkRemap = parseCsv(
  fs.readFileSync(path.join(srcDir, "INTERNAL-LINK-REMAP.csv"), "utf8")
).map((item) => ({
  ...item,
  references_rewritten: Number(item.references_rewritten || 0),
}));

fs.writeFileSync(
  path.join(outDir, "redirects.json"),
  JSON.stringify(rawRedirects, null, 2) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(outDir, "aliases.json"),
  JSON.stringify(
    [
      {
        code: "204dtf",
        targetCode: "204dtd",
        from: "/engines/204dtf/",
        to: frontmatter.redirect_to || "/engines/204dtd/",
        canonical: frontmatter.canonical || "",
        index: frontmatter.index === "true",
        publishAsPage: frontmatter.publish_as_page === "true",
        redirectStatus: Number(frontmatter.redirect_status || 301),
        title: frontmatter.title || "",
        description: frontmatter.description || "",
        bodyMarkdown: fmMatch ? fmMatch[2].trim() : aliasMd.trim(),
      },
    ],
    null,
    2
  ) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(outDir, "page-url-registry.json"),
  JSON.stringify(pageUrlRegistry, null, 2) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(outDir, "city-launch-plan.json"),
  JSON.stringify(cityLaunchPlan, null, 2) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(outDir, "city-sitemap-candidates.json"),
  JSON.stringify(citySitemapCandidates, null, 2) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(outDir, "internal-link-remap.json"),
  JSON.stringify(internalLinkRemap, null, 2) + "\n",
  "utf8"
);

console.log(
  JSON.stringify(
    {
      redirectsCount: rawRedirects.length,
      pageUrlRegistryCount: pageUrlRegistry.length,
      cityLaunchPlanCount: cityLaunchPlan.length,
      citySitemapCandidatesCount: citySitemapCandidates.length,
      internalLinkRemapCount: internalLinkRemap.length,
    },
    null,
    2
  )
);
