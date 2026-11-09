import Image from "next/image";
import Link from "next/link";
import { formatDateTr } from "@/lib/format";
import { SITE, assetPath } from "@/lib/site";

const LINKS = [
  { href: "/oyun", label: "Oyun ve özellikler" },
  { href: "/galeri", label: "Ekran görüntüleri" },
  { href: "/gizlilik-politikasi", label: "Gizlilik politikası" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-night/60">
      <div className="hairline absolute inset-x-0 -top-px" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Image
            src={assetPath("/logo.png")}
            alt=""
            width={128}
            height={128}
            sizes="56px"
            className="h-14 w-14"
          />
          <p className="mt-5 font-display text-xl tracking-[0.18em] text-gold-gradient">{SITE.name.toUpperCase()}</p>
          <p className="mt-2 font-display text-sm tracking-[0.2em] text-mist">{SITE.nameTr}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{SITE.tagline}</p>
        </div>

        <nav aria-label="Alt bağlantılar">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bone/70">Sayfalar</p>
          <ul className="mt-4 space-y-3 text-sm">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-mist transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bone/70">İletişim</p>
          <ul className="mt-4 space-y-3 text-sm text-mist">
            <li>
              Geliştirici: <span className="text-bone">{SITE.developer}</span>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-gold">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-mist/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 {SITE.developer}. Tüm hakları saklıdır.</p>
          <p>Gizlilik politikası son güncelleme: {formatDateTr(SITE.privacyUpdated)}</p>
        </div>
      </div>
    </footer>
  );
}
