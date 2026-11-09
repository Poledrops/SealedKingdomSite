import Image from "next/image";
import type { GalleryItem } from "@/data/gallery";
import { assetPath } from "@/lib/site";

type FigureItem = Pick<GalleryItem, "src" | "width" | "height" | "alt" | "caption">;

type FigureProps = {
  item: FigureItem;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  showCaption?: boolean;
  /** Stagger index for scroll reveal (1–3). */
  delay?: 1 | 2 | 3;
};

/** Screenshot with the premium frame and an optional caption band along the bottom edge. */
export function Figure({
  item,
  sizes,
  priority = false,
  className = "",
  imageClassName = "",
  showCaption = true,
  delay,
}: FigureProps) {
  return (
    <figure className={`media-frame group ${className}`} data-delay={delay}>
      <Image
        src={assetPath(item.src)}
        width={item.width}
        height={item.height}
        alt={item.alt}
        sizes={sizes}
        priority={priority}
        className={`h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${imageClassName}`}
      />
      {showCaption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-ink/90 via-ink/40 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-bone sm:px-6 sm:pb-5">
          {item.caption}
        </figcaption>
      )}
    </figure>
  );
}
