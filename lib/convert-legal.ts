import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const LEGAL_BASE_DIR = path.join(process.cwd(), "07-legal-policies");
const LEGAL_JSON_LD_DIR = path.join(LEGAL_BASE_DIR, "json-ld");
const OUTPUT_DIR = path.join(process.cwd(), "src", "data", "legal");

const processor = remark().use(remarkGfm).use(remarkHtml);

async function findOptionalJsonLd(slug: string): Promise<unknown> {
  const filePath = path.join(LEGAL_JSON_LD_DIR, `${slug}.json`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function convertLegal() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await fs.readdir(LEGAL_BASE_DIR))
    .filter((file) => file.endsWith(".md"))
    .sort();

  if (files.length === 0) {
    throw new Error(`No Markdown files found in ${LEGAL_BASE_DIR}`);
  }

  let converted = 0;

  for (const file of files) {
    const inputPath = path.join(LEGAL_BASE_DIR, file);
    const rawMarkdown = await fs.readFile(inputPath, "utf8");
    const { data, content } = matter(rawMarkdown);

    const slug = path.basename(file, ".md").toLowerCase();
    if (!/^[a-z0-9-]+$/.test(slug)) {
      console.warn(`Skipped invalid legal slug: ${file}`);
      continue;
    }

    const cleanMarkdown = content.replace(/<!--[\s\S]*?-->/g, "").trim();
    const processed = await processor.process(cleanMarkdown);
    const jsonLd = await findOptionalJsonLd(slug);

    const legalData = {
      slug,
      ...data,
      contentMarkdown: cleanMarkdown,
      contentHtml: String(processed),
      jsonLd,
    };

    const outputPath = path.join(OUTPUT_DIR, `${slug}.json`);
    await fs.writeFile(outputPath, JSON.stringify(legalData, null, 2), "utf8");
    converted++;
    console.log(`Converted: ${file} -> ${slug}.json`);
  }

  console.log(`\nFinished! ${converted} legal files converted to ${OUTPUT_DIR}`);
}

convertLegal().catch((error) => {
  console.error("Legal conversion failed:", error);
  process.exitCode = 1;
});
