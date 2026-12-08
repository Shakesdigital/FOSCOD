import { HeroSlider } from "@/components/site/HeroSlider";
import { CTABand, IntroSection } from "@/components/site/blocks";
import { VideoArchiveGrid } from "@/components/site/VideoArchiveGrid";
import { pageMeta } from "@/lib/seo";
import { getAllImpactVideos, getGleDevelopmentSectors, getHeroSlides } from "@/lib/content";

export const revalidate = 60;

export const metadata = pageMeta(
  "Testimonial videos archive",
  "Watch FOSCOD community, alumni, volunteer, and partner stories from the Setup, CEDP, and GLE programs. Filter by development sector or year."
);

export default async function TestimonialVideosPage() {
  const [slides, videos, sectors] = await Promise.all([
    getHeroSlides("testimonials-videos"),
    getAllImpactVideos(),
    getGleDevelopmentSectors(),
  ]);

  return (
    <>
      <HeroSlider slides={slides} />
      <IntroSection
        eyebrow="Stories on screen"
        title="Testimonial videos from the field"
        body="Hear directly from community members, learners, volunteers, and partners. Use the archive filters to explore videos by Setup, CEDP, or GLE, development sector, and year."
        align="center"
        noImage
        surface
      />
      <VideoArchiveGrid videos={videos} sectors={sectors} />
      <section className="bg-[var(--surface-2)] py-14 md:py-20">
        <div className="container-page">
          <CTABand
            title="More community voices"
            body="Explore written reflections from FOSCOD participants, alumni, community members, and partners."
            actions={[
              { href: "/testimonials", label: "Read written testimonials" },
              { href: "/alumni", label: "Share your experience", variant: "secondary" },
            ]}
            tightBottom
          />
        </div>
      </section>
    </>
  );
}
