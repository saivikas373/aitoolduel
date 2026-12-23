import { MetadataRoute } from "next";
import { comparisons } from "@/lib/comparisons";
import { getVerifiedArticles } from "@/lib/news";

const baseUrl = "https://www.aitoolduel.com";

const staticPaths = [
  "",
  "/compare",
  "/tools",
  "/best-ai-tools",
  "/news",
  "/quiz",
  "/tools/ai-detector",
  "/tools/prompt-generator",
  "/about",
  "/contact",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((path) => ({ url: `${baseUrl}${path}` })),
    ...comparisons.map((c) => ({ url: `${baseUrl}${c.canonicalPath}` })),
    ...getVerifiedArticles().map((a) => ({ url: `${baseUrl}/news/${a.slug}`, lastModified: a.date })),
  ];
}
