"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import type { StoryGalleryImage } from "@/lib/content";

/** StoryGalleryCarousel — the featured photo gallery beside an impact film.
 *  Clean, manual slideshow with prev/next arrows, dot indicators, touch swipe,
 *  and a link through to the full archived gallery for the story. */
export function StoryGalleryCarousel({
  images,
  tone = "earth",
  galleryHref,
  galleryLabel = "See all images",
  label = "Featured gallery",
}: {
  images: StoryGalleryImage[];
  tone?: "earth" | "water" | "forest";
  galleryHref: string;
  galleryLabel?: string;
  label?: string;
}) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback((n: number) => setIndex((i) => (n + count) % count), [count]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    const delta = endX === undefined ? 0 : touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 45 || count <= 1) return;
    if (delta > 0) go(index + 1);
    else go(index - 1);
  };

  if (count === 0) return null;

  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--ink)] shadow-[var(--shadow-md)] backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)]";

  return (
    <div>
      <div
        className="group relative overflow-hidden rounded-[var(--radius-lg)]"
        aria-roledescription="carousel"
        aria-label={`${label} images`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((image, i) => (
            <div
              key={`${image.url}-${i}`}
              className="w-full shrink-0"
              aria-hidden={i !== index}
            >
              <PhotoSlot
                tone={tone}
                ratio="16/10"
                imageUrl={image.url}
                alt={image.alt || image.caption || label}
                caption={image.caption || image.alt || label}
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <span className="absolute right-3 top-3 z-10 rounded-[var(--radius-full)] bg-black/35 px-3 py-1 font-[family-name:var(--font-text)] text-[0.65rem] tracking-[0.12em] text-white backdrop-blur-sm">
            {index + 1} / {count}
          </span>
        )}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous gallery image"
              className={`${arrowClass} left-3`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M11 3L5 9l6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next gallery image"
              className={`${arrowClass} right-3`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M7 3l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {count > 1 ? (
          <div className="flex items-center gap-2.5">
            {images.map((image, i) => (
              <button
                key={`${image.url}-dot-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show gallery image ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)] ${
                  i === index
                    ? "w-7 bg-[var(--accent-600)]"
                    : "w-2.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]"
                }`}
              />
            ))}
          </div>
        ) : (
          <span />
        )}

        <Link
          href={galleryHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-700)] transition-colors hover:underline"
        >
          {galleryLabel} →
        </Link>
      </div>
    </div>
  );
}
