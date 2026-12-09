import { notFound } from "next/navigation";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Prose, SplitSection } from "@/components/site/blocks";
import { HowYouCanGetInvolved } from "@/components/home/HowYouCanGetInvolved";
import { Section, SectionHeader } from "@/components/site/Section";
import { ContentCard } from "@/components/ui/ContentCard";
import { getBuikweCommunity, buikweCommunities } from "@/lib/cedp-communities";
import {
  getAllProjects,
  getGeneralImpactPage,
  getImpactStories,
  type GeneralImpactStoryCard,
  type InvolvementCard,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const regions = {
  jinja: {
    name: "Jinja",
    title: "Learning with communities in Jinja",
    intro: "The Global Learning and Education program brings learners together with FOSCOD and local partner organizations to contribute to community-led development.",
    challenge: "Communities and local organizations work across interconnected development priorities, while access to skills, resources, and sustained collaboration can be uneven. Our approach starts with local partners: learners join defined activities, receive local guidance, and contribute in ways shaped by community priorities.",
    approach: "Through the Global Learning and Education program, volunteers and interns learn alongside local teams and support work across areas such as education, health, livelihoods, water and sanitation, and environmental sustainability. Placements are coordinated with host organizations and matched to confirmed needs.",
    imageUrl: "/images/gle/volunteer/who-can-volunteer.jpg",
    imageAlt: "A participant learning about community-engaged volunteering",
    donation: "Global Learning and Education in Jinja",
    slug: "jinja",
    impactPage: "gle",
    impactType: "gle",
    impactCta: "Explore global learning impact",
  },
  buikwe: {
    name: "Buikwe",
    title: "Community empowerment in Buikwe",
    intro: "FOSCOD's Community Empowerment and Development Program works with a local partner and communities in Kalagala Parish, Wakisi Division, Buikwe District.",
    challenge: "Communities in this peri-urban area face connected development and service-delivery challenges. Community priorities include strengthening livelihoods, improving access to water and sanitation, supporting health and inclusion, and caring for local natural resources. Priorities and project details are developed with residents and local partners.",
    approach: "Our community empowerment work supports locally identified priorities through integrated projects, local capacity strengthening, and collaboration with the local partner organization and public stakeholders. Work is rooted in five communities: Kalagala, Byabuku, Wabusanke, Naluvule, and Kyambogo.",
    imageUrl: "https://nopmxahfiyosfusjbfya.supabase.co/storage/v1/object/public/foscod-media/media/landing-2026-10-30/2175-a28c191c2c29.webp",
    imageAlt: "Community members and participants working beside a spring in Kalagala Parish",
    donation: "Community-led development in Buikwe",
    slug: "buikwe",
    impactPage: "cedp",
    impactType: "cedp",
    impactCta: "Explore community development impact",
  },
} as const;

function getRegion(slug: string) {
  return regions[slug as keyof typeof regions];
}

function regionProjectIds(
  projects: Awaited<ReturnType<typeof getAllProjects>>,
  region: (typeof regions)[keyof typeof regions]
) {
  return new Set(
    projects
      .filter((project) => {
        const location = project.location.toLowerCase();
        const community = (project.community ?? "").toLowerCase();
        if (region.slug === "buikwe") return location.includes("buikwe") || Boolean(community);
        return location.includes(region.name.toLowerCase());
      })
      .flatMap((project) => [project.id, project.slug])
  );
}

export async function generateStaticParams() {
  return Object.keys(regions).map((region) => ({ region }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }) {
  const { region: slug } = await params;
  const region = getRegion(slug);
  return region ? pageMeta(region.title, region.intro) : { title: "Region not found" };
}

export default async function CedpRegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region: slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const [impactPage, projects, stories] = await Promise.all([
    getGeneralImpactPage(region.impactPage),
    getAllProjects(),
    getImpactStories(100),
  ]);
  const projectIds = regionProjectIds(projects, region);
  const featuredImpactCards: GeneralImpactStoryCard[] = region.impactType === "gle"
    ? impactPage?.gleStoryCards ?? []
    : impactPage?.cdStoryCards ?? [];
  const futureImpactCards: GeneralImpactStoryCard[] = stories
    .filter((story) => story.linked_project_id && projectIds.has(story.linked_project_id))
    .map((story) => ({
      title: story.title,
      excerpt: story.quote || story.narrative?.slice(0, 180),
      imageUrl: story.hero_image_url,
      imageAlt: story.community_voice || story.title,
      tone: region.impactType === "gle" ? "water" : "forest",
      href: `/impact/stories/${story.slug}/full`,
      ctaLabel: "Read impact story",
      verifiedOutcome: story.verified_outcome,
    }));
  const impactCards = [...featuredImpactCards];
  for (const card of futureImpactCards) {
    if (!impactCards.some((existing) => existing.title === card.title)) impactCards.push(card);
  }

  const cards: InvolvementCard[] = [
    { title: "Volunteer", body: `Contribute time and skills to locally guided development activities in ${region.name}.`, href: "/programs/global-learning-exchange/volunteer", ctaLabel: "Explore volunteer opportunities", icon: "volunteer" },
    { title: "Intern", body: `Build practical experience with FOSCOD or a local partner through a supervised placement in ${region.name}.`, href: "/programs/global-learning-exchange/internship", ctaLabel: "Explore internships", icon: "volunteer" },
    { title: "Partner with us", body: `Collaborate with FOSCOD and local organizations on community-defined priorities in ${region.name}.`, href: "/partners", ctaLabel: "Discuss a partnership", icon: "partner" },
    { title: "Donate to a project", body: `Enquire about supporting confirmed priorities connected to ${region.name}. FOSCOD will verify the current project scope and giving arrangements.`, href: `/donate?project=${encodeURIComponent(region.donation)}`, ctaLabel: "Donate", icon: "donate" },
  ];

  return (
    <>
      <HeroSlider
        nativeCta
        slides={[{
          eyebrow: `Community Empowerment · ${region.name}`,
          title: region.title,
          intro: region.intro,
          cta: { href: "/opportunities", label: "Explore opportunities" },
          cta2: { href: "/partners", label: "Partner with us" },
          tone: "forest",
        }]}
      />

      <SplitSection
        eyebrow="Local context"
        title={`Community priorities in ${region.name}`}
        imageUrl={region.imageUrl}
        imageAlt={region.imageAlt}
        imageTone={region.impactType === "gle" ? "water" : "forest"}
        surface
      >
        <Prose>
          <p>{region.challenge}</p>
          <p>{region.approach}</p>
        </Prose>
      </SplitSection>

      {slug === "buikwe" && (
        <Section>
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeader
              eyebrow="Our community"
              title="Kalagala Parish's five communities"
              intro="Community engagement and project priorities are developed with people in each of these villages."
              align="center"
            />
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {buikweCommunities.map((community) => (
              <li key={community.slug} className="h-full">
                <ContentCard
                  title={community.name}
                  excerpt={community.intro}
                  href={`/programs/community-empowerment-development/buikwe/${community.slug}`}
                  ctaLabel="Explore community"
                  imageUrl={community.imageUrl}
                  imageAlt={community.imageAlt}
                  tone={community.tone}
                  asLink
                  nativeLink
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section surface={slug === "buikwe"}>
        <SectionHeader
          eyebrow="Impact"
          title={`Stories from ${region.name}`}
          intro={`Read the existing ${region.name} stories and impact evidence from FOSCOD's ${region.impactType === "gle" ? "Global Learning and Education" : "Community Empowerment and Development"} work.`}
        />
        {impactCards.length > 0 ? (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {impactCards.map((card) => (
              <li key={card.title} className="h-full">
                <ContentCard
                  title={card.title}
                  excerpt={card.excerpt || card.verifiedOutcome}
                  href={card.href}
                  ctaLabel={card.ctaLabel || "Read the impact story"}
                  imageUrl={card.imageUrl}
                  imageAlt={card.imageAlt || card.title}
                  tone={card.tone || "forest"}
                  kicker={card.verifiedOutcome}
                  asLink={Boolean(card.href)}
                  nativeLink={Boolean(card.href)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-center text-[var(--muted)]">Impact stories are being prepared for this area.</p>
        )}
        <p className="mt-8 text-center">
          <a className="font-medium text-[var(--accent-700)] hover:underline" href="/impact/stories">
            {region.impactCta} →
          </a>
        </p>
      </Section>

      <HowYouCanGetInvolved
        cards={cards}
        eyebrow="How you can get involved"
        title={`Work with communities in ${region.name}`}
        intro="Choose a practical way to contribute to locally led development."
        surface={slug !== "buikwe"}
      />
    </>
  );
}
