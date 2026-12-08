import { HeroSlider } from "@/components/site/HeroSlider";
import { CTABand, IntroSection } from "@/components/site/blocks";
import { TestimonialArchiveGrid } from "@/components/site/TestimonialArchiveGrid";
import { pageMeta } from "@/lib/seo";
import {
  getHeroSlides,
  getAllTestimonials,
  getAllProjects,
  getGleDevelopmentSectors,
} from "@/lib/content";

export const revalidate = 60;

export const metadata = pageMeta(
  "Written testimonials archive",
  "Permissioned written testimonials from interns, volunteers, alumni, and community members across FOSCOD's CEDP and GLE programs."
);

export default async function TestimonialsPage() {
  const [slides, testimonials, projects, sectors] = await Promise.all([
    getHeroSlides("testimonials"),
    getAllTestimonials(),
    getAllProjects(),
    getGleDevelopmentSectors(),
  ]);

  return (
    <>
      <HeroSlider slides={slides} />
      <IntroSection
        eyebrow="Written testimonials"
        title="In their own words"
        body="Read reflections from participants, alumni, community members, and local partners. Filter by program, GLE development sector, or year to find experiences relevant to you."
        align="center"
        noImage
        surface
      />
      <TestimonialArchiveGrid
        allTestimonials={testimonials}
        projects={projects}
        sectors={sectors}
      />
      <section className="bg-[var(--surface-2)] py-14 md:py-20">
        <div className="container-page">
          <CTABand
            title="Share your experience"
            body="Have you been part of a FOSCOD project or program? Share your experience with us."
            actions={[
              { href: "/alumni", label: "Submit a testimonial" },
              { href: "/testimonials/videos", label: "Explore testimonial videos", variant: "secondary" },
            ]}
            tightBottom
          />
        </div>
      </section>
    </>
  );
}
