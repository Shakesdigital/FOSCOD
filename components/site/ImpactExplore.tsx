import { NativeButton } from "@/components/ui/Button";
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
  testimonialsCta,
  videosCta,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  testimonials: ExploreTestimonial[];
  videos: VideoSlide[];
  testimonialsCta?: { href: string; label: string };
  videosCta?: { href: string; label: string };
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} align="center" />

        <div className="mt-12 grid items-stretch gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Testimonials — every program, one voice at a time */}
          {testimonials.length > 0 && (
            <div className="flex h-full flex-col">
              <h3 className="text-[clamp(1.25rem,2vw,1.5rem)]">Testimonials</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                Reflections from Community Empowerment &amp; Development, Global
                Learning &amp; Exchange, and the wider FOSCOD community.
              </p>
              <div className="mt-5 flex min-h-[460px] w-full flex-1 items-center">
                <TestimonialCarousel items={testimonials} bare />
              </div>
              {testimonialsCta && <div className="mt-auto pt-6"><NativeButton href={testimonialsCta.href} size="md">{testimonialsCta.label}</NativeButton></div>}
            </div>
          )}

          {/* Impact videos — a clickable playlist */}
          {videos.length > 0 && (
            <div className="flex h-full flex-col">
              <h3 className="text-[clamp(1.25rem,2vw,1.5rem)]">Impact videos</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                Short films from the field. Tap a thumbnail to switch films, then
                press play.
              </p>
              <div className="mt-5 flex min-h-[460px] w-full flex-1 items-center">
                <VideoSlider items={videos} />
              </div>
              {videosCta && <div className="mt-auto pt-6"><NativeButton href={videosCta.href} variant="secondary" size="md">{videosCta.label}</NativeButton></div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
