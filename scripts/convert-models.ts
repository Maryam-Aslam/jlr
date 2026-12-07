
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const INPUT_DIR = path.join(process.cwd(), "content", "models");
const OUTPUT_DIR = path.join(
  process.cwd(),
  "src",
  "data",
  "models"
);

// Convert Markdown, including GitHub-style tables, into HTML.
const processor = remark()
  .use(remarkGfm)
  .use(remarkHtml);

async function convertModels() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await fs.readdir(INPUT_DIR))
    .filter((file) => file.endsWith(".md"))
    .sort();

  if (files.length === 0) {
    throw new Error(`No Markdown files found in ${INPUT_DIR}`);
  }

  let converted = 0;

  for (const file of files) {
    const inputPath = path.join(INPUT_DIR, file);

    const rawMarkdown = await fs.readFile(inputPath, "utf8");

    // Extract YAML frontmatter and Markdown content.
    const { data, content } = matter(rawMarkdown);

    // Remove developer-only HTML comments.
    const cleanMarkdown = content
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim();

    // Convert Markdown into HTML.
    const processed = await processor.process(cleanMarkdown);

    const slug = path.basename(file, ".md");

    const modelData = {
      slug,
      ...data,

      // Keep every model page out of search indexing.
      index: false,
      robots: {
        index: false,
        follow: true,
      },

      // Do not publish unverified content automatically.
      status: "draft",
      publishable: false,

      // Preserve both source Markdown and converted HTML.
      contentMarkdown: cleanMarkdown,
      contentHtml: String(processed),
    };

    const outputPath = path.join(OUTPUT_DIR, `${slug}.json`);

    await fs.writeFile(
      outputPath,
      JSON.stringify(modelData, null, 2),
      "utf8"
    );

    converted++;

    console.log(`Converted: ${file} -> ${slug}.json`);
  }

  console.log("");
  console.log(`Finished! ${converted} model files converted.`);
  console.log(`Output: ${OUTPUT_DIR}`);
}

convertModels().catch((error) => {
  console.error("Model conversion failed:", error);
  process.exitCode = 1;
});
