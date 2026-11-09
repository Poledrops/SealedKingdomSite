import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center">
      <div className="container-x text-center">
        <p className="font-display text-sm tracking-[0.4em] text-gold">HATA 404</p>
        <h1 className="mt-5 font-display text-4xl tracking-[0.03em] text-bone sm:text-6xl">
          Bu yol mühürlü
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-mist">
          Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir. Ana sayfaya dönüp kaldığınız yerden devam edebilirsiniz.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
            Ana sayfaya dön
          </Link>
          <Link href="/galeri" className="btn-ghost inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
            Galeriye git
          </Link>
        </div>
      </div>
    </section>
  );
}
