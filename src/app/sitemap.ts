import { type MetadataRoute } from "next";
import { projects } from "~/data/projects";
import { site } from "~/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/work`, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
