"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NativeButton } from "@/components/ui/Button";
import { ContentCard } from "@/components/ui/ContentCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { GridCard } from "@/components/site/blocks";

/** Number of cards visible at once, driven by viewport width. */
function usePerView(maxCardsPerView: number) {
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const compute = () => {
      const width = window.innerWidth;
      setPerView(Math.min(maxCardsPerView, width >= 1024 ? 3 : width >= 640 ? 2 : 1));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return perView;
}

/** StoryCarousel — a looping, touch-friendly carousel of impact story cards.
 *  Each card carries an image, title, short description, and a "Read more" link.
 *  The track is rendered three times over so both directions wrap seamlessly;
 *  after a wrap the track snaps back to the middle copy without animating. */
export function StoryCarousel({
  eyebrow,
  title,
  intro,
  items,
  cta,
  surface = false,
  bg,
  interval = 7000,
  maxCardsPerView = 3,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  items: GridCard[];
  cta?: { href: string; label: string };
  surface?: boolean;
  /** full Tailwind background class — overrides surface */
  bg?: string;
  interval?: number;
  /** Maximum simultaneous cards; set to one for a single-card story slider. */
  maxCardsPerView?: number;
}) {
  const count = items.length;
  const perView = usePerView(maxCardsPerView);
  const looping = count > perView;
  const [index, setIndex] = useState(count);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Keep the track on the middle copy whenever the layout or item count changes.
  useEffect(() => {
    setAnimate(false);
    setIndex(count);
  }, [count, perView]);

  // Re-enable animation on the frame after a snap-back.
  useEffect(() => {
    if (animate) return;
    const id = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(id);
  }, [animate]);

  const slide = useCallback(
    (direction: 1 | -1) => {
      if (!looping) return;
      setAnimate(true);
      setIndex((current) => current + direction);
    },
    [looping]
  );

  // Auto-advance, paused on hover/focus and for reduced-motion users.
  useEffect(() => {
    if (!looping || paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => setIndex((current) => current + 1), interval);
    return () => window.clearInterval(id);
  }, [looping, paused, interval]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    const delta = endX === undefined ? 0 : touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 45 || !looping) return;
    slide(delta > 0 ? 1 : -1);
  };

  // When the track runs past either outer copy, jump back to the middle copy.
  const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (index >= count * 2) {
      setAnimate(false);
      setIndex(index - count);
    } else if (index < count) {
      setAnimate(false);
      setIndex(index + count);
    }
  };

  if (!count) return null;

  const active = ((index % count) + count) % count;
  const track = looping ? [...items, ...items, ...items] : items;

  const renderCard = (
    item: GridCard,
    key: string,
    clone = false,
    style?: React.CSSProperties
  ) => (
    <div
      key={key}
      className="h-full px-3"
      style={style}
      aria-hidden={clone || undefined}
      inert={clone || undefined}
    >
      <ContentCard
        title={item.title}
        excerpt={item.excerpt}
        href={item.href}
        ctaLabel={item.ctaLabel || "Read more"}
        kicker={item.kicker}
        tag={item.tag}
        imageRatio="4/3"
        tone={item.tone}
        imageUrl={item.media !== false ? item.imageUrl : undefined}
        imageAlt={item.imageAlt}
        icon={item.icon}
        meta={item.meta}
        asLink={false}
      />
    </div>
  );

  return (
    <section className={`py-14 md:py-20 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
          )}
        </div>

        {looping ? (
          <div
            className="relative mt-10"
            role="region"
            aria-roledescription="carousel"
            aria-label={title}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") slide(-1);
              if (event.key === "ArrowRight") slide(1);
            }}
          >
            <div className="overflow-hidden py-2">
              <div
                className={`flex ${animate ? "transition-transform duration-500 ease-out" : ""}`}
                style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {track.map((item, i) => {
                  const isClone = i < count || i >= count * 2;
                  return renderCard(item, `${item.title}-${i}`, isClone, {
                    flex: `0 0 ${100 / perView}%`,
                  });
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label="Previous stories"
              className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--accent-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)] md:-left-4"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M11 3L5 9l6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label="Next stories"
              className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--accent-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)] md:-right-4"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M7 3l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>

            <div className="mt-8 flex items-center justify-center gap-2">
              {items.map((item, i) => (
                <button
                  key={item.title + i}
                  type="button"
                  onClick={() => {
                    setAnimate(true);
                    setIndex(count + i);
                  }}
                  aria-label={`Go to story ${i + 1}`}
                  aria-current={i === active}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)] ${
                    i === active
                      ? "w-7 bg-[var(--accent-600)]"
                      : "w-2.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]"
                  }`}
                />
              ))}
            </div>

            <p className="sr-only" aria-live="polite">
              Showing story {active + 1} of {count}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => renderCard(item, `${item.title}-${i}`))}
          </div>
        )}

        {cta && (
          <div className="mt-10 text-center">
            <NativeButton
              href={cta.href}
              variant="secondary"
              size="md"
              className="max-w-full whitespace-normal text-center"
            >
              {cta.label}
            </NativeButton>
          </div>
        )}
      </div>
    </section>
  );
}
