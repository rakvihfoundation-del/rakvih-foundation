import type { MetadataRoute } from "next";
import { foundationPosts } from "./foundation/blog/posts";

const BASE_URL = "https://www.rakvihfoundation.org.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const foundationRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/foundation", changeFrequency: "weekly", priority: 1.0 },
    { path: "/foundation/causes", changeFrequency: "weekly", priority: 0.9 },
    { path: "/foundation/donate", changeFrequency: "weekly", priority: 0.9 },
    { path: "/foundation/genraldonate", changeFrequency: "weekly", priority: 0.85 },
    { path: "/foundation/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/foundation/csr", changeFrequency: "monthly", priority: 0.8 },
    { path: "/foundation/volunteer", changeFrequency: "monthly", priority: 0.8 },
    { path: "/foundation/gallery", changeFrequency: "weekly", priority: 0.7 },
    { path: "/foundation/blog", changeFrequency: "weekly", priority: 0.7 },
    { path: "/foundation/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/foundation/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/foundation/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const blogArticleRoutes = foundationPosts.map((post) => ({
    url: `${BASE_URL}/foundation/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    ...foundationRoutes.map((route) => ({
      url: `${BASE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...blogArticleRoutes,
  ];
}
