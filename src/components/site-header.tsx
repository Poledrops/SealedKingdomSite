"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE, assetPath } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${SITE.name} ana sayfa`}>
          <Image
            src={assetPath("/logo.png")}
            alt=""
            width={128}
            height={128}
            sizes="40px"
            className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="font-display text-sm font-semibold tracking-[0.18em] text-bone sm:text-base">
            {SITE.name.toUpperCase()}
          </span>
        </Link>

        <nav aria-label="Ana gezinme" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {SITE.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                      active ? "text-gold" : "text-mist hover:text-bone"
                    }`}
                  >
                    {item.label}
                    {active && <span className="absolute inset-x-4 -bottom-px h-px bg-gold" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/oyun"
            className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-flex"
          >
            Oyunu keşfet
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobil-gezinme"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-bone md:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobil-gezinme"
        aria-label="Mobil gezinme"
        hidden={!open}
        className="border-t border-white/5 bg-ink/95 px-4 pb-6 pt-3 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {SITE.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3.5 font-display text-lg tracking-wide ${
                    active ? "bg-gold/10 text-gold" : "text-bone hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/oyun"
          onClick={() => setOpen(false)}
          className="btn-primary mt-4 flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
        >
          Oyunu keşfet
        </Link>
      </nav>
    </header>
  );
}
