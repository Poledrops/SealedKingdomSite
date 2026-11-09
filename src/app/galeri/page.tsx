import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery-grid";
import { GALLERY } from "@/data/gallery";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Galeri",
  description: `${SITE.name} ekran görüntüleri: savaş, düşmanlar ve bosslar, hikâye, dövmehane ve arayüz. Oyunun atmosferini ve grafiklerini keşfedin.`,
  alternates: { canonical: absoluteUrl("/galeri") },
  openGraph: pageOpenGraph(
    "/galeri",
    `Galeri | ${SITE.name}`,
    `${GALLERY.length} ekran görüntüsü: oynanış, bosslar, hikâye ve dövmehane.`,
  ),
};

export default function GalleryPage() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="container-x pb-14 pt-16 sm:pb-16 sm:pt-24">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
            Galeri
          </p>
          <h1 className="mt-5 font-display text-4xl leading-tight tracking-[0.03em] text-bone sm:text-6xl">
            Karanlığın <span className="text-gold-gradient">yüzleri</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Oyun içinden alınmış {GALLERY.length} ekran görüntüsü: zindan odaları, kılıç ve kalkan savaşı, bosslar,
            çizgi roman girişi, dövmehane ve arayüz ekranları. Bir görsele tıklayarak büyütebilirsiniz.
          </p>
          <p className="mt-6 text-sm text-mist">
            Oyun hakkında daha fazlası için{" "}
            <Link href="/oyun" className="text-gold underline underline-offset-4 hover:text-gold-deep">
              oyun sayfasına
            </Link>{" "}
            göz atın.
          </p>
        </div>
      </header>

      <section aria-label="Ekran görüntüleri" className="container-x py-12 sm:py-16">
        <GalleryGrid />
      </section>
    </>
  );
}
