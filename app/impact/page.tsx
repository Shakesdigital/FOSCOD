import { HeroSlider } from "@/components/site/HeroSlider";
import { IntroSection } from "@/components/site/blocks";
import { StoryCarousel } from "@/components/site/StoryCarousel";
import { ImpactExplore } from "@/components/site/ImpactExplore";
import { HowYouCanGetInvolved } from "@/components/home/HowYouCanGetInvolved";
import {
  getAllTestimonials,
  getHeroSlides,
  getImpactStories,
  getImpactVideos,
  getInvolvementCards,
} from "@/lib/content";
import type { ImpactStory } from "@/lib/content";
import type { GridCard } from "@/components/site/blocks";

function impactStoryHref(slug: string) {
  void slug;
  return "/impact/stories";
}

export const revalidate = 60;

/** Map CMS impact stories to the card shape used by the carousel. */
function toStoryCards(stories: ImpactStory[]): GridCard[] {
  return stories.map((story) => {
    const narrative = story.narrative ?? "";
    const excerpt =
      story.quote ||
      (narrative
        ? `${narrative.slice(0, 150).trim()}${narrative.length > 150 ? "…" : ""}`
        : "Verified community-led change from FOSCOD's work.");

    return {
      title: story.title,
      excerpt,
      href: impactStoryHref(story.slug),
      tone: story.linked_program === "GLE" ? "water" : "forest",
      media: true,
      imageUrl: story.hero_image_url,
      imageAlt: story.community_voice || story.title,
    };
  });
}

export default async function ImpactPage() {
  const [slides, stories, testimonials, videos, involvement] = await Promise.all([
    getHeroSlides("impact"),
    getImpactStories(60),
    getAllTestimonials(),
    getImpactVideos(),
    getInvolvementCards(),
  ]);
  const impactSlides = slides.map((slide) =>
    slide.cta?.label.trim().toLowerCase() === "read more"
      ? { ...slide, cta: { ...slide.cta, href: "/impact/stories" } }
      : slide
  );

  const cedpStories = toStoryCards(stories.filter((story) => story.linked_program === "CEDP").slice(0, 9));
  const gleStories = toStoryCards(
    stories.filter((story) => story.linked_program === "GLE").slice(0, 9)
  );

  const testimonialItems = testimonials.map((testimonial, index) => ({
    quote: testimonial.quote,
    name: testimonial.name,
    role: [testimonial.program, testimonial.cohort].filter(Boolean).join(" · "),
    photoUrl: testimonial.photo_url ?? undefined,
    photoAlt: testimonial.name,
    tone: (["forest", "water", "earth"] as const)[index % 3],
  }));

  const videoItems = videos.map((video) => ({
    title: video.title,
    description: video.excerpt,
    thumbnailUrl: video.imageUrl ?? undefined,
    thumbnailAlt: video.imageAlt ?? undefined,
    videoUrl: video.videoUrl ?? undefined,
    href: video.href,
  }));

  return (
    <>
      {/* 1. Hero — unchanged */}
      <HeroSlider slides={impactSlides} />

      {/* 2. Introduction — centered heading, copy left, image right */}
      <IntroSection
        eyebrow="Evidence-led impact"
        title="The people and evidence behind the change"
        body={
          "Every published figure has a date and source. Personal stories and quotations are published only after consent is recorded.\n\nThis page gathers the people, projects, and verified outcomes behind FOSCOD's community-led work — from the Community Empowerment and Development Program (CEDP) to the Global Learning and Education Program."
        }
        align="center"
        bodyAlign="left"
        imageSide="right"
        imageUrl="/images/gle/volunteer/who-can-volunteer.jpg"
        imageAlt="A participant learning how to take part in a supervised FOSCOD program"
        surface
      />

      {/* 3. Featured community empowerment & development stories */}
      {cedpStories.length > 0 && (
        <StoryCarousel
          eyebrow="Community Empowerment and Development Program"
          title="Stories from community-led development"
          intro="Stories of change from across CEDP's sub-programs — each rooted in a community priority and backed by evidence and consent."
          items={cedpStories}
          maxCardsPerView={1}
          cta={{
            href: "/impact/stories",
            label: "See all community empowerment and development stories",
          }}
        />
      )}

      {/* 4. Featured global learning & exchange stories */}
      {gleStories.length > 0 && (
        <StoryCarousel
          eyebrow="Featured Global Learning and Education Program"
          title="Learning alongside local communities"
          intro="The program brings learners together with FOSCOD and local partner organizations. Placements are locally guided and connect learning goals with community priorities through reflection, collaboration, and practical contribution."
          items={gleStories}
          cta={{
            href: "/impact/stories",
            label: "See all global learning and education stories",
          }}
          surface
        />
      )}

      {/* 5. Explore more stories — testimonials left, impact videos right */}
      <ImpactExplore
        eyebrow="Impact stories"
        title="Explore More Stories"
        intro="Permissioned reflections and short films from every program — community members, alumni, and partners in their own words."
        testimonials={testimonialItems}
        videos={videoItems}
        testimonialsCta={{ href: "/testimonials", label: "Discover More" }}
        videosCta={{ href: "/testimonials/videos", label: "Watch More Videos" }}
      />

      {/* 6. Get involved — the global pathway cards used across the site */}
      <HowYouCanGetInvolved
        cards={involvement}
        eyebrow="How you can get involved"
        title="Choose your next step"
        intro="Join, partner, or support — every contribution is tied to a community-defined priority with clear evidence and consent."
        surface
      />
    </>
  );
}
