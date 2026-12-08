"use client";

import { useMemo, useState } from "react";
import type { GleDevelopmentSector, ImpactCard } from "@/lib/content";
import { VideoPlayer } from "@/components/site/VideoPlayer";

type Program = "ALL" | "SETUP" | "CEDP" | "GLE";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function yearForVideo(video: ImpactCard) {
  const year = video.publishedAt ? new Date(video.publishedAt).getFullYear().toString() : video.title.match(/20\d{2}/)?.[0];
  return year && /^20\d{2}$/.test(year) ? year : "";
}

function sectorForTheme(theme: string | undefined, sectors: GleDevelopmentSector[]) {
  if (!theme) return undefined;
  const key = normalize(theme);
  return sectors.find((sector) => normalize(sector.slug) === key || normalize(sector.title) === key)
    ?? sectors.find((sector) => key && (key.includes(normalize(sector.slug)) || normalize(sector.slug).includes(key)))
    ?? (key.includes("water") || key.includes("wash") ? sectors.find((sector) => sector.slug.startsWith("water-sanitation")) : undefined)
    ?? (key.includes("energy") || key.includes("solar") || key.includes("carbon") ? sectors.find((sector) => sector.slug.startsWith("clean-energy")) : undefined)
    ?? (key.includes("livelihood") || key.includes("enterprise") || key.includes("coffee") ? sectors.find((sector) => sector.slug.startsWith("sustainable-livelihoods")) : undefined)
    ?? (key.includes("health") ? sectors.find((sector) => sector.slug.startsWith("water-sanitation")) : undefined);
}

function programForVideo(video: ImpactCard, sectors: GleDevelopmentSector[]): Exclude<Program, "ALL"> {
  const sector = sectorForTheme(video.theme, sectors);
  if (sector?.category === "cedp") return "CEDP";
  if (sector?.category === "partner") return "GLE";
  const value = `${video.theme ?? ""} ${video.title}`.toLowerCase();
  if (value.includes("cedp") || value.includes("community empowerment")) return "CEDP";
  if (value.includes("gle") || value.includes("global learning")) return "GLE";
  return "SETUP";
}

export function VideoArchiveGrid({ videos, sectors }: { videos: ImpactCard[]; sectors: GleDevelopmentSector[] }) {
  const [program, setProgram] = useState<Program>("ALL");
  const [sector, setSector] = useState("");
  const [year, setYear] = useState("");
  const years = useMemo(() => Array.from(new Set(videos.map(yearForVideo).filter(Boolean))).sort((a, b) => Number(b) - Number(a)), [videos]);
  const visible = useMemo(() => videos.filter((video) => {
    if (program !== "ALL" && programForVideo(video, sectors) !== program) return false;
    if (sector && sectorForTheme(video.theme, sectors)?.slug !== sector) return false;
    if (year && yearForVideo(video) !== year) return false;
    return true;
  }), [videos, sectors, program, sector, year]);

  const reset = () => { setProgram("ALL"); setSector(""); setYear(""); };
  const active = program !== "ALL" || sector || year;

  return (
    <section className="py-16 md:py-24">
      <div className="container-page grid gap-8 md:grid-cols-[288px_1fr]">
        <aside className="h-fit border border-[var(--border)] bg-[var(--surface)] p-5 md:sticky md:top-24">
          <h2 className="font-[family-name:var(--font-text)] text-xs uppercase tracking-wider text-[var(--ink-soft)]">Filter videos</h2>
          <fieldset className="mt-5">
            <legend className="text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]">Program</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["ALL", "SETUP", "CEDP", "GLE"] as Program[]).map((value) => (
                <button key={value} type="button" onClick={() => setProgram(value)} aria-pressed={program === value} className={`rounded-full px-3 py-1.5 text-sm ${program === value ? "bg-[var(--accent-600)] text-white" : "border border-[var(--border-strong)] text-[var(--ink)]"}`}>
                  {value === "ALL" ? "All" : value === "SETUP" ? "Setup" : value}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block border-t border-[var(--border)] pt-4 text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]" htmlFor="video-sector">Development sector</label>
          <select id="video-sector" value={sector} onChange={(event) => setSector(event.target.value)} className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
            <option value="">All sectors</option>
            {sectors.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
          <label className="mt-5 block border-t border-[var(--border)] pt-4 text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]" htmlFor="video-year">Year</label>
          <select id="video-year" value={year} onChange={(event) => setYear(event.target.value)} className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
            <option value="">All years</option>
            {years.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          {active && <button type="button" onClick={reset} className="mt-5 text-sm font-medium text-[var(--accent-700)] hover:underline">Reset filters</button>}
        </aside>

        <div>
          <p className="mb-6 font-[family-name:var(--font-text)] text-xs uppercase tracking-wider text-[var(--ink-soft)]">{visible.length} {visible.length === 1 ? "video" : "videos"}</p>
          {visible.length ? (
            <ul className="grid gap-6 sm:grid-cols-2">
              {visible.map((video, index) => {
                const sectorItem = sectorForTheme(video.theme, sectors);
                const videoProgram = programForVideo(video, sectors);
                return (
                  <li key={`${video.title}-${index}`} className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
                    <div className="p-4 pb-0"><VideoPlayer videoUrl={video.videoUrl ?? undefined} thumbnailUrl={video.imageUrl ?? undefined} thumbnailAlt={video.imageAlt || video.title} title={video.title} caption={undefined} /></div>
                    <div className="p-5">
                      <p className="font-[family-name:var(--font-text)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--accent-700)]">{videoProgram === "SETUP" ? "Setup" : videoProgram} {yearForVideo(video) ? `· ${yearForVideo(video)}` : ""}</p>
                      <h3 className="mt-2 text-lg leading-snug">{video.title}</h3>
                      <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--muted)]">{video.excerpt}</p>
                      {sectorItem && <p className="mt-3 text-xs text-[var(--muted)]">Sector: {sectorItem.title}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center text-[var(--muted)]">No videos match these filters. Try adjusting your selection.</div>}
        </div>
      </div>
    </section>
  );
}
