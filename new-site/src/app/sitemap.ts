import type { MetadataRoute } from "next"
import { procedures } from "@/data/procedures"
import { site } from "@/data/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/procedures", priority: 0.9 },
    { path: "/technology", priority: 0.7 },
    { path: "/our-office", priority: 0.7 },
    { path: "/our-location", priority: 0.8 },
  ]

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...procedures.map((procedure) => ({
      url: `${site.url}/procedures/${procedure.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
