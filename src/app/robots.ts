import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harsh-solanki.com";
  return {
    // Legacy case studies are not part of the featured set, so keep them out of search.
    rules: { userAgent: "*", allow: "/", disallow: ["/work/search", "/work/fis", "/work/nice-cxone"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
