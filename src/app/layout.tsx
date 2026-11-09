import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealProvider } from "@/components/reveal";
import { SITE, absoluteUrl } from "@/lib/site";

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.nameTr}: Zindan RPG’si`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.developer }],
  creator: SITE.developer,
  keywords: [
    "Mühürlü Krallık",
    "The Sealed Kingdom",
    "zindan RPG",
    "mobil oyun",
    "Android oyun",
    "izometrik aksiyon RPG",
    "low-poly",
    "kılıç ve kalkan",
  ],
  category: "games",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: `${SITE.name} | ${SITE.nameTr}`,
    description: SITE.tagline,
    images: [{ url: absoluteUrl(SITE.ogImage), width: 1200, height: 630, alt: SITE.ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.nameTr}`,
    description: SITE.tagline,
    images: [absoluteUrl(SITE.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE.language} className={`${cinzel.variable} ${inter.variable}`}>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript runs, so content stays visible otherwise. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="grain page-backdrop flex min-h-dvh flex-col">
        <a
          href="#icerik"
          className="sr-only z-[200] rounded-md bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          İçeriğe geç
        </a>
        <SiteHeader />
        <RevealProvider>
          <main id="icerik" className="flex-1">
            {children}
          </main>
        </RevealProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
