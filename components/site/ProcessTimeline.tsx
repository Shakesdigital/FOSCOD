export type ProcessIconName = "listen" | "design" | "document" | "deliver" | "review";
export type ProcessStep = { title: string; body: string; icon: ProcessIconName };

function ProcessIcon({ name }: { name: ProcessIconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" {...common}>
      {name === "listen" && <><path d="M8 18a3 3 0 0 1-3-3v-2a7 7 0 1 1 14 0v2a3 3 0 0 1-3 3" /><path d="M8 15v4a2 2 0 0 0 2 2h2M16 15v3M12 4v2M4.8 7l1.5 1M19.2 7l-1.5 1" /></>}
      {name === "design" && <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5" /></>}
      {name === "document" && <><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" /><path d="M14 3.5V8h4M9 12h6M9 16h6" /></>}
      {name === "deliver" && <><path d="m3 12 5-5 4 3 3-2 6 5-5 5-4-3-3 2-6-5Z" /><path d="m8 7 3-3 4 2M8 15l4 3M12 10l4 5" /></>}
      {name === "review" && <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7M16 6h4v4" /></>}
    </svg>
  );
}

/** Alternating, icon-led timeline for the stewardship steps. */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative mx-auto mt-10 max-w-3xl space-y-5 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-[var(--border-strong)] md:space-y-6 md:before:left-1/2">
      {steps.map((step, index) => {
        const left = index % 2 === 1;
        return (
          <li key={step.title} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-0">
            <div className={left ? "col-start-2 row-start-1 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 md:col-start-1 md:text-right" : "col-start-2 row-start-1 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 md:col-start-3"}>
              <h3 className="text-base font-semibold text-[var(--ink)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{step.body}</p>
            </div>
            <span className="z-10 col-start-1 row-start-1 mt-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[var(--surface-2)] bg-[var(--accent-700)] text-white md:col-start-2 md:mx-auto md:mt-0 md:h-12 md:w-12" aria-label={"Step " + (index + 1)}>
              <ProcessIcon name={step.icon} />
            </span>
          </li>
        );
      })}
    </ol>
  );
}
