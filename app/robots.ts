import type { MetadataRoute } from "next";

const BASE = "https://humanis.id";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/syarat-ketentuan", "/kebijakan-privasi"],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
