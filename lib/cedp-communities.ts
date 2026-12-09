export type CedpCommunity = {
  slug: string;
  name: string;
  intro: string;
  imageUrl: string;
  imageAlt: string;
  tone: "earth" | "water" | "forest";
};

const media = "https://nopmxahfiyosfusjbfya.supabase.co/storage/v1/object/public/foscod-media/media/landing-2026-10-30";

export const buikweCommunities: CedpCommunity[] = [
  {
    slug: "kalagala",
    name: "Kalagala",
    intro: "Greening Kalagala is a community tree-planting initiative in this parish, alongside other priorities identified with residents and local partners.",
    imageUrl: `${media}/2147-300e6ceb3804.webp`,
    imageAlt: "Participants and community members working together at a spring site in Kalagala Parish",
    tone: "forest",
  },
  {
    slug: "byabuku",
    name: "Byabuku",
    intro: "One of the five communities in Kalagala Parish where FOSCOD works with residents and local partners to identify development priorities.",
    imageUrl: `${media}/2677-60939ff58fe5.webp`,
    imageAlt: "Community members sharing an outdoor discussion during FOSCOD field work",
    tone: "water",
  },
  {
    slug: "wabusanke",
    name: "Wabusanke",
    intro: "Community priorities in Wabusanke are developed with residents and local partners as part of FOSCOD's work across Kalagala Parish.",
    imageUrl: `${media}/2531-ea93ad73a687.webp`,
    imageAlt: "Community members taking part in an outdoor group discussion",
    tone: "earth",
  },
  {
    slug: "naluvule",
    name: "Naluvule",
    intro: "FOSCOD project records include water-spring protection and a solar-powered water system in Naluvule.",
    imageUrl: `${media}/167-f5193c417cab.webp`,
    imageAlt: "A protected spring with a water collection outlet",
    tone: "water",
  },
  {
    slug: "kyambogo",
    name: "Kyambogo",
    intro: "FOSCOD's field media documents the Kyambogo community energy hub. Community priorities continue to guide work in the parish.",
    imageUrl: `${media}/527-c0cef25d45b6.webp`,
    imageAlt: "The Kyambogo community energy hub",
    tone: "forest",
  },
];

export function getBuikweCommunity(slug: string) {
  return buikweCommunities.find((community) => community.slug === slug);
}
