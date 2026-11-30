import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ImpactMetric } from "@/lib/content";

export function ImpactSnapshot({ metrics }: { metrics: ImpactMetric[] }) {
  return (
    <section className="bg-[var(--surface-2)] text-[var(--ink)]">
      <div className="container-page py-10 md:py-14">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="eyebrow text-[var(--accent-700)] [&::before]:bg-[var(--accent-500)]">
              Field report · impact
            </span>
            <h2 className="mt-4 text-center text-[clamp(1.9rem,3.5vw,2.6rem)] text-[var(--ink)]">
              Impact we can stand behind
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--ink-soft)]">
              We publish verified numbers only. Metrics still being confirmed
              show as drafts until our team validates them in the field.
            </p>
          </div>
          <Button href="/impact" variant="primary" size="md">
            See the impact dashboard
          </Button>
        </div>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-[var(--surface)] p-6">
              <dd className="font-[family-name:var(--font-text)] text-[clamp(2.4rem,5vw,3.2rem)] leading-none text-[var(--ink)]">
                {m.value}
                {m.unit && (
                    <span className="ml-1 text-xl text-[var(--accent-600)]">
                    {m.unit}
                  </span>
                )}
              </dd>
              <dt className="mt-3 text-[0.95rem] text-[var(--ink-soft)]">
                {m.label}
              </dt>
              <p className="mt-3 font-[family-name:var(--font-text)] text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                {m.status === "draft" ? (
                  <span className="text-[var(--gold-700)]">◷ {m.note}</span>
                ) : (
                  <span>✓ verified</span>
                )}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
