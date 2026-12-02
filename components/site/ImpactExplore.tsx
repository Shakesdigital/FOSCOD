import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/site/Section";
import { TestimonialCarousel } from "@/components/site/TestimonialCard";
import { VideoSlider, type VideoSlide } from "@/components/site/VideoSlider";

export type ExploreTestimonial = {
  quote: string;
  name: string;
  role?: string;
  photoUrl?: string;
  photoAlt?: string;
  tone?: "earth" | "water" | "forest";
};

/** ImpactExplore — the "Explore more stories" row: every testimonial on the
 *  left, a clickable video playlist on the right, and a single video CTA below. */
export function ImpactExplore({
  eyebrow,
  title,
  intro,
  testimonials,
  videos,
  videosCta,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  testimonials: ExploreTestimonial[];
  videos: VideoSlide[];
  videosCta?: { href: string; label: string };
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} align="center" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Testimonials — every program, one voice at a time */}
          {testimonials.length > 0 && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[clamp(1.25rem,2vw,1.5rem)]">Testimonials</h3>
                <span className="rounded-[var(--radius-full)] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-[family-name:var(--font-text)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--accent-700)]">
                  {testimonials.length} voices
                </span>
              </div>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                Reflections from Community Empowerment &amp; Development, Global
                Learning &amp; Exchange, and the wider FOSCOD community.
              </p>
              <div className="mt-5">
                <TestimonialCarousel items={testimonials} bare />
              </div>
            </div>
          )}

          {/* Impact videos — a clickable playlist */}
          {videos.length > 0 && (
            <div>
              <h3 className="text-[clamp(1.25rem,2vw,1.5rem)]">Impact videos</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                Short films from the field. Tap a thumbnail to switch films, then
                press play.
              </p>
              <div className="mt-5">
                <VideoSlider items={videos} />
              </div>
            </div>
          )}
        </div>

        {videosCta && (
          <div className="mt-12 text-center">
            <Button href={videosCta.href} size="lg">
              {videosCta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
