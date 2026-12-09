import { notFound } from "next/navigation";
import { HeroSlider } from "@/components/site/HeroSlider";
import { ContentCard } from "@/components/ui/ContentCard";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Section, SectionHeader } from "@/components/site/Section";
import { getBuikweCommunity, buikweCommunities } from "@/lib/cedp-communities";
import { getAllProjects, getImpactStories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateStaticParams() {
  return buikweCommunities.map((community) => ({ region: "buikwe", community: community.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string; community: string }> }) {
  const { region, community: slug } = await params;
  const community = region === "buikwe" ? getBuikweCommunity(slug) : undefined;
  return community
    ? pageMeta(`${community.name} community | Buikwe`, community.intro)
    : { title: "Community not found" };
}

function projectBelongsToCommunity(
  project: Awaited<ReturnType<typeof getAllProjects>>[number],
  community: NonNullable<ReturnType<typeof getBuikweCommunity>>
) {
  if (project.community) return project.community.toLowerCase() === community.slug;
  const references = `${project.slug} ${project.title}`.toLowerCase();
  const location = project.location.toLowerCase();
  if (community.slug === "naluvule" && location.includes("naluvule")) return true;
  return references.includes(community.name.toLowerCase());
}

export default async function BuikweCommunityPage({ params }: { params: Promise<{ region: string; community: string }> }) {
  const { region, community: slug } = await params;
  if (region !== "buikwe") notFound();
  const community = getBuikweCommunity(slug);
  if (!community) notFound();

  const [allProjects, allStories] = await Promise.all([getAllProjects(), getImpactStories(100)]);
  const projects = allProjects.filter((project) => projectBelongsToCommunity(project, community));
  const projectIds = new Set(projects.flatMap((project) => [project.id, project.slug]));
  const stories = allStories.filter((story) => story.linked_project_id && projectIds.has(story.linked_project_id));

  return (
    <>
      <HeroSlider
        nativeCta
        slides={[{
          eyebrow: `Buikwe community · ${community.name}`,
          title: `Community profile: ${community.name}`,
          intro: community.intro,
          cta: { href: "/opportunities", label: "Explore opportunities" },
          cta2: { href: "/partners", label: "Partner with us" },
          tone: community.tone,
        }]}
      />

      <Section>
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
            <PhotoSlot
              caption="Community work in Kalagala Parish"
              tone={community.tone}
              ratio="4/3"
              imageUrl={community.imageUrl}
              alt={community.imageAlt}
              bare
            />
          </figure>
          <div>
            <SectionHeader
              eyebrow="Village profile"
              title={`${community.name}, Kalagala Parish`}
              intro={community.intro}
              align="left"
            />
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">
              Residents and local partners shape priorities and decide how community development work should respond to local needs. FOSCOD's role is to support locally led collaboration, practical projects, and learning from the outcomes.
            </p>
          </div>
        </div>
      </Section>

      <Section surface>
        <SectionHeader
          eyebrow="Projects"
          title={`Projects in ${community.name}`}
          intro={`Current project records connected to ${community.name} in Kalagala Parish.`}
        />
        {projects.length > 0 ? (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.id} className="h-full">
                <ContentCard
                  title={project.title}
                  excerpt={project.excerpt || project.theme}
                  href={`/projects/${project.slug}`}
                  ctaLabel="View project"
                  imageUrl={project.featured_image_url || community.imageUrl}
                  imageAlt={project.featured_image_alt || community.imageAlt}
                  tone={community.tone}
                  asLink
                  nativeLink
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-center text-[var(--muted)]">Project cards will appear here when projects are linked to {community.name}.</p>
        )}
        <p className="mt-8 text-center">
          <a className="font-medium text-[var(--accent-700)] hover:underline" href="/projects/archive">Explore all projects →</a>
        </p>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Community impact"
          title={`Impact stories from ${community.name}`}
          intro="Published stories appear here as projects and verified outcomes are connected to this community."
        />
        {stories.length > 0 ? (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <li key={story.slug} className="h-full">
                <ContentCard
                  title={story.title}
                  excerpt={story.quote || story.narrative?.slice(0, 180) || story.verified_outcome}
                  href={`/impact/stories/${story.slug}/full`}
                  ctaLabel="Read impact story"
                  imageUrl={story.hero_image_url || community.imageUrl}
                  imageAlt={story.community_voice || community.imageAlt}
                  tone={community.tone}
                  asLink
                  nativeLink
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-center text-[var(--muted)]">Impact stories will appear here as verified outcomes are published for {community.name}.</p>
        )}
        <p className="mt-8 text-center">
          <a className="font-medium text-[var(--accent-700)] hover:underline" href="/impact/stories">Explore all impact stories →</a>
        </p>
      </Section>
    </>
  );
}
