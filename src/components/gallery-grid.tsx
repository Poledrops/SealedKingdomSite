"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/data/gallery";
import { assetPath } from "@/lib/site";

type Filter = "Tümü" | GalleryCategory;
const FILTERS: Filter[] = ["Tümü", ...GALLERY_CATEGORIES];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("Tümü");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = useMemo(
    () => (filter === "Tümü" ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter],
  );

  const current = activeIndex !== null ? items[activeIndex] : undefined;

  function openAt(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function step(direction: 1 | -1) {
    setActiveIndex((index) => (index === null ? null : (index + direction + items.length) % items.length));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Galeri kategorileri">
        {FILTERS.map((option) => {
          const count = option === "Tümü" ? GALLERY.length : GALLERY.filter((item) => item.category === option).length;
          const pressed = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(option)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                pressed
                  ? "border-gold bg-gold text-ink font-semibold"
                  : "border-white/10 bg-white/[0.03] text-mist hover:border-gold/50 hover:text-bone"
              }`}
            >
              {option} <span className={pressed ? "text-ink/70" : "text-mist/60"}>({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => openAt(index)}
              className="media-frame group block w-full text-left focus-visible:outline-gold"
              aria-label={`${item.caption} görselini büyüt`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-night">
                <Image
                  src={assetPath(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-linear-to-t from-ink/95 via-ink/50 to-transparent px-5 pb-4 pt-14">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{item.category}</p>
                  <p className="mt-1 font-medium text-bone">{item.caption}</p>
                </div>
                <span className="rounded-full border border-white/15 bg-ink/60 px-2.5 py-1 text-xs text-mist transition-colors group-hover:border-gold/60 group-hover:text-gold">
                  Büyüt
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="galeri-baslik"
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={() => setActiveIndex(null)}
        className="m-auto w-[min(96vw,1280px)] rounded-3xl border border-white/10 bg-night p-0 text-bone shadow-2xl shadow-black/60 backdrop:bg-ink/90"
      >
        {current && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/5 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p id="galeri-baslik" className="truncate font-medium text-bone">
                  {current.caption}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  {current.category} · {(activeIndex ?? 0) + 1} / {items.length}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-bone transition-colors hover:border-gold hover:text-gold"
                aria-label="Kapat"
              >
                <span aria-hidden="true" className="text-lg leading-none">
                  ×
                </span>
              </button>
            </div>

            <div className="relative bg-ink">
              <Image
                key={current.id}
                src={assetPath(current.src)}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(min-width: 1280px) 1280px, 96vw"
                className="mx-auto h-auto max-h-[72dvh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/5 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="btn-ghost rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                ← Önceki
              </button>
              <p className="hidden text-sm text-mist sm:block">Ok tuşlarıyla gezinebilirsiniz</p>
              <button
                type="button"
                onClick={() => step(1)}
                className="btn-ghost rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Sonraki →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
