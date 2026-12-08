"use client";

import { useMemo, useState } from "react";
import type { GleDevelopmentSector, ProjectListItem, Testimonial } from "@/lib/content";
import { ContentCard } from "@/components/ui/ContentCard";

type Program = "ALL" | "CEDP" | "GLE" | "ORG";

function yearFor(testimonial: Testimonial) {
  const timestamp = testimonial.created_at || testimonial.cohort.match(/20\d{2}/)?.[0];
  if (!timestamp) return "";
  const year = new Date(timestamp).getFullYear();
  return Number.isNaN(year) ? "" : String(year);
}

function themeSector(theme: string | undefined, sectors: GleDevelopmentSector[]) {
  if (!theme) return undefined;
  const normalized = theme.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const exact = sectors.find((sector) => normalized === sector.slug || normalized === sector.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  if (exact) return exact;
  if (normalized.includes("water") || normalized.includes("wash")) return sectors.find((sector) => sector.slug.startsWith("water-sanitation"));
  if (normalized.includes("energy") || normalized.includes("solar") || normalized.includes("carbon")) return sectors.find((sector) => sector.slug.startsWith("clean-energy"));
  if (normalized.includes("livelihood") || normalized.includes("enterprise") || normalized.includes("coffee")) return sectors.find((sector) => sector.slug.startsWith("sustainable-livelihoods"));
  if (normalized.includes("environment") || normalized.includes("restoration") || normalized.includes("forest")) return sectors.find((sector) => sector.slug === "environment-conservation");
  return undefined;
}

export function TestimonialArchiveGrid({
  allTestimonials,
  projects,
  sectors,
}: {
  allTestimonials: Testimonial[];
  projects: ProjectListItem[];
  sectors: GleDevelopmentSector[];
}) {
  const [program, setProgram] = useState<Program>("ALL");
  const [sector, setSector] = useState("");
  const [year, setYear] = useState("");
  const years = useMemo(() => Array.from(new Set(allTestimonials.map(yearFor).filter(Boolean))).sort((a, b) => Number(b) - Number(a)), [allTestimonials]);
  const visibleTestimonials = useMemo(() => allTestimonials.filter((testimonial) => {
    if (program !== "ALL" && testimonial.linked_program !== program) return false;
    if (year && yearFor(testimonial) !== year) return false;
    if (sector) {
      const project = projects.find((item) => item.slug === testimonial.linked_project_id || item.id === testimonial.linked_project_id);
      if (testimonial.linked_program !== "GLE" || themeSector(project?.theme || testimonial.program, sectors)?.slug !== sector) return false;
    }
    return true;
  }), [allTestimonials, projects, sectors, program, sector, year]);
  const reset = () => { setProgram("ALL"); setSector(""); setYear(""); };
  const active = program !== "ALL" || sector || year;

  return (
    <section className="py-16 md:py-24">
      <div className="container-page grid gap-8 md:grid-cols-[288px_1fr]">
        <aside className="h-fit border border-[var(--border)] bg-[var(--surface)] p-5 md:sticky md:top-24">
          <h2 className="font-[family-name:var(--font-text)] text-xs uppercase tracking-wider text-[var(--ink-soft)]">Filter testimonials</h2>
          <fieldset className="mt-5">
            <legend className="text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]">Program</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["ALL", "CEDP", "GLE", "ORG"] as Program[]).map((value) => (
                <button key={value} type="button" onClick={() => setProgram(value)} aria-pressed={program === value} className={`rounded-full px-3 py-1.5 text-sm ${program === value ? "bg-[var(--accent-600)] text-white" : "border border-[var(--border-strong)] text-[var(--ink)]"}`}>
                  {value === "ALL" ? "All" : value === "ORG" ? "Setup" : value}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block border-t border-[var(--border)] pt-4 text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]" htmlFor="written-sector">GLE sector</label>
          <select id="written-sector" value={sector} onChange={(event) => setSector(event.target.value)} className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
            <option value="">All GLE sectors</option>
            {sectors.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
          <label className="mt-5 block border-t border-[var(--border)] pt-4 text-xs font-medium uppercase tracking-wider text-[var(--ink-soft)]" htmlFor="written-year">Year</label>
          <select id="written-year" value={year} onChange={(event) => setYear(event.target.value)} className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
            <option value="">All years</option>
            {years.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          {active && <button type="button" onClick={reset} className="mt-5 text-sm font-medium text-[var(--accent-700)] hover:underline">Reset filters</button>}
        </aside>

        <div className="min-w-0">
          <p className="mb-6 font-[family-name:var(--font-text)] text-xs uppercase tracking-wider text-[var(--ink-soft)]">{visibleTestimonials.length} {visibleTestimonials.length === 1 ? "testimonial" : "testimonials"}</p>
          {visibleTestimonials.length ? (
            <ul className="grid gap-6 sm:grid-cols-2">
              {visibleTestimonials.map((testimonial, index) => {
                const project = projects.find((item) => item.slug === testimonial.linked_project_id || item.id === testimonial.linked_project_id);
                const sectorItem = themeSector(project?.theme || testimonial.program, sectors);
                const tone = testimonial.linked_program === "GLE" ? "water" : "forest";
                return <li key={`${testimonial.name}-${index}`}><ContentCard title={testimonial.name} excerpt={testimonial.quote} kicker={testimonial.cohort || "FOSCOD participant"} imageRatio="4/3" tone={tone} imageUrl={testimonial.photo_url} imageAlt={testimonial.name} meta={[testimonial.program || testimonial.linked_program, yearFor(testimonial)].filter(Boolean).join(" · ")}>
                  {(project || sectorItem) && <div className="mt-3 border-t border-[var(--border)] pt-3 space-y-1">
                    {project && <p className="text-xs text-[var(--muted)]"><span className="font-medium">Project:</span> {project.title}</p>}
                    {sectorItem && <p className="text-xs text-[var(--muted)]"><span className="font-medium">GLE sector:</span> {sectorItem.title}</p>}
                  </div>}
                </ContentCard></li>;
              })}
            </ul>
          ) : <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center text-[var(--muted)]">No testimonials match these filters. Try adjusting your selection.</div>}
        </div>
      </div>
    </section>
  );
}
