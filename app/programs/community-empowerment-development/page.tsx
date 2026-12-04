import { HeroSlider } from "@/components/site/HeroSlider";
import { Prose, CTABand, CardsCarousel, type GridCard } from "@/components/site/blocks";
import { ImpactCarouselLoop } from "@/components/site/ImpactCarouselLoop";
import { Section, SectionHeader } from "@/components/site/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContentCard } from "@/components/ui/ContentCard";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { HowYouCanGetInvolved } from "@/components/home/HowYouCanGetInvolved";
import { pageMeta } from "@/lib/seo";
import { getCedpAreasOfFocus, getCedpImpactCards, getCedpHeroSlides, getCedpAccomplishments, getGeneralImpactPage, type CedpAccomplishment, type InvolvementCard, type ProjectImpactCard } from "@/lib/content";

export const metadata = pageMeta(
  "Community Empowerment and Development Program (CEDP)",
  "FOSCOD works with communities and local partners in Jinja and Buikwe through community empowerment and global learning programs."
);

const workRegions = [
  { name: "Jinja", detail: "Global Learning and Education partnerships connect learners with locally led work across community development themes.", href: "/programs/community-empowerment-development/jinja", impactSlug: "gle", imageAlt: "Global learning and education stories from Jinja" },
  { name: "Buikwe", detail: "Community Empowerment and Development works with our local partner in Kgalagalla Parish's five communities.", href: "/programs/community-empowerment-development/buikwe", impactSlug: "cedp", imageAlt: "Community-led development impact stories from Buikwe" },
];

const getInvolvedCards: InvolvementCard[] = [
  { title: "Volunteer", body: "Contribute your time and skills to community-led development with local supervision.", href: "/opportunities?type=volunteer", ctaLabel: "Explore volunteer opportunities", icon: "volunteer" },
  { title: "Intern", body: "Build practical experience through a supervised placement connected to a community priority.", href: "/opportunities?type=internship", ctaLabel: "Explore internships", icon: "volunteer" },
  { title: "Partner with us", body: "Work with FOSCOD and local partners on community-defined development priorities.", href: "/partners", ctaLabel: "Discuss a partnership", icon: "partner" },
  { title: "Donate to a project", body: "Enquire about supporting a current CEDP project. FOSCOD will confirm its scope and approved giving route.", href: "/donate?project=Community%20Empowerment%20and%20Development", ctaLabel: "Support a CEDP project", icon: "donate" },
];

const impactStoryByProject: Record<string, string> = {
  "renewable-energy": "biochar-from-water-hyacinth",
  wash: "water-is-life-lubani",
  "greening-kalagala": "greening-kalagala-regeneration",
  "sustainable-livelihood-green-enterprises": "solar-powered-salon-naluvule",
};

const fullImpactStorySlugs = new Set([
  "solar-powered-salon-naluvule",
  "water-is-life-lubani",
]);

function impactStoryHref(slug: string): string {
  return `/impact/stories/${slug}${fullImpactStorySlugs.has(slug) ? "/full" : ""}`;
}

function accomplishmentTone(areaSlug: string | null): "earth" | "water" | "forest" {
  if (areaSlug === "clean-energy-climate-resilience") return "earth";
  if (areaSlug === "water-sanitation-community-health") return "water";
  return "forest";
}

function completionLabel(a: CedpAccomplishment): string {
  if (!a.period) return "";
  if (a.kind === "output") return `Completed ${a.period}`;
  return a.period;
}

