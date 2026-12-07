import type { MetadataRoute } from "next";
import projects from "@/data/projects.json";

const baseUrl = "https://portfolio-mohamed-aiteur.vercel.app";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = projects.map(({ slug }) => ({
    url: `${baseUrl}/projets/${slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    ...projectPages,
  ];
}
