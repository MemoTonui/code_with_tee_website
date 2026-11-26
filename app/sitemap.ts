import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/app/lib/site";

// Add new pages here as you create them.
const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/coding-classes-for-kids-nairobi", priority: 0.9, changeFrequency: "monthly" },
  { path: "/bootcamps", priority: 0.9, changeFrequency: "weekly" },
  { path: "/for-schools", priority: 0.9, changeFrequency: "monthly" },
  // Uncomment each one once the page exists, so Google never hits a 404:
  // { path: "/robotics-classes-nairobi", priority: 0.9, changeFrequency: "monthly" },
  // { path: "/app-inventor-course", priority: 0.8, changeFrequency: "monthly" },
  // { path: "/school-partnerships", priority: 0.8, changeFrequency: "monthly" },
  // { path: "/holiday-coding-bootcamp", priority: 0.8, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}
