import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContentCard } from "@/components/ui/ContentCard";
import type { InvolvementCard } from "@/lib/content";

/** Canonical pathway cards. CMS rows duplicate each card with image and icon
 *  variants (and titles vary: "Donate to a cause" vs "Donate to our project"),
 *  so incoming cards are reduced to exactly these three, icon-based, no image. */
const canonicalCards: { match: RegExp; icon: string }[] = [
  { match: /^volunteer/i, icon: "volunteer" },
  { match: /^intern/i, icon: "volunteer" },
  { match: /^partner/i, icon: "partner" },
  { match: /^donate/i, icon: "donate" },
];

function normalizeCards(cards: InvolvementCard[]): InvolvementCard[] {
  return canonicalCards
    .map(({ match, icon }): InvolvementCard | null => {
      const matches = cards.filter((c) => match.test(c.title));
      const card = matches.find((c) => c.icon && !c.imageUrl) ?? matches[0];
      if (card) {
        if (match.source === "^volunteer") {
          return { ...card, href: "/programs/global-learning-exchange/volunteer", ctaLabel: "Explore volunteer opportunities", icon, imageUrl: undefined, imageAlt: undefined };
        }
        if (match.source === "^intern") {
          return { ...card, href: "/programs/global-learning-exchange/internship", ctaLabel: "Explore internships", icon, imageUrl: undefined, imageAlt: undefined };
        }
        if (match.source === "^donate") {
          return { ...card, ctaLabel: "Donate", icon, imageUrl: undefined, imageAlt: undefined };
        }
        return { ...card, icon, imageUrl: undefined, imageAlt: undefined };
      }
      if (match.source === "^intern") return {
        title: "Intern",
        body: "Build practical experience through a supervised placement matched to a community-defined priority.",
        href: "/programs/global-learning-exchange/internship",
        ctaLabel: "Explore internships",
        icon,
      };
      return null;
    })
    .filter((c): c is InvolvementCard => c !== null);
}

/** HowYouCanGetInvolved — three pathway cards after the homepage programs section.
 *  Replaces the former Featured Projects carousel.
 *  Cards share a four-column desktop row and stack responsively on smaller screens. */
export function HowYouCanGetInvolved({
  cards,
  eyebrow = "How you can get involved",
  title = "Your pathway into the work",
  intro,
  surface = false,
  compact = false,
}: {
  cards: InvolvementCard[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  surface?: boolean;
  compact?: boolean;
}) {
  const normalized = normalizeCards(cards);
  return (
    <section className={`${compact ? "py-10 md:py-14" : "py-14 md:py-20"} ${surface ? "bg-[var(--surface-2)]" : ""}`}>
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">{intro}</p>}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {normalized.map((card, i) => (
            <div key={card.title} className="group h-full">
              <ContentCard
                title={card.title}
                excerpt={card.body}
                href={card.href}
                ctaLabel={card.ctaLabel}
                imageRatio="16/9"
                tone={card.tone ?? (["earth", "water", "forest"] as const)[i % 3]}
                imageUrl={card.imageUrl}
                imageAlt={card.imageAlt}
                icon={card.icon}
                asLink={Boolean(card.href)}
                nativeLink
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
