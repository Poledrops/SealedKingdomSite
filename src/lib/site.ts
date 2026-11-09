const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE = {
  name: "The Sealed Kingdom",
  nameTr: "Mühürlü Krallık",
  tagline: "Mühürlü kapıların ardındaki krallığın sırrına iniş.",
  description:
    "The Sealed Kingdom (Mühürlü Krallık): low-poly, izometrik, hikâye odaklı ve dokunmatik kontrollü bir zindan RPG’si. Kılıç ve kalkan ritminde savaş, her seferinde yeniden üretilen zindanlar, dövmehane ve 50 seviyelik ilerleme.",
  url: rawUrl.replace(/\/$/, ""),
  locale: "tr_TR",
  language: "tr",
  developer: "Murat Akpınar",
  email: "makpinar857@gmail.com",
  ogImage: "/media/og-image.jpg",
  ogImageAlt: "Mühürlü Krallık ana menüsü: karanlık zindan koridorunda duran şövalye",
  privacyUpdated: "2026-11-09",
  nav: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/oyun", label: "Oyun" },
    { href: "/galeri", label: "Galeri" },
    { href: "/gizlilik-politikasi", label: "Gizlilik" },
  ],
} as const;

export type NavItem = (typeof SITE.nav)[number];

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path}`;
}

/**
 * Prefixes a /public path with the base path (e.g. /SealedKingdomSite on GitHub Pages).
 * Needed for next/image in static export, where Next does not add the base path itself.
 */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
