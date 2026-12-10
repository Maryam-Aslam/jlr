import fs from "node:fs";
import path from "node:path";

/** @type {import('next').NextConfig} */
const redirectsPath = path.resolve("src/data/seo/redirects.json");
const rawRedirects = fs.existsSync(redirectsPath)
  ? JSON.parse(fs.readFileSync(redirectsPath, "utf8"))
  : [];

const nextConfig = {
  outputFileTracingRoot: path.resolve(),
  async redirects() {
    if (!Array.isArray(rawRedirects)) return [];
    return rawRedirects
      .filter((r) => r && r.from && r.to)
      .map((r) => {
        const source =
          r.from === "/" ? "/" : String(r.from).replace(/\/+$/, "");
        const destination =
          r.to === "/" ? "/" : String(r.to).replace(/\/+$/, "");
        return {
          source,
          destination,
          permanent: r.permanent !== false,
        };
      });
  },
};

export default nextConfig;