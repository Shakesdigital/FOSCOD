"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { VideoPlayer } from "@/components/site/VideoPlayer";

export type VideoSlide = {
  title: string;
  description?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  videoUrl?: string;
  href?: string;
};

const gradients = [
  "from-[#7d3a23] via-[#a8553a] to-[#c98a5f]",
  "from-[#123f3a] via-[#1c6e66] to-[#5fa39a]",
  "from-[#23381f] via-[#2f5d3a] to-[#6f9c63]",
];

function Thumb({
  item,
  toneIndex,
  className = "",
}: {
  item: VideoSlide;
  toneIndex: number;
  className?: string;
}) {
  return (
    <span className={`relative block overflow-hidden bg-gradient-to-br ${gradients[toneIndex % 3]} ${className}`}>
      {item.thumbnailUrl ? (
        <img
          src={item.thumbnailUrl}
          alt={item.thumbnailAlt || item.title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : null}
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[var(--accent-700)] shadow-[var(--shadow-md)] transition-transform group-hover:scale-105">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6 4l10 6-10 6V4z" />
          </svg>
        </span>
      </span>
    </span>
  );
}

/** VideoSlider — a clickable video playlist. One film plays at a time; the
 *  thumbnail strip and arrows let visitors switch between them. Videos with an
 *  embed URL play inline, otherwise the card links through to its story page. */
export function VideoSlider({ items }: { items: VideoSlide[] }) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (!count) return null;

  const current = items[index];
  const go = (direction: 1 | -1) =>
    setIndex((i) => (i + direction + count) % count);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    const delta = endX === undefined ? 0 : touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 45 || count <= 1) return;
    go(delta > 0 ? 1 : -1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Impact videos"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
        {current.videoUrl ? (
          <VideoPlayer
            key={current.title}
            videoUrl={current.videoUrl}
            thumbnailUrl={current.thumbnailUrl}
            thumbnailAlt={current.thumbnailAlt || current.title}
            title={current.title}
          />
        ) : current.href ? (
          <Link
            href={current.href}
            className="group block"
            aria-label={`Watch ${current.title}`}
          >
            <Thumb item={current} toneIndex={index} className="aspect-video w-full" />
          </Link>
        ) : (
          <div className="group">
            <Thumb item={current} toneIndex={index} className="aspect-video w-full" />
          </div>
        )}

        <div className="flex items-start justify-between gap-4 p-5">
          <div className="min-w-0">
            <h3 className="text-lg leading-snug">{current.title}</h3>
            {current.description && (
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                {current.description}
              </p>
            )}
          </div>
          {count > 1 && (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous video"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors hover:bg-[var(--accent-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)]"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
                  <path d="M11 3L5 9l6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next video"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors hover:bg-[var(--accent-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)]"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
                  <path d="M7 3l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {count > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choose a video">
          {items.map((item, i) => (
            <li key={item.title + i} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Play ${item.title}`}
                aria-current={i === index}
                className={`group block w-24 overflow-hidden rounded-[var(--radius-md)] border-2 transition-colors ${
                  i === index
                    ? "border-[var(--accent-600)]"
                    : "border-transparent hover:border-[var(--border-strong)]"
                }`}
              >
                <Thumb item={item} toneIndex={i} className="aspect-video w-full" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="sr-only" aria-live="polite">
        Video {index + 1} of {count}: {current.title}
      </p>
    </div>
  );
}
