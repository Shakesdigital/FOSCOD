"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import type { Story } from "@/lib/content";

type ProgramFilter = "ALL" | "CEDP" | "GLE";
type Voice = { name: string; quote: string; program?: string; cohort?: string };

function archiveKey(story: Story) {
  if (!story.publishedAt) return story.date || "";
  const date = new Date(story.publishedAt);
  return Number.isNaN(date.getTime()) ? story.date || "" : `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function archiveLabel(key: string) {
  if (/^\d{4}-\d{2}$/.test(key)) {
    const [year, month] = key.split("-").map(Number);
    return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
  }
  return key;
}

function displayDate(story: Story) {
  if (!story.publishedAt) return story.date;
  const date = new Date(story.publishedAt);
  return Number.isNaN(date.getTime()) ? story.date : new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(date);
}

function SidebarSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
      <h2 className="bg-[var(--accent-700)] px-5 py-3 font-[family-name:var(--font-text)] text-sm font-semibold uppercase tracking-[0.1em] text-white">{title}</h2>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function BlogArchive({
  stories,
  voices,
  social,
}: {
  stories: Story[];
  voices: Voice[];
  social: Record<string, string>;
}) {
  const [program, setProgram] = useState<ProgramFilter>("ALL");
  const [query, setQuery] = useState("");
  const [archive, setArchive] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const archives = useMemo(() => [...new Set(stories.map(archiveKey).filter(Boolean))].sort((a, b) => b.localeCompare(a)), [stories]);
  const visibleStories = useMemo(() => stories.filter((story) => {
    const matchesProgram = program === "ALL" || story.linked_program === program;
    const matchesArchive = !archive || archiveKey(story) === archive;
    const searchable = [story.title, story.excerpt, story.category, story.author, story.location, story.theme, story.linked_program].filter(Boolean).join(" ").toLowerCase();
    return matchesProgram && matchesArchive && searchable.includes(query.trim().toLowerCase());
  }), [stories, program, archive, query]);
  const pageCount = Math.max(1, Math.ceil(visibleStories.length / pageSize));
  const pageStories = visibleStories.slice((page - 1) * pageSize, page * pageSize);
  const shareUrl = "https://foscod.org/stories";
  const shareText = encodeURIComponent("Read the latest stories from FOSCOD");
  const shareHref = (network: string) => {
    const encoded = encodeURIComponent(shareUrl);
    if (network === "facebook") return `https://www.facebook.com/sharer/sharer.php?u=${encoded}`;
    if (network === "linkedin") return `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`;
    return `https://twitter.com/intent/tweet?url=${encoded}&text=${shareText}`;
  };

  const resetFilters = () => {
    setProgram("ALL");
    setQuery("");
    setArchive("");
    setPage(1);
  };

  return (
    <section className="bg-[var(--surface-2)] py-10 md:py-14">
      <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-strong)] pb-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter blog by program">
              {(["ALL", "CEDP", "GLE"] as ProgramFilter[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={program === value}
                  onClick={() => { setProgram(value); setPage(1); }}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-700)] ${program === value ? "border-[var(--accent-700)] bg-[var(--accent-700)] text-white" : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--accent-700)] hover:text-[var(--accent-700)]"}`}
                >
                  {value === "ALL" ? "All stories" : value}
                </button>
              ))}
            </div>
            <p className="text-sm text-[var(--muted)]" aria-live="polite">{visibleStories.length} {visibleStories.length === 1 ? "story" : "stories"}</p>
          </div>

          {pageStories.length ? (
            <ul className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {pageStories.map((story, index) => (
                <li key={story.slug} className="h-full">
                  <Link href={story.href} className="group flex h-full flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
                    <PhotoSlot
                      tone={(["forest", "water", "earth"] as const)[index % 3]}
                      ratio="4/3"
                      caption={story.imageAlt || story.title}
                      imageUrl={story.imageUrl}
                      alt={story.imageAlt || story.title}
                      className="rounded-none border-0 border-b border-[var(--border)]"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[var(--accent-700)]">
                        <span>{story.linked_program || story.category}</span>
                        {story.theme && <span className="text-[var(--muted)]">· {story.theme}</span>}
                      </div>
                      <h2 className="mt-2 text-lg font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent-700)]">{story.title}</h2>
                      <p className="mt-3 flex-1 line-clamp-5 text-sm leading-relaxed text-[var(--ink-soft)]">{story.excerpt}</p>
                      <p className="mt-4 text-xs italic text-[var(--muted)]">{story.author || "FOSCOD"}{displayDate(story) ? ` | ${displayDate(story)}` : ""}{story.category ? ` | ${story.category}` : ""}</p>
                      <span className="mt-4 text-sm font-semibold text-[var(--accent-700)]">Read more <span aria-hidden>→</span></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
              <h2 className="text-xl font-semibold text-[var(--ink)]">{stories.length ? "No stories match these filters" : "Stories are coming soon"}</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
                {stories.length ? "Try another program, date, or search term." : "New posts will appear here as FOSCOD publishes field updates and reflections from CEDP and the Global Learning Exchange."}
              </p>
              {(program !== "ALL" || archive || query) && <button type="button" onClick={resetFilters} className="mt-5 font-medium text-[var(--accent-700)] hover:underline">Clear filters</button>}
            </div>
          )}

          {pageCount > 1 && (
            <nav className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--accent-600)] pt-5" aria-label="Blog pages">
              <span className="mr-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink-soft)]">Page {page} of {pageCount}</span>
              <button type="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="px-2 text-sm text-[var(--accent-700)] disabled:opacity-40">Previous</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={number === page ? "page" : undefined} onClick={() => setPage(number)} className={`px-2 text-sm ${number === page ? "font-bold text-[var(--ink)]" : "text-[var(--accent-700)] hover:underline"}`}>{number}</button>)}
              <button type="button" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="px-2 text-sm text-[var(--accent-700)] disabled:opacity-40">Next</button>
            </nav>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
          <SidebarSection title="Search the blog">
            <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
            <div className="flex">
              <input id="blog-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search stories" className="min-w-0 flex-1 rounded-l border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:z-10 focus:outline-2 focus:outline-[var(--accent-700)]" />
              <button type="button" onClick={() => setPage(1)} className="rounded-r bg-[var(--accent-700)] px-4 text-sm font-medium text-white">Search</button>
            </div>
          </SidebarSection>

          <SidebarSection title="Explore by program">
            <div className="space-y-3">
              {(["ALL", "CEDP", "GLE"] as ProgramFilter[]).map((value) => (
                <label key={value} className="flex cursor-pointer items-center gap-3 text-sm text-[var(--ink-soft)]">
                  <input type="radio" name="blog-program" checked={program === value} onChange={() => { setProgram(value); setPage(1); }} className="accent-[var(--accent-700)]" />
                  {value === "ALL" ? "All programs" : value === "CEDP" ? "Community Empowerment and Development" : "Global Learning Exchange"}
                </label>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Recent posts">
            {stories.length ? <ul className="space-y-3">{stories.slice(0, 5).map((story) => <li key={story.slug}><Link href={story.href} className="text-sm leading-relaxed text-[var(--ink-soft)] hover:text-[var(--accent-700)]">{story.title}{displayDate(story) ? <span className="block text-xs text-[var(--muted)]">{displayDate(story)}</span> : null}</Link></li>)}</ul> : <p className="text-sm leading-relaxed text-[var(--muted)]">Recent posts will appear here when published.</p>}
          </SidebarSection>

          {voices.length > 0 && <SidebarSection title="Recent community voices"><ul className="space-y-4">{voices.slice(0, 3).map((voice, index) => <li key={`${voice.name}-${index}`} className="text-sm leading-relaxed text-[var(--ink-soft)]"><p className="line-clamp-4">“{voice.quote}”</p><p className="mt-2 text-xs font-semibold text-[var(--muted)]">{voice.name}{voice.cohort ? ` · ${voice.cohort}` : ""}</p></li>)}</ul></SidebarSection>}

          <SidebarSection title="Archives">
            <label htmlFor="blog-archive" className="sr-only">Select a month</label>
            <select id="blog-archive" value={archive} onChange={(event) => { setArchive(event.target.value); setPage(1); }} className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]">
              <option value="">Select month</option>
              {archives.map((key) => <option key={key} value={key}>{archiveLabel(key)}</option>)}
            </select>
          </SidebarSection>

          <SidebarSection title="Follow us">
            <div className="flex flex-wrap gap-2">{(["facebook", "x", "youtube", "linkedin", "instagram"] as const).filter((key) => social[key]).map((key) => <a key={key} href={social[key]} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-medium capitalize text-[var(--ink-soft)] hover:border-[var(--accent-700)] hover:text-[var(--accent-700)]">{key === "x" ? "X" : key}</a>)}</div>
          </SidebarSection>

          <SidebarSection title="Share">
            <div className="flex flex-wrap gap-2">{(["facebook", "x", "linkedin"] as const).map((network) => <a key={network} href={shareHref(network)} target="_blank" rel="noreferrer" className="rounded bg-[var(--accent-700)] px-3 py-2 text-xs font-semibold capitalize text-white hover:brightness-90">{network === "x" ? "X" : network}</a>)}</div>
          </SidebarSection>

          <SidebarSection title="Start your FOSCOD experience">
            <p className="text-sm leading-relaxed text-[var(--ink-soft)]">Explore learning placements and community-led projects with FOSCOD.</p>
            <Link href="/programs/global-learning-exchange/apply" className="mt-4 inline-flex rounded-full bg-[var(--accent-700)] px-4 py-2 text-sm font-semibold text-white hover:brightness-90">Explore GLE</Link>
          </SidebarSection>
        </aside>
      </div>
    </section>
  );
}
