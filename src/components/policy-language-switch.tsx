import Link from "next/link";
import type { PolicyLocale } from "@/lib/privacy";

const OPTIONS: { locale: PolicyLocale; href: string; label: string }[] = [
  { locale: "tr", href: "/gizlilik-politikasi", label: "Türkçe" },
  { locale: "en", href: "/privacy-policy", label: "English" },
];

/** Switches the privacy policy between its Turkish and English routes. */
export function PolicyLanguageSwitch({ current }: { current: PolicyLocale }) {
  return (
    <nav
      aria-label="Dil / Language"
      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm"
    >
      {OPTIONS.map((option) => {
        const active = option.locale === current;
        return (
          <Link
            key={option.locale}
            href={option.href}
            hrefLang={option.locale}
            lang={option.locale}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-4 py-1.5 font-semibold transition-colors ${
              active ? "bg-gold/15 text-gold" : "text-mist hover:text-bone"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
