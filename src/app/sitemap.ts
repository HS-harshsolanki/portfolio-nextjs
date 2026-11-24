import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harsh-solanki.com";
  return [
    { url: `${base}/`,                 lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/work/onefleet`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/nice-cxone`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/fis`,         lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/bpcore`,      lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/search`,               lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/work/restriction-profiles`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/work/fleet-manager`,        lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
