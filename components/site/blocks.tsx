"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Button, NativeButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { CommunityIcon, resolveCommunityIcon } from "@/components/ui/CommunityIcon";
import { ContentCard } from "@/components/ui/ContentCard";
import { useState, useEffect, useRef, useCallback } from "react";

/** FeatureRow — alternating text + image block with an optional CTA.
 *  Mirrors the wireframe's "text + illustration + Learn more" sections. */
export function FeatureRow({
  eyebrow,
  title,
  body,
  cta,
  reverse = false,
  tone = "water",
  imageCaption = "Field photo — add via CMS",
  imageUrl,
  imageAlt,
  surface = false,
}: {
  eyebrow?: string;
  title: string;
  body: ReactNode;
  cta?: { href: string; label: string };
  reverse?: boolean;
  tone?: "earth" | "water" | "forest";
  imageCaption?: string;
  imageUrl?: string;
  imageAlt?: string;
  surface?: boolean;
}) {
  return (
    <section className={`py-14 md:py-20 ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page grid items-center gap-10 md:grid-cols-2">
        <div className={`mx-auto max-w-2xl text-center ${reverse ? "md:order-2" : ""}`}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)] text-center">{title}</h2>
          <div className="mt-4 max-w-[var(--measure)] space-y-3 leading-relaxed text-[var(--ink-soft)]">
            {typeof body === "string" ? <p className="text-center">{body}</p> : body}
          </div>
          {cta && (
            <div className="mt-7">
              <Button href={cta.href} variant="secondary" size="md">
                {cta.label}
              </Button>
            </div>
          )}
        </div>
        <div className={reverse ? "md:order-1" : ""}>
          <PhotoSlot tone={tone} ratio="4/3" caption={imageCaption} imageUrl={imageUrl} alt={imageAlt} className="shadow-[var(--shadow-sm)]" />
        </div>
      </div>
    </section>
  );
}

/** HowWeWork — an ordered, arrowed flow (the wireframe's process diagram). */
export function HowWeWork({
  eyebrow = "How we work",
  title,
  steps,
  surface = false,
}: {
  eyebrow?: string;
  title: string;
  steps: string[];
  surface?: boolean;
}) {
  return (
    <section className={`py-14 md:py-20 ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)]">{title}</h2>
        </div>
        <ol className="mt-10 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-stretch">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3 md:flex-1 md:min-w-[200px]">
              <div className="flex h-full flex-1 items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
                <span className="font-[family-name:var(--font-text)] text-sm text-[var(--accent-700)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.92rem] leading-snug text-[var(--ink-soft)]">{s}</span>
              </div>
              {i < steps.length - 1 && (
                <span className="hidden shrink-0 text-[var(--accent-600)] md:block" aria-hidden>→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** SupportOurCause — the wireframe's recurring 3-way "ways to help" block. */
export function SupportOurCause() {
  const cards = [
    { title: "Volunteer", body: "Give your time and skills to community-led projects.", href: "/programs/global-learning-exchange", label: "Learn more" },
    { title: "Partner with us", body: "Collaborate as a university, NGO, or funder.", href: "/partners", label: "Learn more" },
    { title: "Donate to a cause", body: "Fund WASH, clean energy, livelihoods, and more.", href: "/donate", label: "Learn more" },
  ];
  return (
    <section className="bg-[var(--surface-2)] py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Support our cause</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Three ways to help</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-7">
              <h3 className="text-xl">{c.title}</h3>
              <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-[var(--muted)]">{c.body}</p>
              <div className="mt-5">
                <Button href={c.href} variant="secondary" size="md">{c.label}</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Prose — readable long-form text capped to a comfortable measure. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[var(--measure)] space-y-4 text-[1.05rem] leading-relaxed text-[var(--ink-soft)] [&_strong]:text-[var(--ink)]">
      {children}
    </div>
  );
}

/** A simple two-column block: heading/intro on the left, content on the right.
 *  When `imageUrl` is provided the header is centred on top and the section
 *  becomes an image-left / content-right layout (used by the CEDP area pages). */
export function SplitSection({
  eyebrow,
  title,
  children,
  surface = false,
  imageUrl,
  imageAlt,
  imageTone = "forest",
  imageRatio = "4/3",
  bg,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  surface?: boolean;
  imageUrl?: string | null;
  imageAlt?: string | null;
  imageTone?: "earth" | "water" | "forest";
  imageRatio?: string;
  /** full Tailwind background class — overrides surface */
  bg?: string;
}) {
  if (imageUrl !== undefined) {
    return (
      <section className={`py-16 md:py-20 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
          </div>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <PhotoSlot
              caption={imageAlt || title}
              tone={imageTone}
              ratio={imageRatio}
              imageUrl={imageUrl ?? undefined}
              alt={imageAlt ?? title}
            />
            <div>{children}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 md:py-20 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

/** FeatureGrid — cards of {title, body, optional kicker}. */
export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { title: string; body: string; kicker?: string; href?: string; cta?: string; imageUrl?: string; imageAlt?: string; icon?: string; tone?: "earth" | "water" | "forest"; tag?: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];
  return (
    <ul className={`grid gap-5 ${cols}`}>
      {items.map((it) => (
        <li key={it.title} className="group h-full">
          <ContentCard
            title={it.title}
            excerpt={it.body}
            href={it.href}
            ctaLabel={it.cta ?? "Learn more"}
            kicker={it.kicker}
            tag={it.tag}
            imageRatio="16/9"
            tone={it.tone}
            imageUrl={it.imageUrl}
            imageAlt={it.imageAlt}
            icon={it.icon}
            asLink={Boolean(it.href)}
          />
        </li>
      ))}
    </ul>
  );
}

/** CheckList — "what's included" style list with an accent dot. */
export function CheckList({
  items,
  tone = "accent",
  columns = 2,
}: {
  items: string[];
  tone?: "accent" | "water" | "muted";
  columns?: 1 | 2;
}) {
  const color =
    tone === "water"
      ? "var(--water)"
      : tone === "muted"
        ? "var(--muted)"
        : "var(--accent-600)";
  const gridCols = columns === 1 ? "sm:grid-cols-1" : "sm:grid-cols-2";
  return (
    <ul className={`grid gap-2.5 ${gridCols}`}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2.5 text-[0.95rem] text-[var(--ink-soft)]">
          <span className="mt-1.5 shrink-0 rounded-full" style={{ color, width: "0.45rem", height: "0.45rem", background: "currentColor" }} aria-hidden />
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps — a 3-up card grid. The last item is centered to sit alone
 *  when the grid has an odd count, visually balancing the row. */
export function Steps({ steps }: { steps: { title: string; body?: string; imageUrl?: string; imageAlt?: string; icon?: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => {
        const isLast = i === steps.length - 1;
        return (
          <li
            key={s.title}
            className={`flex items-start gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 ${isLast && steps.length % 2 === 1 ? "sm:col-span-2 sm:justify-center lg:col-span-1" : ""}`}
          >
            {s.imageUrl ? (
              <div className="shrink-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] h-20 w-20">
                <img src={s.imageUrl} alt={s.imageAlt || s.title} className="h-full w-full object-cover" width={80} height={80} loading="lazy" />
              </div>
            ) : (
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)]">
                <CommunityIcon
                  name={resolveCommunityIcon(s.icon) ?? "volunteer"}
                  className="h-10 w-10 text-[var(--accent-600)]"
                />
              </span>
            )}
            <div className="flex-1">
              <span className="font-[family-name:var(--font-text)] text-sm text-[var(--accent-700)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`mt-${s.imageUrl ? "-1" : "2"} text-lg leading-snug font-medium text-[var(--ink)]`}>{s.title}</h3>
              {s.body && (
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--muted)]">
                  {s.body}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** FAQ — native disclosure, accessible by default. */
export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[var(--border)] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      {items.map((it) => (
        <details key={it.q} className="group px-6 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-medium text-[var(--ink)] marker:hidden">
            {it.q}
            <span className="text-[var(--accent-600)] transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--muted)]">
            {it.a}
          </p>
        </details>
      ))}
    </div>
  );
}

/** CTABand — closing call to action used at the foot of inner pages. */
export function CTABand({
  title,
  eyebrow,
  body,
  actions,
  tightBottom = false,
  bg,
  compact = false,
}: {
  title: string;
  eyebrow?: string;
  body?: string;
  actions: { href: string; label: string; variant?: "primary" | "secondary" | "ghost"; native?: boolean }[];
  tightBottom?: boolean;
  /** full Tailwind background class for the wrapping band */
  bg?: string;
  /** tighter vertical rhythm for landing pages */
  compact?: boolean;
}) {
  return (
    <section className={`container-page ${compact ? "py-10 md:py-14" : "py-20"} ${bg ?? ""} ${tightBottom ? "pb-4 md:pb-6" : ""}`}>
      <div className={`relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] text-center ${compact ? "px-6 py-10 md:px-12" : "px-8 py-14 md:px-16"}`}>
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(80% 120% at 50% -20%, var(--accent-50), transparent 60%)",
          }}
          aria-hidden
        />
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,3.5vw,2.6rem)]">{title}</h2>
        {body && (
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--ink-soft)]">
            {body}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {actions.map((a) =>
            a.native ? (
              <NativeButton key={a.href} href={a.href} variant={a.variant ?? "primary"} size="lg">
                {a.label}
              </NativeButton>
            ) : (
              <Button key={a.href} href={a.href} variant={a.variant ?? "primary"} size="lg">
                {a.label}
              </Button>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/** ProgramsSection — intro + two program cards in one row (CMS-driven).
 *  Used on the home page ("Our programs") and the Programs page. */
export function ProgramsSection({
  eyebrow,
  title,
  intro,
  items,
  surface = false,
  compact = false,
  ctaLabel = "Learn more",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  items: { slug: string; title: string; summary: string; href: string; tone: "earth" | "water" | "forest"; pillar?: string; featured_image_url?: string | null; featured_image_alt?: string | null }[];
  surface?: boolean;
  compact?: boolean;
  ctaLabel?: string;
}) {
  return (
    <section className={`${compact ? "py-10 md:py-14" : "py-14 md:py-20"} ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{title}</h2>
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
          )}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {items.map((p) => (
            <div
              key={p.slug}
              className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            >
              <PhotoSlot
                tone={p.tone}
                ratio="16/9"
                caption={p.title}
                imageUrl={p.featured_image_url ?? undefined}
                alt={p.featured_image_alt ?? p.title}
              />
              <div className="flex flex-1 flex-col p-7 md:p-8">
                {p.pillar && (
                  <p className="font-[family-name:var(--font-text)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--accent-700)]">
                    {p.pillar}
                  </p>
                )}
                <h3 className="mt-2 text-[clamp(1.3rem,2.2vw,1.7rem)]">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-[var(--ink-soft)]">{p.summary}</p>
                <div className="mt-6">
                  <Button href={p.href} variant="secondary" size="md">{ctaLabel}</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** ApplyBand — the wireframe's full-width green call to action for program engagement. */
export function ApplyBand({
  label = "Volunteer or Intern",
  href = "/programs/global-learning-exchange",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="container-page">
        <Link
          href={href}
          className="flex items-center justify-center rounded-[var(--radius-lg)] bg-[var(--green-cta)] px-8 py-5 text-center text-lg font-semibold text-white transition-colors hover:bg-[var(--green-cta-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-cta)]"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}

/** ProgramDatesTable — the Apply/Global-Learning intake table
 *  (country · partner companies · confirmed checkbox). CMS-driven. */
export function ProgramDatesTable({
  eyebrow = "Program dates",
  title = "Upcoming intakes",
  intro,
  rows,
  surface = false,
  bg,
  firstLabel = "Country",
  secondLabel = "Companies",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  rows: { country: string; companies: string; confirmed: boolean }[];
  surface?: boolean;
  /** full Tailwind background class — overrides surface */
  bg?: string;
  firstLabel?: string;
  secondLabel?: string;
}) {
  if (!rows.length) return null;
  return (
    <section className={`py-14 md:py-20 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>}
        </div>
        <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--accent-600)] text-white">
              <tr>
                <th className="w-12 px-5 py-3 font-medium" aria-label="Confirmed"></th>
                <th className="px-5 py-3 font-medium">{firstLabel}</th>
                <th className="px-5 py-3 font-medium">{secondLabel}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {rows.map((r) => (
                <tr key={r.country} className="bg-[var(--surface)]">
                  <td className="px-5 py-3 text-center">
                    <span
                      role="img"
                      aria-label={r.confirmed ? "Confirmed" : "Not yet confirmed"}
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border ${
                        r.confirmed
                          ? "border-[var(--accent-600)] bg-[var(--accent-600)] text-white"
                          : "border-[var(--border-strong)] bg-[var(--bg)]"
                      }`}
                    >
                      {r.confirmed ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                          <path d="M1.5 5l2.5 2.5L8.5 2" stroke="currentColor" strokeWidth="1.6" fill="none" />
                        </svg>
                      ) : null}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-medium text-[var(--ink)]">{r.country}</td>
                  <td className="px-5 py-3 text-[var(--muted)]">{r.companies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** CardGrid — a responsive grid of media/story cards with an optional trailing
 *  "Read more" button. Powers the wireframe's repeated card sections
 *  (Impact Stories, Impact Videos, Community Experiences, alumni legacy).
 *  Defaults to 3 columns on desktop; pass columns={2} for a denser card layout. */
export type GridCard = {
  title: string;
  excerpt?: string;
  kicker?: string;
  href?: string;
  ctaLabel?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  icon?: string;
  /** show a PhotoSlot thumbnail (default true) */
  media?: boolean;
  /** mark as a video card → adds a play affordance over the thumbnail */
  video?: boolean;
  /** optional meta line rendered below the excerpt (e.g. completion date) */
  meta?: string;
};

export function CardGrid({
  eyebrow,
  title,
  intro,
  items,
  more,
  moreNative = false,
  surface = false,
  bg,
  align = "center",
  columns = 3,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  items: GridCard[];
  more?: { href: string; label: string };
  moreNative?: boolean;
  surface?: boolean;
  /** full Tailwind background class — overrides surface */
  bg?: string;
  align?: "left" | "center";
  columns?: 2 | 3;
}) {
  if (!items.length) return null;
  return (
    <section className={`py-14 md:py-20 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)] text-center">{title}</h2>
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)] text-center">{intro}</p>
          )}
        </div>

        <ul className={`mt-10 grid gap-6 md:grid-cols-${columns}`}>
          {items.map((c) => (
            <li key={c.title + c.href} className="group h-full">
              <ContentCard
                title={c.title}
                excerpt={c.excerpt}
                href={c.href}
                ctaLabel={c.ctaLabel || "Read more"}
                kicker={c.kicker}
                tag={c.tag}
                imageRatio="4/3"
                tone={c.tone}
                imageUrl={c.media !== false ? c.imageUrl : undefined}
                imageAlt={c.imageAlt}
                icon={c.icon}
                video={c.video}
                meta={c.meta}
                asLink={Boolean(c.href)}
              />
            </li>
          ))}
        </ul>

        {more && (
          <div className={`mt-10 ${align === "center" ? "text-center" : ""}`}>
            {moreNative ? (
              <NativeButton href={more.href} variant="secondary" size="md">{more.label}</NativeButton>
            ) : (
              <Button href={more.href} variant="secondary" size="md">{more.label}</Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** QuoteGrid — 3-up testimonial/quote cards (the wireframe's "Alumni Experiences"). */
export function QuoteGrid({
  eyebrow,
  title,
  intro,
  items,
  more,
  surface = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  items: { quote: string; name: string; program?: string; cohort?: string }[];
  more?: { href: string; label: string };
  surface?: boolean;
}) {
  if (!items.length) return null;
  return (
    <section className={`py-14 md:py-20 ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
          )}
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <li
              key={t.name + i}
              className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            >
              <blockquote className="italic text-[1.02rem] leading-relaxed text-[var(--ink-soft)]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[var(--border)]">
                <span className="block font-medium text-[var(--ink)]">{t.name}</span>
                {(t.program || t.cohort) && (
                  <span className="block font-[family-name:var(--font-text)] text-[0.72rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {[t.program, t.cohort].filter(Boolean).join(" · ")}
                  </span>
                )}
              </figcaption>
            </li>
          ))}
        </ul>
        {more && (
          <div className="mt-10">
            <Button href={more.href} variant="secondary" size="md">
              {more.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

/** IntroSection — title on top, image on the left, body text on the right.
 *  A full-width two-column block with an optional CTA. */
export function IntroSection({
  title,
  eyebrow,
  body,
  imageUrl,
  imageAlt,
  ctaLabel,
  ctaHref,
  surface = false,
  bg,
  align = "left",
  bodyAlign = "left",
  imageSide = "left",
  noImage = false,
}: {
  title: string;
  eyebrow?: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  surface?: boolean;
  /** full Tailwind background class, e.g. "bg-[var(--forest-50)]" — overrides surface */
  bg?: string;
  align?: "left" | "center";
  /** alignment of the body copy when an image is present */
  bodyAlign?: "left" | "right";
  /** Put the image to the right of the copy on wider screens. */
  imageSide?: "left" | "right";
  noImage?: boolean;
}) {
  const image = (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt || title}
          className="h-full w-full object-cover"
          loading="lazy"
          width={640}
          height={480}
        />
      ) : (
        <PhotoSlot
          tone="forest"
          ratio="4/3"
          caption={title}
          className="border-0 bg-transparent shadow-none"
        />
      )}
    </div>
  );
  const copy = (
    <div className={align === "center" ? (bodyAlign === "right" ? "text-left" : "text-center") : ""}>
      {body.split("\n\n").map((para, i) => (
        <p key={i} className={i > 0 ? "mt-4 text-[var(--ink-soft)]" : "text-[var(--ink-soft)]"} style={{ lineHeight: "1.6" }}>
          {para}
        </p>
      ))}
      {ctaLabel && ctaHref && (
        <div className={`mt-6 ${bodyAlign === "right" ? "flex md:justify-end" : ""}`}>
          <Button href={ctaHref} variant="secondary" size="sm">
            {ctaLabel}
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <section className={`py-16 md:py-24 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className={`mx-auto ${align === "center" ? "max-w-2xl text-center" : "max-w-3xl"}`}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{title}</h2>
        </div>
        {noImage ? (
          <div className={align === "center" ? "mx-auto mt-10 max-w-2xl text-center" : "mt-10 max-w-3xl"}>
            {body.split("\n\n").map((para, i) => (
              <p key={i} className={i > 0 ? "mt-4 text-[var(--ink-soft)]" : "text-[var(--ink-soft)]"} style={{ lineHeight: "1.6" }}>
                {para}
              </p>
            ))}
            {ctaLabel && ctaHref && (
              <Button href={ctaHref} variant="secondary" size="sm" className="mt-6">
                {ctaLabel}
              </Button>
            )}
          </div>
        ) : (
          <div className={`mt-10 grid items-center gap-10 ${imageSide === "right" ? "md:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-[1.1fr_0.9fr]"}`}>
            {imageSide === "right" ? <>{copy}{image}</> : <>{image}{copy}</>}
          </div>
        )}
      </div>
    </section>
  );
}

/** ApplySection — title on top, image on the left, statement + CTA on the right. */
export function ApplySection({
  title,
  eyebrow,
  body,
  imageUrl,
  imageAlt,
  ctaLabel,
  ctaHref,
  surface = false,
  bg,
}: {
  title: string;
  eyebrow?: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  surface?: boolean;
  /** full Tailwind background class, e.g. "bg-[var(--accent-50)]" — overrides surface */
  bg?: string;
}) {
  return (
    <section className={`py-16 md:py-24 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{title}</h2>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={imageAlt || title}
                className="h-full w-full object-cover"
                loading="lazy"
                width={640}
                height={480}
              />
            ) : (
              <div className="flex h-full min-h-[200px] w-full items-center justify-center text-[var(--muted)]" />
            )}
          </div>
          <div className="flex flex-col justify-center">
            {body.split("\n\n").map((para, i) => (
              <p
                key={i}
                className={i > 0 ? "mt-4 text-[var(--ink-soft)]" : "text-[var(--ink-soft)]"}
                style={{ lineHeight: "1.6" }}
              >
                {para}
              </p>
            ))}
            {ctaLabel && ctaHref && (
              <Button href={ctaHref} variant="secondary" size="sm" className="mt-6">
                {ctaLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** TestimonialCarousel — a slider showing 3 testimonies per slide
 *  with prev/next arrows and dot indicators. Loops continuously. */
export function TestimonialCarousel({
  items,
  eyebrow,
  title,
  intro,
  surface = false,
  bg,
  cta,
}: {
  items: { quote: string; name: string; program?: string; cohort?: string }[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  surface?: boolean;
  /** full Tailwind background class — overrides surface */
  bg?: string;
  cta?: { href: string; label: string };
}) {
  if (!items.length) return null;

  const totalSlides = Math.ceil(items.length / 3);
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  const next = () => setCurrent((prev) => (prev + 1) % totalSlides);
  const goTo = (idx: number) => setCurrent(idx);

  const startIndex = current * 3;
  const visibleItems = items.slice(startIndex, startIndex + 3);

  return (
    <section className={`py-16 md:py-24 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && (
            <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{title}</h2>
          )}
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
          )}
        </div>

        <div className="relative mt-12">
          <ul className="grid gap-6 md:grid-cols-3">
            {visibleItems.map((t, i) => (
              <li
                key={t.name + startIndex + i}
                className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
              >
                <blockquote className="italic text-[1.02rem] leading-relaxed text-[var(--ink-soft)]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-[var(--border)] pt-4">
                  <span className="block font-medium text-[var(--ink)]">{t.name}</span>
                  {(t.program || t.cohort) && (
                    <span className="block font-[family-name:var(--font-text)] text-[0.72rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                      {[t.program, t.cohort].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </figcaption>
              </li>
            ))}
          </ul>

          {/* Navigation */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonials"
                className="absolute -left-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--ink)] hover:bg-[var(--accent-50)] disabled:opacity-40"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonials"
                className="absolute -right-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--ink)] hover:bg-[var(--accent-50)] disabled:opacity-40"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          {/* Dot indicators */}
          {totalSlides > 1 && (
            <div className="mt-8 flex justify-center gap-1.5">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1} of ${totalSlides}`}
                  className={`h-2 w-2 rounded-full transition-all ${i === current ? "bg-[var(--accent-600)] w-6" : "bg-[var(--border-strong)]"}`}
                />
              ))}
            </div>
          )}

          {/* Center-aligned CTA below the carousel */}
          {cta && (
            <div className="mt-10 text-center">
              <Button href={cta.href} variant="secondary" size="md">
                {cta.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
/** CardsCarousel — a slider showing 3 media/story cards per slide
 *  with prev/next arrows and dot indicators. Loops continuously.
 *  Powers the opportunities carousel on the GLE landing page. */
export function CardsCarousel({
  items,
  eyebrow,
  title,
  intro,
  surface = false,
  bg,
  cta,
}: {
  items: GridCard[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  surface?: boolean;
  /** full Tailwind background class — overrides surface */
  bg?: string;
  cta?: { href: string; label: string };
}) {
  if (!items.length) return null;

  const totalSlides = Math.ceil(items.length / 3);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const prev = () => setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  const next = () => setCurrent((prev) => (prev + 1) % totalSlides);
  const goTo = (idx: number) => setCurrent(idx);
  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    const delta = endX === undefined ? 0 : touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 45 || totalSlides <= 1) return;
    if (delta > 0) next();
    else prev();
    setPaused(false);
  };

  useEffect(() => {
    if (totalSlides <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setCurrent((slide) => (slide + 1) % totalSlides);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, totalSlides]);

  const startIndex = current * 3;
  const visibleItems = items.slice(startIndex, startIndex + 3);

  return (
    <section
      className={`py-10 md:py-14 ${bg ?? (surface ? "bg-[var(--surface-2)]" : "")}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && (
            <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{title}</h2>
          )}
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
          )}
        </div>

        <div className="relative mt-8">
          <ul className="grid gap-6 md:grid-cols-3">
            {visibleItems.map((c) => (
              <li key={c.title + c.href} className="group h-full">
                <ContentCard
                  title={c.title}
                  excerpt={c.excerpt}
                  href={c.href}
                  ctaLabel={c.ctaLabel || "Read more"}
                  kicker={c.kicker}
                  tag={c.tag}
                  imageRatio="4/3"
                  tone={c.tone}
                  imageUrl={c.imageUrl ?? undefined}
                  imageAlt={c.imageAlt ?? undefined}
                  icon={c.icon}
                  meta={c.meta}
                  asLink={Boolean(c.href)}
                />
              </li>
            ))}
          </ul>

          {/* Navigation */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous cards"
                className="absolute -left-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--ink)] hover:bg-[var(--accent-50)]"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next cards"
                className="absolute -right-4 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--ink)] hover:bg-[var(--accent-50)]"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          {/* Dot indicators */}
          {totalSlides > 1 && (
            <div className="mt-8 flex justify-center gap-1.5">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1} of ${totalSlides}`}
                  className={`h-2 w-2 rounded-full transition-all ${i === current ? "bg-[var(--accent-600)] w-6" : "bg-[var(--border-strong)]"}`}
                />
              ))}
            </div>
          )}

          {/* Center-aligned CTA below the carousel */}
          {cta && (
            <div className="mt-10 text-center">
              <Button href={cta.href} variant="secondary" size="md">
                {cta.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function TeamPreview({
  eyebrow = "Our team",
  title,
  intro,
  cards,
  surface = false,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  cards: { label: string; body: string; href: string; cta: string; tone?: "earth" | "water" | "forest"; icon?: string; imageUrl?: string; imageAlt?: string }[];
  surface?: boolean;
}) {
  return (
    <section className={`py-16 md:py-20 ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page">
        {title && (
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
            {intro && (
              <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>
            )}
          </div>
        )}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {cards.map((c) => (
            <div key={c.label} className="group h-full">
              <ContentCard
                title={c.label}
                excerpt={c.body}
                href={c.href}
                ctaLabel={c.cta}
                imageRatio="16/9"
                tone={c.tone ?? "forest"}
                imageUrl={c.imageUrl}
                imageAlt={c.imageAlt}
                icon={c.icon}
                asLink={true}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** LocationBlock — the Contact wireframe's "Our Location": map + details card. */
export function LocationBlock({
  embedSrc,
  address,
  email,
  phone,
  hours,
}: {
  embedSrc: string;
  address: string;
  email: string;
  phone: string;
  hours?: string;
}) {
  return (
    <section className="bg-[var(--surface-2)] py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Our location</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Find us in Jinja</h2>
        </div>
        <div className="mt-8 grid gap-6 overflow-hidden md:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
            <iframe
              src={embedSrc}
              title="Map of FOSCOD offices in Jinja, Uganda"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[300px] w-full border-0"
              allowFullScreen
            />
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-7">
            <h3 className="text-xl">Location details</h3>
            <dl className="mt-5 space-y-4 text-[0.95rem]">
              <div>
                <dt className="font-[family-name:var(--font-text)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">Address</dt>
                <dd className="mt-1 text-[var(--ink-soft)]">{address}</dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-text)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">Email</dt>
                <dd className="mt-1"><a href={`mailto:${email}`} className="text-[var(--accent-700)] hover:underline">{email}</a></dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-text)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">Phone</dt>
                <dd className="mt-1"><a href={`tel:${phone.replace(/\s/g, "")}`} className="text-[var(--accent-700)] hover:underline">{phone}</a></dd>
              </div>
              {hours && (
                <div>
                  <dt className="font-[family-name:var(--font-text)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">Hours</dt>
                  <dd className="mt-1 text-[var(--ink-soft)]">{hours}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
