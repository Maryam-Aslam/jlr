import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const VARIANT_BASE_DIR = path.join(process.cwd(), "content", "04-variant-pages");
const VARIANT_MARKDOWN_DIR = path.join(VARIANT_BASE_DIR, "markdown");
const VARIANT_JSON_DIR = path.join(VARIANT_BASE_DIR, "nextjs-data");
const OUTPUT_DIR = path.join(process.cwd(), "src", "data", "variants");

const processor = remark().use(remarkGfm).use(remarkHtml);

async function findOptionalJson(slug: string): Promise<unknown> {
  const candidates = [
    path.join(VARIANT_JSON_DIR, `${slug}.json`),
    path.join(VARIANT_JSON_DIR, "json-ld", `${slug}.json`),
  ];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      return JSON.parse(raw);
    } catch {
      // Optional file not present at this path
    }
  }
  return null;
}

async function convertVariants() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await fs.readdir(VARIANT_MARKDOWN_DIR))
    .filter((file) => file.endsWith(".md"))
    .sort();

  if (files.length === 0) {
    throw new Error(`No Markdown files found in ${VARIANT_MARKDOWN_DIR}`);
  }

  let converted = 0;

  for (const file of files) {
    const inputPath = path.join(VARIANT_MARKDOWN_DIR, file);
    const rawMarkdown = await fs.readFile(inputPath, "utf8");
    const { data, content } = matter(rawMarkdown);

    const slug = path.basename(file, ".md").toLowerCase();
    if (!/^[a-z0-9-]+$/.test(slug)) {
      console.warn(`Skipped invalid variant slug: ${file}`);
      continue;
    }

    const cleanMarkdown = content.replace(/<!--[\s\S]*?-->/g, "").trim();
    const processed = await processor.process(cleanMarkdown);
    const extraJson = await findOptionalJson(slug);

    const variantData = {
      slug,
      ...data,
      contentMarkdown: cleanMarkdown,
      contentHtml: String(processed),
      extraJson,
    };

    const outputPath = path.join(OUTPUT_DIR, `${slug}.json`);
    await fs.writeFile(outputPath, JSON.stringify(variantData, null, 2), "utf8");
    converted++;
    console.log(`Converted: ${file} -> ${slug}.json`);
  }

  console.log(`\nFinished! ${converted} variant files converted to ${OUTPUT_DIR}`);
}

convertVariants().catch((error) => {
  console.error("Variant conversion failed:", error);
  process.exitCode = 1;
});