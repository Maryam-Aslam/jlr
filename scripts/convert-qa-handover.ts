import fs from "node:fs";
import path from "node:path";

const sourceDir = path.resolve("11-QA-and-handover");
const srcOutDir = path.resolve("src/data/qa-and-handover");
const rootOutDir = path.resolve("data/qa-and-handover");

fs.mkdirSync(srcOutDir, { recursive: true });
fs.mkdirSync(rootOutDir, { recursive: true });

function toKebabName(fileName: string): string {
  const base = fileName.replace(/\.[^.]+$/, "");
  return base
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

const files = fs.readdirSync(sourceDir, { withFileTypes: true }).filter((d) => d.isFile());
const manifest: Array<{
  sourceFile: string;
  jsonFile: string;
  extension: string;
  recordCount: number;
}> = [];

for (const file of files) {
  const ext = path.extname(file.name).toLowerCase();
  const fullPath = path.join(sourceDir, file.name);
  const raw = fs.readFileSync(fullPath, "utf8");
  const outName = `${toKebabName(file.name)}.json`;
  const outPath = path.join(srcOutDir, outName);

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
      fileName: file.name,
      extension: ext,
      lineCount: lines.length,
      content: raw,
      lines,
    };
    recordCount = lines.length;
  }

  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
  manifest.push({
    sourceFile: file.name,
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
  `export const QA_HANDOVER_MANIFEST = manifestData;`,
  ``,
];

manifest.forEach((item, idx) => {
  const varName = `QA_DOC_${idx + 1}`;
  const importName = `qaDoc${idx + 1}`;
  indexLines.push(`import ${importName} from "./${item.jsonFile}";`);
  indexLines.push(`export const ${varName} = ${importName};`);
});

fs.writeFileSync(path.join(srcOutDir, "index.ts"), indexLines.join("\n") + "\n", "utf8");

for (const entry of fs.readdirSync(srcOutDir)) {
  fs.copyFileSync(path.join(srcOutDir, entry), path.join(rootOutDir, entry));
}

console.log(`Converted ${manifest.length} files into src/data/qa-and-handover and data/qa-and-handover.`);