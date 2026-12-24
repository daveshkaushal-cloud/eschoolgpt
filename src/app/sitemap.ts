import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { courses } from "@/data/courses";
import { aiCourses } from "@/data/ai-courses";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0 },
    { path: "/about", priority: 0.8 },
    { path: "/academics", priority: 0.9 },
    { path: "/ai-academy", priority: 0.9 },
    { path: "/software-development", priority: 0.8 },
    { path: "/summer-training", priority: 0.7 },
    { path: "/internship", priority: 0.7 },
    { path: "/placement-assistance", priority: 0.7 },
    { path: "/alumni", priority: 0.6 },
    { path: "/projects", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
  ].map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: entry.priority,
  }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${SITE_URL}/academics/${course.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const aiRoutes: MetadataRoute.Sitemap = aiCourses.map((course) => ({
    url: `${SITE_URL}/ai-academy/${course.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...courseRoutes, ...aiRoutes, ...projectRoutes];
}
