import type { MetadataRoute } from "next";
import { profile } from "@/lib/profile";
import { flagshipProjects } from "@/lib/projects";

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: profile.url,
    lastModified: "2026-12-18",
    changeFrequency: "monthly",
    priority: 1,
  }, ...flagshipProjects.map((project) => ({
    url: `${profile.url}/work/${project.slug}`,
    lastModified: "2026-10-27",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))];
}
