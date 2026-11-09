import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITE.privacyUpdated}T00:00:00Z`);

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/oyun"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/galeri"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/gizlilik-politikasi"), lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
