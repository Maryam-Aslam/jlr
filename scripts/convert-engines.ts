
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const ENGINE_MARKDOWN_DIR = path.join(
  process.cwd(),
  "content",
  "engines",
  "markdown"
);

const ENGINE_JSON_LD_DIR = path.join(
  process.cwd(),
  "content",
  "engines",
  "json-ld"
);

const OUTPUT_DIR = path.join(
  process.cwd(),
  "src",
  "data",
  "engines"
);

const processor = remark()
  .use(remarkGfm)
  .use(remarkHtml);

async function findJsonLdFile(
  slug: string,
  frontmatter: Record<string, unknown>
): Promise<string | null> {
  const referencedFile = frontmatter.json_ld_file;

  const candidates = [
    typeof referencedFile === "string"
      ? path.basename(referencedFile)
      : null,
    `${slug}.json`,
  ].filter((file): file is string => Boolean(file));

  for (const filename of [...new Set(candidates)]) {
    const filePath = path.join(ENGINE_JSON_LD_DIR, filename);

    try {
      await fs.access(filePath);
      return filePath;
    } catch {
      // Try the next candidate.
    }
  }

  return null;
}

async function convertEngines() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await fs.readdir(ENGINE_MARKDOWN_DIR))
    .filter((file) => file.endsWith(".md"))
    .sort();

  if (files.length === 0) {
    throw new Error(
      `No Markdown files found in ${ENGINE_MARKDOWN_DIR}`
    );
  }

  let converted = 0;

  for (const file of files) {
    const inputPath = path.join(ENGINE_MARKDOWN_DIR, file);

    const rawMarkdown = await fs.readFile(inputPath, "utf8");

    const { data, content } = matter(rawMarkdown);

    const slug = path.basename(file, ".md").toLowerCase();

    if (!/^[a-z0-9-]+$/.test(slug)) {
      console.warn(`Skipped invalid engine slug: ${file}`);
      continue;
    }

    // Remove developer-only comments.
    const cleanMarkdown = content
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim();

    // Convert Markdown to HTML.
    const processed = await processor.process(cleanMarkdown);

    // Find the corresponding JSON-LD source.
    const jsonLdPath = await findJsonLdFile(slug, data);

    let jsonLd: unknown = null;
    let jsonLdFile: string | null = null;

    if (jsonLdPath) {
      const jsonLdContent = await fs.readFile(
        jsonLdPath,
        "utf8"
      );

      jsonLd = JSON.parse(jsonLdContent);
      jsonLdFile = path.basename(jsonLdPath);
    } else {
      console.warn(`JSON-LD not found for: ${slug}`);
    }

    const engineData = {
      slug,
      ...data,

      // Preserve the existing publishing safeguards.
      index: false,
      robots: {
        index: false,
        follow: true,
      },

      status: "draft",
      publishable: false,

      contentMarkdown: cleanMarkdown,
      contentHtml: String(processed),

      jsonLd,
      jsonLdFile,
    };

    const outputPath = path.join(
      OUTPUT_DIR,
      `${slug}.json`
    );

    await fs.writeFile(
      outputPath,
      JSON.stringify(engineData, null, 2),
      "utf8"
    );

    converted++;

    console.log(
      `Converted: ${file} -> ${slug}.json`
    );
  }

  console.log("");
  console.log(`Finished! ${converted} engine files converted.`);
  console.log(`Output: ${OUTPUT_DIR}`);
}

convertEngines().catch((error) => {
  console.error("Engine conversion failed:", error);
  process.exitCode = 1;
});
