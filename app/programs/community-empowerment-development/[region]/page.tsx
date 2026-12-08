import { notFound } from "next/navigation";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Prose, SplitSection } from "@/components/site/blocks";
import { HowYouCanGetInvolved } from "@/components/home/HowYouCanGetInvolved";
import { Section, SectionHeader } from "@/components/site/Section";
import { ContentCard } from "@/components/ui/ContentCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { pageMeta } from "@/lib/seo";
import { getGeneralImpactPage, type GeneralImpactStoryCard, type InvolvementCard } from "@/lib/content";

const regions = {
  jinja: {
    name: "Jinja",
    title: "Learning with communities in Jinja",
    intro: "The Global Learning and Education program brings learners together with FOSCOD and local partner organizations to contribute to community-led development.",
    challenge: "Communities and local organizations work across interconnected development priorities, while access to skills, resources, and sustained collaboration can be uneven. Our approach starts with local partners: learners join defined activities, receive local guidance, and contribute in ways shaped by community priorities.",
    approach: "Through the Global Learning and Education program, volunteers and interns learn alongside local teams and support work across areas such as education, health, livelihoods, water and sanitation, and environmental sustainability. Placements are coordinated with host organizations and matched to confirmed needs.",
    donation: "Support Global Learning and Education in Jinja",
    slug: "jinja",
    impactPage: "gle",
    impactType: "gle",
    impactCta: "Explore global learning impact",
  },
  buikwe: {
    name: "Buikwe",
    title: "Community empowerment in Buikwe",
    intro: "FOSCOD's Community Empowerment and Development Program works with a local partner and communities in Kgalagalla Parish, Wakisi Division, Buikwe District.",
    challenge: "Communities in this peri-urban area face connected development and service-delivery challenges. Community priorities include strengthening livelihoods, improving access to water and sanitation, supporting health and inclusion, and caring for local natural resources. Priorities and project details are developed with residents and local partners.",
    approach: "Our community empowerment work supports locally identified priorities through integrated projects, local capacity strengthening, and collaboration with the local partner organization and public stakeholders. Work is rooted in five communities: Kgalagalla, Changoko, Nalovule, Ausanke, and Viaroko.",
    donation: "Support community-led development in Buikwe",
    slug: "buikwe",
    impactPage: "cedp",
    impactType: "cedp",
    impactCta: "Explore community development impact",
  },
} as const;

function getRegion(slug: string) {
  return regions[slug as keyof typeof regions];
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

  const impactPage = await getGeneralImpactPage(region.impactPage);
  const impactCards: GeneralImpactStoryCard[] = region.impactType === "gle"
    ? impactPage?.gleStoryCards ?? []
    : impactPage?.cdStoryCards ?? [];

  const cards: InvolvementCard[] = [
    { title: "Volunteer", body: `Contribute time and skills to locally guided development activities in ${region.name}.`, href: "/opportunities?type=volunteer", ctaLabel: "Explore volunteer opportunities", icon: "volunteer" },
    { title: "Intern", body: `Build practical experience with FOSCOD or a local partner through a supervised placement in ${region.name}.`, href: "/opportunities?type=internship", ctaLabel: "Explore internships", icon: "volunteer" },
    { title: "Partner with us", body: `Collaborate with FOSCOD and local organizations on community-defined priorities in ${region.name}.`, href: "/partners", ctaLabel: "Discuss a partnership", icon: "partner" },
    { title: "Donate to a project", body: `Enquire about supporting confirmed priorities connected to ${region.name}. FOSCOD will verify the current project scope and giving arrangements.`, href: `/donate?project=${encodeURIComponent(region.donation)}`, ctaLabel: region.donation, icon: "donate" },
  ];

  return (
    <>
      <HeroSlider slides={[{ eyebrow: `Community Empowerment · ${region.name}`, title: region.title, intro: region.intro, cta: { href: "/opportunities", label: "Explore opportunities" }, cta2: { href: "/partners", label: "Partner with us" }, tone: "forest" }]} />
      <SplitSection eyebrow="Local context" title={`Community priorities in ${region.name}`} surface>
        <Prose><p>{region.challenge}</p><p className="mt-4">{region.approach}</p></Prose>
      </SplitSection>
      {slug === "buikwe" && <Section>
        <div className="mx-auto max-w-2xl text-center"><Eyebrow>Our community</Eyebrow><h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Kgalagalla Parish's five communities</h2><p className="mt-4 text-lg text-[var(--ink-soft)]">Community engagement and project priorities are developed with people in each of these communities.</p></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{["Kgalagalla", "Changoko", "Nalovule", "Ausanke", "Viaroko"].map((name) => <ContentCard key={name} title={name} excerpt="Part of FOSCOD's community empowerment focus in Kgalagalla Parish." href={`/opportunities?project=${encodeURIComponent(name)}`} ctaLabel="Explore opportunities" tone="water" />)}</div>
      </Section>}
      <Section surface={slug === "buikwe"}>
        <SectionHeader eyebrow="Impact" title={`Stories from ${region.name}`} intro={`Read the existing ${region.name} stories and impact evidence from FOSCOD's ${region.impactType === "gle" ? "Global Learning and Education" : "Community Empowerment and Development"} work.`} />
        {impactCards.length > 0 ? <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{impactCards.map((card) => <li key={card.title} className="h-full"><ContentCard title={card.title} excerpt={card.excerpt || card.verifiedOutcome} href={card.href} ctaLabel={card.ctaLabel || "Read the impact story"} imageUrl={card.imageUrl} imageAlt={card.imageAlt || card.title} tone={card.tone || "forest"} kicker={card.verifiedOutcome} asLink={Boolean(card.href)} /></li>)}</ul> : <p className="mt-8 text-center text-[var(--muted)]">Impact stories are being prepared for this area.</p>}
        <p className="mt-8 text-center"><a className="font-medium text-[var(--accent-700)] hover:underline" href={`/impact/general/${region.impactPage}`}>{region.impactCta} →</a></p>
      </Section>
      <HowYouCanGetInvolved cards={cards} eyebrow="How you can get involved" title={`Work with communities in ${region.name}`} intro="Choose a practical way to contribute to locally led development." surface={slug !== "buikwe"} />
    </>
  );
}
