import { CTABand } from "@/components/site/blocks";
import { BlogArchive } from "@/components/site/BlogArchive";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getLatestStories, getTestimonials } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "FOSCOD Blog — Stories From the Field",
  "Field updates, impact reports, and reflections from FOSCOD's Community Empowerment and Development Program and Global Learning Exchange."
);

export default async function BlogPage() {
  const [stories, testimonials] = await Promise.all([
    getLatestStories(),
    getTestimonials(),
  ]);

  return (
    <>
      <header className="bg-[var(--surface-2)] py-12 md:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow>From the FOSCOD blog</Eyebrow>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)]">Welcome to the FOSCOD community blog</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              Read field updates, reflections, and practical lessons from our Community Empowerment and Development Program and Global Learning Exchange.
            </p>
          </div>
        </div>
      </header>

      <BlogArchive
        stories={stories}
        voices={testimonials.map(({ name, quote, program, cohort }) => ({ name, quote, program, cohort }))}
        social={site.social}
      />

      <CTABand
        title="Be part of the next story"
        actions={[
          { href: "/programs/global-learning-exchange/apply", label: "Explore GLE" },
          { href: "/programs/community-empowerment-development", label: "Explore CEDP", variant: "secondary" },
        ]}
        tightBottom
      />
    </>
  );
}