export default async function CedpPage() {
  const [heroSlides, areasOfFocus, impactCards, accomplishments, jinjaImpact, buikweImpact] =
    await Promise.all([
      getCedpHeroSlides(),
      getCedpAreasOfFocus(),
      getCedpImpactCards(),
      getCedpAccomplishments(),
      getGeneralImpactPage("gle"),
      getGeneralImpactPage("cedp"),
    ]);

  const delivered = accomplishments.filter((a) => a.kind === "output");
  const continuing = accomplishments.filter((a) => a.kind === "continuing");

  // Delivered projects lead, followed by work still continuing.
  const projectCards: GridCard[] = [...delivered, ...continuing].map((a) => ({
    title: a.title,
    excerpt: a.description,
    imageUrl: a.imageUrl ?? undefined,
    imageAlt: a.imageAlt ?? a.title,
    tone: accomplishmentTone(a.areaSlug),
    meta: completionLabel(a),
  }));

  const impactCarouselCards: ProjectImpactCard[] = impactCards.map((card) => {
    const storySlug = card.storySlug || impactStoryByProject[card.projectSlug || ""];
    return {
      title: card.title,
      excerpt: card.excerpt,
      imageUrl: card.imageUrl,
      imageAlt: card.imageAlt,
      verifiedOutcome: card.verifiedOutcome,
      href: storySlug ? impactStoryHref(storySlug) : "/impact/stories?program=CEDP",
      ctaLabel: "Read more",
    };
  });

  return (
    <>
      {/* 1. Hero (kept as-is) */}
      <HeroSlider slides={heroSlides} />

      {/* 2. Model — teal/mint brand surface */}
      <section className="bg-[var(--surface-2)] py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>The model</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">
              An integrated development approach anchored in place
            </h2>
          </div>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <div>
              <PhotoSlot
                tone="earth"
                ratio="4/3"
                imageUrl="/images/cedp/model.jpg"
                alt="Integrated community development in Kalagala Parish"
                caption="Integrated community development in Kalagala Parish"
                className="shadow-[var(--shadow-md)]"
              />
            </div>
            <Prose>
              <p>
                CEDP is FOSCOD&apos;s place-based development program that supports underserved communities to identify their priorities, strengthen local capacities and lead collaborative solutions to development challenges.
              </p>
              <p>
                Grounded in ethical community engagement, local leadership and environmental sustainability, the program promotes lasting improvements in community well-being and livelihoods through <strong>three integrated focus areas</strong>. In Buikwe, FOSCOD and its local partner work with communities in Kgalagalla Parish; in Jinja, the Global Learning and Education program connects learners with locally led development initiatives.
              </p>
            </Prose>
          </div>
        </div>
      </section>

      {/* 3. Areas of focus — white */}
      <Section>
        <SectionHeader
          eyebrow="Areas of focus"
          title="Lasting change rarely fits into one sector"
          intro="Energy affects health and enterprise. Water affects time, dignity, and livelihoods. Inclusion affects whose priorities shape every decision. CEDP keeps those connections visible while each area of focus has its own outcomes and evidence."
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areasOfFocus.map((card) => (
            <div key={card.title} className="group h-full">
              <ContentCard
                title={card.title}
                excerpt={card.description}
                href={card.ctaHref}
                ctaLabel={card.ctaLabel}
                imageRatio="16/9"
                tone={card.tone ?? "forest"}
                imageUrl={card.imageUrl}
                imageAlt={card.imageAlt}
                tag={card.tag}
                asLink={Boolean(card.ctaHref)}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Evidence — delivered & continuing projects as a one-row looping slider */}
      <CardsCarousel
        bg="bg-[var(--surface-2)]"
        eyebrow="Evidence"
        title="What communities have achieved with FOSCOD's support"
        intro="Reported accomplishments in Kalagala Parish, 2022 – October 2026. Delivered projects are shown first, followed by work still continuing. Source: FOSCOD contribution to the Wakisi Division budget conference, submitted by the Executive Director, November 2026."
        items={projectCards}
      />

      {/* 5. Geography — its own section, pale mint */}
      <section className="bg-[var(--surface-2)] py-16 md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Geography</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Working alongside communities in Jinja and Buikwe</h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">
              Our locally led Community Empowerment and Development work and Global Learning and Education partnerships respond to priorities identified with communities and local organizations.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {workRegions.map((region) => {
              const storyCards = region.impactSlug === "gle" ? jinjaImpact?.gleStoryCards : buikweImpact?.cdStoryCards;
              return <ContentCard key={region.name} title={region.name} excerpt={region.detail} href={region.href} ctaLabel={`Explore work in ${region.name}`} tone="forest" imageUrl={storyCards?.find((story) => story.imageUrl)?.imageUrl} imageAlt={region.imageAlt} asLink />;
            })}
          </div>
        </div>
      </section>

      {/* 6. CEDP Impact — white, one-row, touch-friendly looping carousel */}
      <ImpactCarouselLoop
        surface
        eyebrow="CEDP impact"
        title="Impact cards from community-led work"
        intro="Verified outcomes from projects across clean energy, water, and livelihoods — each reflecting the priorities communities set for themselves."
        items={impactCarouselCards}
      />

      <HowYouCanGetInvolved
        cards={getInvolvedCards}
        eyebrow="How you can get involved"
        title="Support community-led development"
        intro="Volunteer, learn through an internship, partner with local organizations, or support a CEDP project."
        surface
      />

      {/* 7. Support community-led development — teal/mint brand surface */}
      <section className="bg-[var(--surface-2)]">
        <CTABand
          title="Support community-led development"
          body="Partner on a flagship project, fund priority work, or join as an intern or volunteer."
          actions={[
            { href: "/partners", label: "Partner with us" },
            { href: "/donate", label: "Donate to a project", variant: "secondary" },
            { href: "/opportunities", label: "Explore projects", variant: "ghost" },
          ]}
          tightBottom
        />
      </section>
    </>
  );
}
