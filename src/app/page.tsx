import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Figure } from "@/components/figure";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { BOSSES, PILLARS, REGIONS, STATS } from "@/data/game";
import { HOME_SHOWCASE, galleryItemOrThrow } from "@/data/gallery";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl, assetPath } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.nameTr}: Hikâye Odaklı Zindan RPG’si` },
  description:
    "Mühürlü Krallık: low-poly, izometrik ve dokunmatik kontrollü zindan RPG’si. Kılıç ve kalkan ritminde savaş, yeniden üretilen zindanlar, dövmehane ve 5 bölge, 10 boss.",
  alternates: { canonical: absoluteUrl("/") },
  openGraph: pageOpenGraph("/", `${SITE.name} | ${SITE.nameTr}`, SITE.tagline),
};

const videoGameJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: SITE.name,
  alternateName: SITE.nameTr,
  description: SITE.description,
  url: absoluteUrl("/"),
  image: absoluteUrl(SITE.ogImage),
  genre: ["Action RPG", "Dungeon crawler", "Hack and slash"],
  gamePlatform: ["Android"],
  operatingSystem: "Android 10 ve üzeri",
  applicationCategory: "Game",
  inLanguage: SITE.language,
  author: { "@type": "Person", name: SITE.developer },
  publisher: { "@type": "Person", name: SITE.developer },
  playMode: "SinglePlayer",
  isAccessibleForFree: true,
};

const STORY_IDS = ["prolog", "cizgi-roman-1", "cizgi-roman-3", "cizgi-roman-4"];
const FORGE_IDS = ["ekipman-silahlar", "ekipman-kalkanlar", "ekipman-zirhlar"];

const galleryItem = galleryItemOrThrow;

export default function HomePage() {
  return (
    <>
      <JsonLd data={videoGameJsonLd} />

      <Hero />

      <section aria-label="Oyun rakamları" className="relative z-10 -mt-10 sm:-mt-14">
        <div className="container-x">
          <dl className="reveal glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-night/70 px-6 py-7 text-center sm:py-9">
                <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-mist">{stat.label}</dt>
                <dd className="mt-2 font-display text-4xl font-semibold text-gold-gradient sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="pillars" className="section-space">
        <div className="container-x">
          <SectionHeading
            id="pillars"
            eyebrow="Oyunun kalbi"
            title="Üç temel direk"
            description="Mühürlü Krallık savaşı, keşfi ve ilerlemeyi birbirine bağlayan küçük ama yoğun bir döngüye dayanır."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <article
                key={pillar.title}
                data-delay={index + 1}
                className="reveal card-frame group relative overflow-hidden rounded-3xl p-7 transition-colors duration-500 hover:border-gold/40 sm:p-8"
              >
                <span className="font-display text-sm tracking-[0.3em] text-gold/70">0{index + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-bone">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{pillar.text}</p>
                <span
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/5 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="oynanis" className="section-space pt-0">
        <div className="container-x">
          <SectionHeading
            id="oynanis"
            eyebrow="Oynanış"
            title="Kılıcın ve kalkanın ritmi"
            description="Her düşmanın saldırısı bir uyarıyla başlar. Doğru zamanda blok yap, kombo zincirini kur ya da kaçarak öfkeyi atlat."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-5">
            <Figure
              item={HOME_SHOWCASE.main}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="reveal lg:col-span-3"
              imageClassName="aspect-[16/10] object-cover"
            />
            <div className="grid gap-5 lg:col-span-2">
              {HOME_SHOWCASE.secondary.map((item, index) => (
                <Figure
                  key={item.id}
                  item={item}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="reveal flex-1"
                  imageClassName="aspect-[16/10] object-cover"
                  delay={index === 0 ? 1 : 2}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hikaye" className="section-space pt-0">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="hikaye"
              eyebrow="Hikâye"
              title="Mühürler çözülüyor, karanlık uyanıyor"
              description="Bir şövalye, krallığı mühürleyen kristalin parçalarını toplayarak mühürlü kapıları açar. Zindanlar her seferinde yeniden üretilir; savaş, dövmehane ve keşif bu yolculuğun parçalarıdır."
            />
            <ul className="reveal mt-10 space-y-4 text-mist">
              <li className="flex gap-4">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                Çizgi roman girişi, diyaloglar ve yazıtlarla anlatılan bir hikâye.
              </li>
              <li className="flex gap-4">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                Kader sabit: seçimler yolculuğu değiştirir, ama sonu değiştirmez.
              </li>
            </ul>
            <Link href="/oyun" className="btn-ghost reveal mt-10 inline-flex rounded-full px-6 py-3 text-sm font-semibold">
              Tüm özellikler
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {STORY_IDS.map((id, index) => (
              <Figure
                key={id}
                item={galleryItem(id)}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className={index === 0 ? "reveal col-span-2" : "reveal"}
                imageClassName="aspect-video object-cover"
                delay={index === 0 ? undefined : (index as 1 | 2 | 3)}
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dovmehane" className="section-space pt-0">
        <div className="container-x">
          <SectionHeading
            id="dovmehane"
            eyebrow="Dövmehane"
            title="Malzemeni topla, kendi kılıcını dök"
            description="6 malzeme, 5 kademeli silah ve zırh. Dövmehanede üretir, yükseltir ve kuşanırsın; kuşanılan silah ve kalkan şövalyenin ellerinde görünür."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            <Figure
              item={galleryItem("dovmehane")}
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="reveal lg:col-span-2"
              imageClassName="aspect-[16/10] object-cover"
            />
            <div className="grid gap-5">
              {FORGE_IDS.map((id, index) => (
                <Figure
                  key={id}
                  item={galleryItem(id)}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="reveal flex-1"
                  imageClassName="aspect-[16/9] object-cover"
                  delay={index === 0 ? undefined : (index as 1 | 2 | 3)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="bosslar" className="section-space pt-0">
        <div className="container-x">
          <SectionHeading
            id="bosslar"
            eyebrow="Düşmanlar ve bosslar"
            title="Her bölgenin bir sahibi var"
            description="Her bölgenin sonunda bir ara boss ve bir bölge bossu bekler. Her boss, kendi modeli ve animasyon seti ile tasarlanmıştır."
          />
          <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-5">
            {BOSSES.map((boss, index) => (
              <li key={boss.name} className="reveal" data-delay={(index % 3) + 1}>
                <article className="card-frame group flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative aspect-[4/5] overflow-hidden bg-night">
                    <Image
                      src={assetPath(boss.image)}
                      alt={`${boss.name}: ${boss.title}`}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover object-[50%_40%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-gold/30 bg-ink/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                      {boss.role}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-display text-base leading-snug text-bone sm:text-lg">{boss.name}</h3>
                    <p className="mt-1 text-sm leading-snug text-mist">{boss.title}</p>
                    <p className="mt-auto pt-4 text-xs uppercase tracking-[0.18em] text-gold/70">{boss.region}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="bolgeler" className="section-space pt-0">
        <div className="container-x">
          <SectionHeading
            id="bolgeler"
            eyebrow="İlerleme"
            title="Beş bölge, elli seviye"
            description="Her bölge kendi temasına, düşman havuzuna ve bossuna sahiptir. Zorluk, mühürlü kapıdan kapıya yükselir."
          />
          <ol className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {REGIONS.map((region, index) => (
              <li key={region.numeral} className="reveal" data-delay={(index % 3) + 1}>
                <div className="card-frame h-full rounded-2xl p-6">
                  <p className="font-display text-4xl text-gold/80">{region.numeral}</p>
                  <h3 className="mt-4 font-display text-xl text-bone">{region.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{region.subtitle}</p>
                  <dl className="mt-6 space-y-3 border-t border-white/5 pt-5 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-mist/80">Seviyeler</dt>
                      <dd className="text-bone">{region.levels}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-mist/80">Zorluk</dt>
                      <dd className="text-right text-bone">{region.difficulty}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="cagri" className="section-space pt-0">
        <div className="container-x">
          <div className="reveal relative isolate overflow-hidden rounded-[2rem] border border-gold/20 px-6 py-14 text-center sm:px-12 sm:py-20">
            <Image
              src={assetPath("/media/hero-ana-menu.webp")}
              alt=""
              fill
              sizes="100vw"
              className="-z-10 object-cover object-[center_25%] opacity-35"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/60 via-ink/85 to-ink" aria-hidden="true" />
            <h2 id="cagri" className="font-display text-3xl tracking-[0.04em] text-bone sm:text-5xl">
              Mühürlü kapılar sizi bekliyor
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-mist sm:text-lg">
              Galeriden ekran görüntülerine göz atın, oyunun ayrıntılarını keşfedin. Android sürümü yakında.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/galeri" className="btn-primary inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
                Galeriyi aç
              </Link>
              <Link href="/oyun" className="btn-ghost inline-flex w-full justify-center rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto">
                Oyunu incele
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="hero-baslik"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden sm:items-center"
    >
      <div className="absolute inset-0 -z-20 md:left-auto md:w-[64%]">
        <Image
          src={assetPath("/media/hero-ana-menu.webp")}
          alt={SITE.ogImageAlt}
          fill
          priority
          sizes="(min-width: 768px) 64vw, 100vw"
          className="object-cover object-[center_25%]"
        />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/10 md:bg-linear-to-r md:from-ink md:via-ink/75 md:to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="container-x w-full pb-20 pt-28 sm:pb-28 sm:pt-32">
        <div className="max-w-2xl">
          <p className="reveal mb-6 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-ink/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Hikâye odaklı zindan RPG’si
          </p>

          <h1 id="hero-baslik" className="reveal font-display leading-[0.95]">
            <span className="block text-base font-medium tracking-[0.35em] text-mist sm:text-lg">
              {SITE.name.toUpperCase()}
            </span>
            <span className="mt-3 block text-[clamp(3.2rem,9vw,7.5rem)] font-bold tracking-[0.02em] text-gold-gradient">
              {SITE.nameTr.toUpperCase()}
            </span>
          </h1>

          <p className="reveal mt-7 max-w-xl text-lg font-medium leading-relaxed text-bone/90 sm:text-xl" data-delay="1">
            {SITE.tagline}
          </p>
          <p className="reveal mt-4 max-w-xl text-base leading-relaxed text-mist sm:text-lg" data-delay="2">
            Low-poly, izometrik ve dokunmatik kontrollü bir dünya. Kristal parçalarını topla, kılıç ve kalkan ritminde
            savaş, her seferinde yeniden üretilen zindanları keşfet.
          </p>

          <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" data-delay="3">
            <Link href="/oyun" className="btn-primary inline-flex justify-center rounded-full px-8 py-4 text-sm font-semibold">
              Oyunu keşfet
            </Link>
            <Link href="/galeri" className="btn-ghost inline-flex justify-center rounded-full px-8 py-4 text-sm font-semibold">
              Ekran görüntüleri
            </Link>
          </div>

          <ul className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist" data-delay="3">
            <li>Android · çevrimdışı oynanış</li>
            <li>Dokunmatik kontrol</li>
            <li>5 bölge · 10 boss</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
