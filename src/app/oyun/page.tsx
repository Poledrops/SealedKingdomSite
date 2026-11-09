import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Figure } from "@/components/figure";
import { SectionHeading } from "@/components/section-heading";
import { BOSSES, CONTROLS, FEATURES, PLATFORM_FACTS, REGIONS } from "@/data/game";
import { galleryItemOrThrow } from "@/data/gallery";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl, assetPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Oyun ve Özellikler",
  description:
    "Mühürlü Krallık’ın özellikleri: kılıç ve kalkan savaşı, düşman yapay zekâsı, dövmehane, yeniden üretilen zindanlar, hikâye, ses ve dokunmatik kontroller.",
  alternates: { canonical: absoluteUrl("/oyun") },
  openGraph: pageOpenGraph(
    "/oyun",
    `Oyun ve Özellikler | ${SITE.name}`,
    "Savaş, düşmanlar, dövmehane, dünya ve hikâye: Mühürlü Krallık’ın tüm ana sistemleri.",
  ),
};

export default function GamePage() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="container-x grid items-end gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-2 lg:pb-20">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
              Oyun
            </p>
            <h1 className="mt-5 font-display text-4xl leading-tight tracking-[0.03em] text-bone sm:text-6xl">
              Mühürlü Krallık’ın <span className="text-gold-gradient">dünyası</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Bir şövalye, krallığı mühürleyen kristalin parçalarını toplayarak mühürlü kapıları açar. Savaş, dövmehane
              ve keşif tek bir döngüde birleşir; yeniden üretilen zindanlar her oyunu farklı kılar.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/galeri" className="btn-primary inline-flex justify-center rounded-full px-7 py-3.5 text-sm font-semibold">
                Ekran görüntüleri
              </Link>
              <Link href="/gizlilik-politikasi" className="btn-ghost inline-flex justify-center rounded-full px-7 py-3.5 text-sm font-semibold">
                Gizlilik politikası
              </Link>
            </div>
          </div>
          <Figure
            item={galleryItemOrThrow("oda-genel")}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            imageClassName="aspect-[4/3] object-cover"
          />
        </div>
      </header>

      <section aria-labelledby="sistemler" className="section-space">
        <div className="container-x">
          <SectionHeading
            id="sistemler"
            eyebrow="Özellikler"
            title="Oyunun ana sistemleri"
            description="Aşağıdaki başlıklar, oyunun geliştirme sürecinde hazır olan ve oynanışı doğrudan etkileyen sistemleri özetler."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <article
                key={feature.title}
                data-delay={(index % 3) + 1}
                className="reveal card-frame rounded-3xl p-7 sm:p-8"
              >
                <h3 className="font-display text-2xl text-bone">{feature.title}</h3>
                <ul className="mt-5 space-y-3 text-mist">
                  {feature.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="kontroller" className="section-space pt-0">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              id="kontroller"
              eyebrow="Kontroller"
              title="Dokunmatik ve parmak dostu"
              description="Düğmeler, başparmağın doğal hareket alanına göre yerleştirildi. Kılıç en büyük düğmedir; kalkan ve atılma onun çevresindedir."
            />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {CONTROLS.map((control, index) => (
              <li key={control.title} className="reveal" data-delay={(index % 3) + 1}>
                <div className="card-frame h-full rounded-2xl p-6">
                  <span className="font-display text-sm tracking-[0.3em] text-gold/70">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-xl text-bone">{control.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{control.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="bolge-bosslar" className="section-space pt-0">
        <div className="container-x">
          <SectionHeading
            id="bolge-bosslar"
            eyebrow="Bölgeler"
            title="Beş bölge ve on boss"
            description="Her bölgede bir ara boss ve bölgenin sonunda bir bölge bossu bulunur. Toplam on boss, beş bölgeye dağılır."
          />
          <div className="mt-14 space-y-6">
            {REGIONS.map((region, index) => {
              const regionBosses = BOSSES.filter((boss) => boss.region === region.title);
              return (
                <article
                  key={region.numeral}
                  className="reveal card-frame grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.1fr_1.4fr] lg:gap-10"
                  data-delay={(index % 3) + 1}
                >
                  <div>
                    <p className="font-display text-sm tracking-[0.3em] text-gold/80">
                      BÖLGE {region.numeral} · SEVİYE {region.levels}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-bone">{region.title}</h3>
                    <p className="mt-2 text-mist">{region.subtitle}</p>
                    <p className="mt-5 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-mist">
                      Zorluk: {region.difficulty}
                    </p>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {regionBosses.map((boss) => (
                      <li
                        key={boss.name}
                        className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-3 pr-4"
                      >
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-night">
                          <Image
                            src={assetPath(boss.image)}
                            alt={`${boss.name}: ${boss.title}`}
                            fill
                            sizes="64px"
                            className="object-cover object-[50%_40%]"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs uppercase tracking-[0.16em] text-gold/80">{boss.role}</p>
                          <p className="mt-1 font-medium leading-snug text-bone">{boss.name}</p>
                          <p className="mt-0.5 text-xs leading-snug text-mist">{boss.title}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="dovmehane-detay" className="section-space pt-0">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <Figure
            item={galleryItemOrThrow("dovmehane-karsilastirma")}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="reveal"
            imageClassName="aspect-[16/10] object-cover"
          />
          <div>
            <SectionHeading
              id="dovmehane-detay"
              eyebrow="Dövmehane"
              title="Üret, yükselt, kuşan"
              description="Dövmehanede silahları ve zırhları özelliklerine göre karşılaştırır, malzemeni harcayarak yükseltirsin. Kuşandığın eşya şövalyenin üzerinde görünür."
            />
            <ul className="mt-8 space-y-3 text-mist">
              <li className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                6 malzeme toplanır ve dövmehanede kullanılır.
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                5 kademe: silah ve zırhlarda kademeli güç artışı.
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                Ekonomi, denge testleriyle ayarlanır.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="platform" className="section-space pt-0">
        <div className="container-x">
          <div className="reveal card-frame grid gap-10 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div>
              <h2 id="platform" className="font-display text-3xl tracking-[0.03em] text-bone sm:text-4xl">
                Platform ve gizlilik
              </h2>
              <p className="mt-5 leading-relaxed text-mist">
                Oyun, Android için geliştiriliyor. Oyunun ilerlemesi ve ayarları yalnızca sizin cihazınızda tutulur.
              </p>
              <Link
                href="/gizlilik-politikasi"
                className="btn-ghost mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold"
              >
                Gizlilik politikasını oku
              </Link>
            </div>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {PLATFORM_FACTS.map((fact) => (
                <div key={fact.label} className="bg-night/90 p-6">
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{fact.label}</dt>
                  <dd className="mt-3 leading-relaxed text-bone">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="oyun-son-cagri" className="section-space pt-0">
        <div className="container-x text-center">
          <h2 id="oyun-son-cagri" className="font-display text-3xl tracking-[0.03em] text-bone sm:text-4xl">
            Mühürler sizi bekliyor
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-mist">
            Ekran görüntülerini inceleyin ya da sorularınız için {SITE.email} adresine yazın.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/galeri" className="btn-primary inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
              Galeriyi aç
            </Link>
            <Link href="/" className="btn-ghost inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
              Ana sayfaya dön
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
