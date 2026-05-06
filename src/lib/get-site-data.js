import { unstable_cache } from "next/cache";
import { readFile } from "fs/promises";
import path from "path";

const CONTENT_FILE = path.join(process.cwd(), "src", "content", "site.json");

async function loadFromDisk() {
  try {
    const raw = await readFile(CONTENT_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (!parsed?.site || !Array.isArray(parsed.courses)) {
      throw new Error("site.json must include `site` and `courses` array");
    }
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    return {
      site: {
        ...parsed.site,
        canonicalUrl: envUrl || parsed.site.canonicalUrl,
      },
      courses: parsed.courses,
    };
  } catch (err) {
    console.error("[getSiteData] Failed to read", CONTENT_FILE, err);
    throw err;
  }
}

/**
 * Loads `src/content/site.json` on the server (cached, revalidates every 60s).
 * Edit the JSON and wait for cache expiry, or POST /api/revalidate with your secret.
 */
export const getSiteData = unstable_cache(
  async () => loadFromDisk(),
  ["institute-site-json-v1"],
  { revalidate: 60, tags: ["site-data"] }
);

export { CONTENT_FILE };
