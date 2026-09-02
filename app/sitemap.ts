import type { MetadataRoute } from "next";
import { PANDUAN_FLAT } from "@/lib/panduan/nav";

const BASE = "https://humanis.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/fitur", priority: 0.9, changeFrequency: "monthly" },
    { path: "/harga", priority: 0.9, changeFrequency: "monthly" },
    { path: "/berlangganan", priority: 0.8, changeFrequency: "monthly" },
    { path: "/panduan", priority: 0.7, changeFrequency: "monthly" },
    ...PANDUAN_FLAT.map((item) => ({
      path: `/panduan/${item.slug}`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    })),
    { path: "/syarat-ketentuan", priority: 0.3, changeFrequency: "yearly" },
    { path: "/kebijakan-privasi", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
