import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/lib/site";


type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Full Open Graph block for a page. Next.js replaces (not merges) `openGraph` per page,
 * so every page must repeat the image and site fields from the layout.
 */
export function pageOpenGraph(
  path: string,
  title: string,
  description: string,
  locale: string = SITE.locale,
): OpenGraph {
  return {
    type: "website",
    url: absoluteUrl(path),
    siteName: SITE.name,
    locale,
    title,
    description,
    images: [{ url: absoluteUrl(SITE.ogImage), width: 1200, height: 630, alt: SITE.ogImageAlt }],
  };
}
