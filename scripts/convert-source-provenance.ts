import fs from "node:fs";
import path from "node:path";

const sourceDir = path.resolve("12-source-provenance");
const srcOutDir = path.resolve("src/data/source-provenance");
const rootOutDir = path.resolve("data/source-provenance");

fs.mkdirSync(srcOutDir, { recursive: true });
fs.mkdirSync(rootOutDir, { recursive: true });

function walkFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function toSlugFromRel(relPath: string): string {
  const noExt = relPath.replace(/\.[^.]+$/, "");
  return noExt
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells;
}

function parseCsv(content: string): Record<string, string>[] {
  const lines = content
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .filter((l) => l.trim().length > 0);

  if (lines.length === 0) return [];
  const headers = parseCsvLine(lines[0]).map((h, idx) => h.trim() || `column_${idx + 1}`);

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = (values[idx] ?? "").trim();
    });
    return row;
  });
}

const allFiles = walkFiles(sourceDir);
const manifest: Array<{
  slug: string;
  sourceFile: string;
  jsonFile: string;
  extension: string;
  recordCount: number;
}> = [];

for (const fullPath of allFiles) {
  const relPath = path.relative(sourceDir, fullPath).replace(/\\/g, "/");
  const ext = path.extname(fullPath).toLowerCase();
  const slug = toSlugFromRel(relPath);
  const outName = `${slug}.json`;
  const outPath = path.join(srcOutDir, outName);
  const raw = fs.readFileSync(fullPath, "utf8");

  let payload: unknown;
  let recordCount = 1;

  if (ext === ".json") {
    payload = JSON.parse(raw);
    recordCount = Array.isArray(payload) ? payload.length : 1;
  } else if (ext === ".csv") {
    const rows = parseCsv(raw);
    payload = rows;
    recordCount = rows.length;
  } else {
    const lines = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    payload = {
      sourceFile: relPath,
      extension: ext,
      lineCount: lines.length,
      content: raw,
      lines,
    };
    recordCount = lines.length;
  }

  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
  manifest.push({
    slug,
    sourceFile: relPath,
    jsonFile: outName,
    extension: ext,
    recordCount,
  });
}

fs.writeFileSync(
  path.join(srcOutDir, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
  "utf8"
);

const indexLines: string[] = [
  `import manifestData from "./manifest.json";`,
  `export const SOURCE_PROVENANCE_MANIFEST = manifestData;`,
  ``,
];

manifest.forEach((item, idx) => {
  indexLines.push(`import provDoc${idx + 1} from "./${item.jsonFile}";`);
  indexLines.push(`export const PROV_DOC_${idx + 1} = provDoc${idx + 1};`);
});

fs.writeFileSync(path.join(srcOutDir, "index.ts"), indexLines.join("\n") + "\n", "utf8");

for (const entry of fs.readdirSync(srcOutDir)) {
  fs.copyFileSync(path.join(srcOutDir, entry), path.join(rootOutDir, entry));
}

console.log(`Converted ${manifest.length} files into src/data/source-provenance and data/source-provenance.`);