import { client } from "../sanity/lib/client";
import { sitemapPostsQuery, sitemapProjectsQuery } from "../sanity/lib/queries";

const BASE_URL = "https://www.zubayersamin.com";

// Revalidate sitemap every 60 seconds in production (matches page ISR)
export const revalidate = 60;

/**
 * Normalizes a Sanity slug or document ID into a safe single path segment.
 * Rejects empty values, drafts, whitespace, and path-breaking characters.
 */
function normalizeSegment(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (
    !trimmed ||
    trimmed === "undefined" ||
    trimmed === "null" ||
    trimmed.startsWith("drafts.") ||
    /[\s/?#\\]/.test(trimmed)
  ) {
    return null;
  }
  return encodeURIComponent(trimmed);
}

/**
 * Builds and validates a canonical production URL on BASE_URL.
 */
function buildCanonicalUrl(path) {
  try {
    const url = new URL(path, BASE_URL);
    if (url.origin !== BASE_URL) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Resolves the first valid Date from candidate Sanity timestamp/date strings.
 */
function resolveValidDate(...candidates) {
  for (const value of candidates) {
    if (!value) continue;
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date();
}

export default async function sitemap() {
  const entries = [];
  const seenUrls = new Set();

  const addEntry = (path, { lastModified, changeFrequency, priority }) => {
    const url = buildCanonicalUrl(path);
    if (!url || seenUrls.has(url)) return;
    seenUrls.add(url);
    entries.push({
      url,
      lastModified,
      changeFrequency,
      priority,
    });
  };

  // Static root route (Portfolio and Blog listings live as sections on /)
  addEntry("/", {
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0,
  });

  try {
    const [posts, projects] = await Promise.all([
      client.fetch(sitemapPostsQuery, {}, { next: { revalidate: 60 } }),
      client.fetch(sitemapProjectsQuery, {}, { next: { revalidate: 60 } }),
    ]);

    if (Array.isArray(posts)) {
      for (const post of posts) {
        const slug = normalizeSegment(post?.slug);
        if (!slug) continue;

        addEntry(`/blog/${slug}`, {
          lastModified: resolveValidDate(post._updatedAt, post.date),
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }

    if (Array.isArray(projects)) {
      for (const project of projects) {
        const hasSlug =
          typeof project?.slug === "string" && project.slug.trim() !== "";
        const segment = hasSlug
          ? normalizeSegment(project.slug)
          : normalizeSegment(project?._id);
        if (!segment) continue;

        addEntry(`/projects/${segment}`, {
          lastModified: resolveValidDate(project._updatedAt, project._createdAt),
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  } catch (err) {
    console.warn("Could not fetch Sanity entries for sitemap:", err);
  }

  return entries;
}
