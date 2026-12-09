import { CTABand } from "@/components/site/blocks";
import { BlogArchive } from "@/components/site/BlogArchive";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getLatestStories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "FOSCOD Blog — Stories From the Field",
  "Field updates, impact reports, and reflections from FOSCOD's Community Empowerment and Development Program and Global Learning Exchange."
);

export default async function BlogPage() {
  const stories = await getLatestStories();

  return (
    <>
      <header className="bg-[var(--accent-700)] py-12 text-white md:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow className="text-white/80">From the FOSCOD blog</Eyebrow>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] text-white">Welcome to the FOSCOD community blog</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Read field updates, reflections, and practical lessons from our Community Empowerment and Development Program and Global Learning Exchange.
            </p>
          </div>
        </div>
      </header>

      <BlogArchive
        stories={stories}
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
