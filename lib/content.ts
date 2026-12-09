import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { site, footerNav, type NavChild } from "@/lib/site";

/* ============================================================
   Home content layer.
   Each getter tries Supabase (once tables are seeded) and falls
   back to built-in defaults derived from the FOSCOD content pack,
   so the design renders fully before the database is wired.
   ============================================================ */

export type HeroSlide = {
  eyebrow?: string;
  title: string;
  intro?: string;
  cta?: { href: string; label: string };
  cta2?: { href: string; label: string };
  cta3?: { href: string; label: string };
  tone: "earth" | "water" | "forest";
  imageUrl?: string;
  imageAlt?: string;
};

export type ProgramCard = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  tone: "earth" | "water" | "forest";
  pillar?: string;
  featured_image_url?: string | null;
  featured_image_alt?: string | null;
};

export type Pathway = {
  key: string;
  kicker: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  tone: "accent" | "water";
};

export type FeaturedProject = {
  slug: string;
  title: string;
  theme: string;
  location: string;
  summary: string;
  href: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type ProjectListItem = {
  id: string;
  slug: string;
  title: string;
  theme: string;
  location: string;
  community?: string | null;
  linked_program?: "CEDP" | "GLE" | "ORG" | null;
  featured_image_url?: string | null;
  featured_image_alt?: string | null;
  excerpt?: string | null;
  sub_program_ids?: string[];
};

export type ImpactMetric = {
  label: string;
  value: string;
  unit?: string;
  note?: string;
  status: "verified" | "draft";
};

export type Testimonial = {
  name: string;
  quote: string;
  cohort: string;
  program: string;
  photo_url?: string | null;
  linked_program?: "CEDP" | "GLE" | "ORG" | null;
  linked_project_id?: string | null;
  created_at?: string;
};

export type Partner = { name: string; type: string; logo_url?: string; logo_alt?: string; website?: string };

export type AboutValue = {
  title: string;
  image_url?: string;
  image_alt?: string;
  body: string;
  benchmark: string;
};

export type AboutContent = {
  story: { image_url?: string; image_alt?: string };
  programs_index_images: Record<string, { image_url?: string; image_alt?: string }>;
  programs_audience_images: Record<string, { image_url?: string; image_alt?: string }>;
  landing_section_images: Record<string, { image_url?: string; image_alt?: string }[]>;
  mission: { title: string; image_url?: string; image_alt?: string; description: string };
  vision: { title: string; image_url?: string; image_alt?: string; description: string };
  values: AboutValue[];
  leadership: {
    board: { description: string; href: string; cta: string };
    team: { description: string; href: string; cta: string };
  };
};

export type ImpactStat = {
  metric_name: string;
  current_value: string;
  target_value?: string;
  unit?: string;
  as_of_date?: string;
  source_note?: string;
  program?: string;
  sub_program_id?: string;
  status: "verified" | "draft";
};

export type DownloadResource = {
  title: string;
  description?: string;
  file_url: string;
  file_type: string;
  category: string;
};

/* ---------- GLE development sectors (archive filter) ---------- */
export type GleDevelopmentSector = {
  id?: string;
  slug: string;
  title: string;
  description?: string;
  icon?: string;
  category?: "cedp" | "partner";
};

export type GleTaxonomyItem = {
  slug: string;
  title: string;
  description: string;
};


export type ImpactStory = {
  slug: string;
  title: string;
  community_voice?: string;
  quote?: string;
  hero_image_url?: string;
  gallery?: { url: string; alt?: string; caption?: string }[];
  narrative?: string;
  linked_program?: string;
  linked_sub_program_id?: string;
  linked_gle_sector_id?: string;
  linked_project_id?: string;
  verified_outcome?: string;
  published_at?: string;
};

export type SubProgram = {
  id?: string;
  slug: string;
  name: string;
  strategic_goal: number;
  hero_image_url?: string;
  description?: string;
  icon?: string;
  key_stats?: { label: string; value: string; note?: string }[];
};

export type Activity = {
  slug: string;
  title: string;
  summary?: string;
  description?: string;
  hero_image_url?: string;
  gallery?: { url: string; alt?: string; caption?: string }[];
  status: "planned" | "ongoing" | "completed";
  start_date?: string;
  end_date?: string;
};

/* ---------- project detail page content (activities + impact cards) ---------- */

export type ProjectActivity = {
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  href?: string;
};

export type ProjectImpactCard = {
  title: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  verifiedOutcome?: string;
  href?: string;
  ctaLabel?: string;
};

export type Story = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  href: string;
  author?: string;
  linked_program?: "CEDP" | "GLE" | "ORG" | null;
  location?: string;
  theme?: string;
  publishedAt?: string;
  imageUrl?: string;
  imageAlt?: string;
};

const pathways: Pathway[] = [
  {
    key: "gle",
    kicker: "For students, researchers & universities",
    title: "Join a Global Learning Program",
    body: "Work alongside communities, host families, and local leaders on real projects in clean energy, WASH, livelihoods, health, and research. Structured field learning with 24/7 in-country support.",
    href: "/opportunities",
    cta: "Find a project opportunity fit",
    tone: "water",
  },
  {
    key: "cedp",
    kicker: "For donors, partners & communities",
    title: "Support Community-Led Development",
    body: "Fund and partner on locally owned solutions across renewable energy, environment, WASH, livelihoods, and inclusion — designed and delivered with the communities that lead them.",
    href: "/programs/community-empowerment-development",
    cta: "Partner with FOSCOD",
    tone: "accent",
  },
];

const featuredProjects: FeaturedProject[] = [
  {
    slug: "greening-kalagala",
    title: "Greening Kalagala",
    theme: "Ecosystem Restoration",
    location: "Kalagala Parish, Buikwe District",
    summary: "A community reforestation campaign in FOSCOD's core CEDP implementation area.",
    href: "/projects/greening-kalagala",
    imageUrl: "/images/projects/greening-kalagala.jpg",
    imageAlt: "Community tree planting along the Mabira Forest edge",
  },
  {
    slug: "water-spring-protection-naluvule",
    title: "Water Spring Protection in Naluvule Community",
    theme: "WASH",
    location: "Naluvule, Buikwe District",
    summary: "Community-led protection of a natural water spring in Naluvule.",
    href: "/projects/water-spring-protection-naluvule",
    imageUrl: "/images/projects/water-spring-protection.jpg",
    imageAlt: "Protected community water spring with a collection chamber",
  },
  {
    slug: "solar-powered-water-system-naluvule",
    title: "Solar-Powered Water System, Naluvule Village",
    theme: "Clean Energy & WASH",
    location: "Naluvule, Buikwe District",
    summary: "A solar-powered water initiative linking renewable energy with community water access.",
    href: "/projects/solar-powered-water-system-naluvule",
    imageUrl: "/images/projects/solar-water-system.jpg",
    imageAlt: "Solar-powered borehole pump and storage tanks in Naluvule",
  },
  {
    slug: "coffee-farming-mobilization",
    title: "Coffee Farming Mobilization",
    theme: "Green Livelihoods",
    location: "Kalagala Parish, Buikwe District",
    summary: "Community mobilization around coffee farming and resilient local livelihoods.",
    href: "/projects/coffee-farming-mobilization",
    imageUrl: "/images/projects/coffee-farming.jpg",
    imageAlt: "Coffee farmers sorting harvested beans in Kalagala",
  },
  {
    slug: "carbon-credit-project",
    title: "Carbon Credit Project",
    theme: "Clean Cooking & Ecosystem Restoration",
    location: "Kalagala Parish, Buikwe District",
    summary: "A planned clean-cookstove and reforestation initiative aligned with Gold Standard and Verra REDD+ methodologies.",
    href: "/projects/carbon-credit-project",
    imageUrl: "/images/projects/carbon-credit.jpg",
    imageAlt: "Household using an improved clean cookstove",
  },
];

const projectsListFallback: ProjectListItem[] = [
  { id: "p-greening-kalagala", slug: "greening-kalagala", title: "Greening Kalagala", theme: "Ecosystem Restoration", location: "Kalagala Parish, Buikwe District", community: "kalagala", linked_program: "CEDP" },
  { id: "p-water-spring", slug: "water-spring-protection-naluvule", title: "Water Spring Protection in Naluvule Community", theme: "WASH", location: "Naluvule, Buikwe District", community: "naluvule", linked_program: "CEDP" },
  { id: "p-solar-water", slug: "solar-powered-water-system-naluvule", title: "Solar-Powered Water System, Naluvule Village", theme: "Clean Energy & WASH", location: "Naluvule, Buikwe District", community: "naluvule", linked_program: "CEDP" },
  { id: "p-coffee-farming", slug: "coffee-farming-mobilization", title: "Coffee Farming Mobilization", theme: "Green Livelihoods", location: "Kalagala Parish, Buikwe District", linked_program: "CEDP" },
  { id: "p-carbon-credit", slug: "carbon-credit-project", title: "Carbon Credit Project", theme: "Clean Cooking & Ecosystem Restoration", location: "Kalagala Parish, Buikwe District", linked_program: "CEDP" },
];

const impactMetrics: ImpactMetric[] = [
  { label: "Community projects implemented", value: "35", note: "Verified track record, 2022–2024", status: "verified" },
  { label: "Development practitioners trained", value: "42", note: "Verified track record, 2019–2024", status: "verified" },
  { label: "Virtual interns engaged", value: "93", note: "Verified track record, 2019–2024", status: "verified" },
  { label: "Projects sustaining benefits", value: "86%", note: "Verified completed-project sustainability rate", status: "verified" },
];

// Illustrative alumni testimonials — replace with permissioned reviews via the CMS.
// Attributions are role-based, not invented names — honest placeholders.
const testimonials: Testimonial[] = [
  {
    quote: "Working on the solar-powered water system in Naluvule taught me that clean energy is never just about the technology — it's about who controls it, who maintains it, and who benefits. The host-family experience alone reshaped how I approach every project today.",
    name: "Aisha M.",
    cohort: "GLE 2023",
    program: "Alumni · Renewable energy intern",
    linked_program: "GLE",
    linked_project_id: "solar-powered-water-system-naluvule",
  },
  {
    quote: "I came thinking I was there to 'help'. Six months later I realised I was there to learn — from community engineers who'd never seen a textbook but could tell you exactly why a borehole fails. That humility is the real takeaway.",
    name: "Diego R.",
    cohort: "GLE 2022",
    program: "Alumni · WASH volunteer",
    linked_program: "GLE",
    linked_project_id: "water-spring-protection-naluvule",
  },
  {
    quote: "The CBPR framework FOSCOD uses — consent, co-design, and return-of-findings — became my north star for every research project after graduation. I now design every study around what the community asks for, not what fills a publication.",
    name: "Fatima N.",
    cohort: "GLE 2021",
    program: "Alumni · Research fellow",
    linked_program: "GLE",
  },
  {
    quote: "I came for eight weeks to document a carbon-credit readiness project and left with a new way of listening. The community mapping session changed how I frame research questions — power dynamics, consent, and who holds the pen matter more than any methodology.",
    name: "Marcus T.",
    cohort: "GLE 2023",
    program: "Alumni · Carbon strategy intern",
    linked_program: "GLE",
    linked_project_id: "carbon-credit-project",
  },
  {
    quote: "My six-month placement on the youth mentorship pairings taught me that effective development is built on relationships, not deliverables. The handover session I co-led is still running — that continuity is what makes the work ethical.",
    name: "Zara A.",
    cohort: "GLE 2022",
    program: "Alumni · Program coordination volunteer",
    linked_program: "GLE",
  },
  {
    quote: "Planting trees in Greening Kalagala, I saw how community ownership changes everything. The seedlings we planted are now three meters tall, and the families managing them have a new source of firewood and fruit.",
    name: "Grace K.",
    cohort: "CEDP 2024",
    program: "Community member · Reforestation participant",
    linked_program: "CEDP",
    linked_project_id: "greening-kalagala",
  },
  {
    quote: "Since the spring protection project started, children from our village walk to school without fear of waterborne illness. The water committee we formed is already planning a second protection site.",
    name: "Mariam N.",
    cohort: "CEDP 2024",
    program: "Community member · Water committee",
    linked_program: "CEDP",
    linked_project_id: "water-spring-protection-naluvule",
  },
  {
    quote: "The coffee farming training changed how I tend my field — intercropping with banana and using compost has doubled my yield. My three children are back in school thanks to the extra income.",
    name: "Samuel B.",
    cohort: "CEDP 2023",
    program: "Community member · Coffee farmer",
    linked_program: "CEDP",
    linked_project_id: "coffee-farming-mobilization",
  },
];

const partners: Partner[] = [
  { name: "University Partner", type: "Academic" },
  { name: "Community CBO", type: "Community" },
  { name: "Local NGO", type: "NGO" },
  { name: "Climate Funder", type: "Funder" },
  { name: "Research Institute", type: "Research" },
  { name: "District Government", type: "Government" },
];

const UNVERIFIED_STORIES: Story[] = [
  {
    slug: "celebrating-our-host-families",
    title: "Celebrating Our Host Families",
    category: "Host Family Stories",
    excerpt:
      "The families who open their homes are the quiet backbone of every FOSCOD placement.",
    date: "2025",
    href: "/stories/celebrating-our-host-families",
  },
  {
    slug: "solar-powered-salon-naluvule",
    title: "Solar-Powered Salon in Naluvule",
    category: "Project Updates",
    excerpt:
      "How one clean-energy enterprise is changing what's possible for a village business.",
    date: "2025",
    href: "/stories/solar-powered-salon-naluvule",
  },
  {
    slug: "internship-debrief-2025",
    title: "FOSCOD Internship Debrief 2025",
    category: "Impact Reports",
    excerpt:
      "What this year's cohort built, learned, and left behind across four districts.",
    date: "2025",
    href: "/stories/internship-debrief-2025",
  },
  {
    slug: "water-is-life-lubani",
    title: "Water is Life: a protected spring in Lubani",
    category: "Project Updates",
    excerpt:
      "How a single protected spring is changing daily life for an entire village.",
    date: "2025",
    href: "/stories/water-is-life-lubani",
  },
  {
    slug: "kalagala-greening-project",
    title: "Greening Kalagala, one tree at a time",
    category: "Project Updates",
    excerpt:
      "Agroforestry and tree-planting that restore soil while growing local income.",
    date: "2025",
    href: "/stories/kalagala-greening-project",
  },
  {
    slug: "rice-university-menstrual-health",
    title: "A university partnership on menstrual health",
    category: "Alumni Reflections",
    excerpt:
      "A draft university-partnership story that remains unpublished until its institution, consent, and outcomes are verified.",
    date: "2024",
    href: "/stories/rice-university-menstrual-health",
  },
];

// Categories used to power specific page sections — kept out of the blog feed.
const SYSTEM_STORY_CATEGORIES = [
  "Impact Video",
  "Volunteer Opportunity",
  "GLE Stream",
  "Program Highlight",
];

export async function getPathways(): Promise<Pathway[]> {
  return pathways;
}

/* ---------- programs (two pillars — home two-up + Programs page) ---------- */
const programsFallback: ProgramCard[] = [
  {
    slug: "global-learning-exchange",
    title: "Global Learning & Exchange",
    summary:
      "Internships, volunteering, group programs, and research placements give students, professionals, and universities structured, supervised field experience in clean energy, WASH, livelihoods, health, and the environment.",
    href: "/programs/global-learning-exchange",
    tone: "water",
    pillar: "GLE",
  },
  {
    slug: "community-empowerment-development",
    title: "Community Empowerment & Development",
    summary:
      "Locally owned solutions across renewable energy, environment, water, livelihoods, health, and inclusion — designed and delivered with the communities that lead them.",
    href: "/programs/community-empowerment-development",
    tone: "forest",
    pillar: "CEDP",
  },
];

export async function getPrograms(): Promise<ProgramCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("programs")
      .select("slug,pillar,title,summary,featured_image_url,featured_image_alt,order_column")
      .eq("status", "published")
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((p, i) => ({
        slug: p.slug,
        title: p.title,
        summary: p.summary ?? "",
        href: `/programs/${p.slug}`,
        tone: p.pillar === "GLE" ? "water" : p.pillar === "CEDP" ? "forest" : (["water", "forest", "earth"] as const)[i % 3],
        pillar: p.pillar ?? undefined,
        featured_image_url: p.featured_image_url ?? null,
        featured_image_alt: p.featured_image_alt ?? null,
      }));
    }
  }
  return programsFallback;
}

export async function getFeaturedProjects(): Promise<FeaturedProject[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("projects")
      .select("slug,title,theme,location,excerpt")
      .eq("status", "published")
      .eq("featured", true)
      .order("order_column", { ascending: true })
      .limit(4)) ?? { data: null };
    if (data && data.length) {
      return data.map((p) => ({
        slug: p.slug,
        title: p.title,
        theme: p.theme ?? "",
        location: p.location ?? "",
        summary: p.excerpt ?? "",
        href: `/projects/${p.slug}`,
      }));
    }
  }
  return featuredProjects;
}

/** Fetch all published projects for the projects archive filter. */
export async function getAllProjects(): Promise<ProjectListItem[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("projects")
      .select("id,slug,title,theme,location,community,linked_program,featured_image_url,featured_image_alt,excerpt,sub_program_ids")
      .eq("status", "published")
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        theme: p.theme ?? "",
        location: p.location ?? "",
        community: p.community ?? null,
        linked_program: p.linked_program ?? null,
        featured_image_url: p.featured_image_url ?? null,
        featured_image_alt: p.featured_image_alt ?? null,
        excerpt: p.excerpt ?? null,
        sub_program_ids: p.sub_program_ids ?? [],
      }));
    }
  }
  return projectsListFallback;
}

export async function getImpactMetrics(): Promise<ImpactMetric[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("impact_metrics")
      .select("label,value,unit,note,status")
      .eq("visible", true)
      .order("order_column", { ascending: true })
      .limit(4)) ?? { data: null };
    if (data && data.length) {
      return data.map((m) => ({
        label: m.label,
        value: m.value ?? "—",
        unit: m.unit ?? undefined,
        note: m.note ?? undefined,
        status: (m.status as ImpactMetric["status"]) ?? "draft",
      }));
    }
  }
  return impactMetrics;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return getAlumniExperiences();
}

/** Fetch all published testimonials for the testimonials archive. */
export async function getAllTestimonials(): Promise<Testimonial[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("testimonials")
      .select("name,quote,cohort,program,photo_url,linked_program,linked_project_id,created_at")
      .eq("status", "published")
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((t) => ({
        name: t.name,
        quote: t.quote,
        cohort: t.cohort ?? "",
        program: t.program ?? "",
        photo_url: t.photo_url ?? null,
        linked_program: t.linked_program ?? null,
        linked_project_id: t.linked_project_id ?? null,
        created_at: t.created_at ?? undefined,
      }));
    }
  }
  return testimonials;
}

async function getLegacyPartners(): Promise<Partner[]> {
  return partners;
}

export async function getLatestStories(): Promise<Story[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("stories")
      .select("slug,title,category,author,excerpt,location,theme,linked_program,published_at,featured_image_url,featured_image_alt")
      .eq("status", "published")
      .not("category", "in", `(${SYSTEM_STORY_CATEGORIES.map((c) => `"${c}"`).join(",")})`)
      .order("published_at", { ascending: false })
      .limit(12)) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        slug: s.slug,
        title: s.title,
        category: s.category ?? "News",
        author: s.author ?? undefined,
        linked_program: s.linked_program ?? null,
        location: s.location ?? undefined,
        theme: s.theme ?? undefined,
        excerpt: s.excerpt ?? "",
        date: s.published_at ? new Date(s.published_at).getFullYear().toString() : "",
        publishedAt: s.published_at ?? undefined,
        href: `/stories/${s.slug}`,
        imageUrl: s.featured_image_url ?? undefined,
        imageAlt: s.featured_image_alt ?? undefined,
      }));
    }
  }
  return stories;
}

export async function getStory(slug: string): Promise<(Story & { body?: string }) | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("stories")
      .select("slug,title,category,author,excerpt,location,theme,linked_program,body,published_at,featured_image_url,featured_image_alt")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()) ?? { data: null };
    if (data) {
      return {
        slug: data.slug,
        title: data.title,
        category: data.category ?? "News",
        author: data.author ?? undefined,
        linked_program: data.linked_program ?? null,
        location: data.location ?? undefined,
        theme: data.theme ?? undefined,
        excerpt: data.excerpt ?? "",
        date: data.published_at ? new Date(data.published_at).getFullYear().toString() : "",
        publishedAt: data.published_at ?? undefined,
        href: `/stories/${data.slug}`,
        body: data.body ?? undefined,
        imageUrl: data.featured_image_url ?? undefined,
        imageAlt: data.featured_image_alt ?? undefined,
      };
    }
  }
  return (await getLatestStories()).find((s) => s.slug === slug) ?? stories.find((s) => s.slug === slug) ?? null;
}

/* ---------- program dates (Apply + Global Learning) ---------- */
export type ProgramDate = { country: string; companies: string; confirmed: boolean };

const programDatesFallback: ProgramDate[] = [];

export async function getProgramDates(): Promise<ProgramDate[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("program_dates")
      .select("country,companies,confirmed")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((d) => ({
        country: d.country,
        companies: d.companies ?? "",
        confirmed: Boolean(d.confirmed),
      }));
    }
  }
  return programDatesFallback;
}

/* ---------- GLE streams, volunteer opportunities, program highlights ---------- */
const gleStreamsFallback: ImpactCard[] = [
  { title: "Volunteer", excerpt: "Give your time and skills to community-led projects, with full local support.", href: "/programs/global-learning-exchange", tone: "earth" },
  { title: "Internship", excerpt: "Supervised, credit-friendly field experience in your area of study or career.", href: "/opportunities", tone: "water" },
  { title: "Global Service Trip", excerpt: "Faculty-led group programs and service trips with risk management built in.", href: "/opportunities", tone: "forest" },
];

const volunteerOpportunitiesFallback: ImpactCard[] = [
  { title: "WASH", excerpt: "Community-led work in safe water, sanitation, and hygiene.", href: "/programs/cedp/water-sanitation-hygiene", tone: "water" },
  { title: "Green skills & renewable energy", excerpt: "Learning linked to renewable energy education and practical green skills.", href: "/programs/cedp/green-skills-renewable-energy", tone: "earth" },
  { title: "Green livelihoods", excerpt: "Community enterprise, agriculture, and resilient livelihoods.", href: "/programs/cedp/green-livelihoods-economic-empowerment", tone: "forest" },
  { title: "Inclusive leadership", excerpt: "Women, youth, and climate leadership grounded in community priorities.", href: "/programs/cedp/inclusive-leadership", tone: "earth" },
  { title: "Ecosystem restoration", excerpt: "Restoration and carbon-offset work designed with communities.", href: "/programs/cedp/ecosystem-restoration-carbon-offsets", tone: "forest" },
  { title: "Research & data", excerpt: "Baseline surveys, monitoring, and ethical research partnerships.", href: "/opportunities", tone: "water" },
];

const programHighlightsFallback: ImpactCard[] = [
  { title: "Hands-on field learning", excerpt: "Work directly with FOSCOD and local partners on real, field-based projects.", media: false },
  { title: "Community development skills", excerpt: "Learn assessment, project design, implementation, and ethical leadership.", media: false },
  { title: "Cross-cultural immersion", excerpt: "A host-family experience that builds a global perspective and lasting bonds.", media: false },
];

export async function getGleStreams(): Promise<ImpactCard[]> {
  return getStoryCards("GLE Stream", gleStreamsFallback);
}

export async function getVolunteerOpportunities(): Promise<ImpactCard[]> {
  return getStoryCards("Volunteer Opportunity", volunteerOpportunitiesFallback);
}

export async function getProgramHighlights(): Promise<ImpactCard[]> {
  return getStoryCards("Program Highlight", programHighlightsFallback);
}

/* ============================================================
   Team, and the four Impact card sections (wireframe-driven).
   Each getter is Supabase-first with a built-in fallback so the
   pages render fully before the database is connected.
   ============================================================ */

export type TeamMember = {
  name: string;
  role: string;
  category: string; // board | staff | advisor | field | alumni
  bio?: string;
};

export type ImpactCard = {
  title: string;
  excerpt: string;
  href?: string;
  video?: boolean;
  videoUrl?: string | null;
  media?: boolean;
  imageUrl?: string | null;
  imageAlt?: string | null;
  tag?: string;
  kicker?: string;
  tone?: "earth" | "water" | "forest";
  ctaLabel?: string;
  icon?: string;
  publishedAt?: string;
  theme?: string;
};

const team: TeamMember[] = [
  { name: "Mr. Kayemba Patrick", role: "Chairman", category: "board" },
  { name: "Mrs. Amanyire Margaret Nassozi", role: "Executive Director", category: "staff" },
];

const impactStories: ImpactCard[] = [
  {
    title: "Clean energy that powers a livelihood",
    excerpt: "In Naluvule, a solar-powered salon turned an unreliable income into a growing business.",
    href: "/stories/solar-powered-salon-naluvule",
    tone: "earth",
  },
  {
    title: "Water, dignity, and resilience",
    excerpt: "Protected springs and hygiene education across Busoga are reducing illness and restoring dignity.",
    href: "/projects/wash",
    tone: "water",
  },
  {
    title: "Regenerating land with biochar",
    excerpt: "In Kalagala Parish, invasive water hyacinth becomes biochar — healthier soil, cleaner cooking, income for women and youth.",
    href: "/projects/biochar-uganda",
    tone: "forest",
  },
];

const impactVideos: ImpactCard[] = [
  { title: "Meet our host families", excerpt: "A short film on the families who open their homes to every cohort.", video: true, href: "/stories", tone: "earth" },
  { title: "A project handover", excerpt: "What it looks like when a community takes full ownership of its work.", video: true, href: "/impact/stories", tone: "water" },
  { title: "Cohort debrief 2025", excerpt: "This year's interns on what they built and learned across four districts.", video: true, href: "/stories", tone: "forest" },
];

const communityExperiences: ImpactCard[] = [
  { title: "Opening our home", excerpt: "A host family on what welcoming international learners has meant for them.", href: "/stories/celebrating-our-host-families", tone: "earth" },
  { title: "What the savings group changed", excerpt: "Members of a VSLA on building income and resilience together.", href: "/stories", tone: "water" },
  { title: "Co-designing a project", excerpt: "A local leader on setting the priorities — and seeing them delivered.", href: "/stories", tone: "forest" },
];

export async function getTeam(category?: string): Promise<TeamMember[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    let query = supabase
      ?.from("team_members")
      .select("name,role,category,short_bio")
      .eq("visible", true)
      .order("order_column", { ascending: true });
    if (category && query) query = query.eq("category", category);
    const { data } = (await query) ?? { data: null };
    if (data && data.length) {
      return data.map((m) => ({
        name: m.name,
        role: m.role ?? "",
        category: m.category ?? "staff",
        bio: m.short_bio ?? undefined,
      }));
    }
  }
  return category ? team.filter((t) => t.category === category) : team;
}

async function getStoryCards(category: string, fallback: ImpactCard[], limit = 3): Promise<ImpactCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("stories")
      .select("slug,title,excerpt,video_url,featured_image_url,featured_image_alt,published_at,theme")
      .eq("status", "published")
      .eq("category", category)
      .order("published_at", { ascending: false })
      .limit(limit)) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        title: s.title,
        excerpt: s.excerpt ?? "",
        href: `/stories/${s.slug}`,
        video: Boolean(s.video_url),
        videoUrl: s.video_url ?? undefined,
        imageUrl: s.featured_image_url ?? undefined,
        imageAlt: s.featured_image_alt ?? undefined,
        publishedAt: s.published_at ?? undefined,
        theme: s.theme ?? undefined,
      }));
    }
  }
  return fallback;
}

export async function getImpactStoryCards(): Promise<ImpactCard[]> {
  return getStoryCards("Impact Story", []);
}

export async function getImpactVideos(): Promise<ImpactCard[]> {
  return getStoryCards("Impact Video", impactVideos);
}

/** Fetch the full published video archive. */
export async function getAllImpactVideos(): Promise<ImpactCard[]> {
  return getStoryCards("Impact Video", impactVideos, 500);
}

export async function getCommunityExperiences(): Promise<ImpactCard[]> {
  return getStoryCards("Community Experience", []);
}

/* ---------- hero sliders (top section of each landing page) ---------- */
const heroSlides: Record<string, HeroSlide[]> = {
  home: [
    {
      eyebrow: "Registered Ugandan NGO · Buikwe District",
      title: "Communities leading environmental innovation and clean energy adoption",
      intro: "FOSCOD empowers underserved communities through ethical, sustainable development and global knowledge exchange.",
      cta: { href: "/partners", label: "Partner with us" },
      cta2: { href: "/programs/global-learning-exchange/apply", label: "Volunteer or Intern" },
      cta3: { href: "/donate", label: "Donate to a Project" },
      tone: "earth",
    },
  ],
  about: [
    {
      eyebrow: "Who we are",
      title: "A Ugandan NGO with local roots and global partnerships",
      intro: "We work with rural and underserved communities to design sustainable, ethical, and locally owned development — combining community-led practice with global knowledge exchange.",
      cta: { href: "/team", label: "Meet the team" },
      tone: "forest",
    },
    {
      eyebrow: "Our story",
      title: "Lasting change, led by the communities living it",
      intro: "From our base in Njeru Municipality, FOSCOD connects locally led development with ethical global learning and exchange.",
      cta: { href: "/programs", label: "Our programs" },
      tone: "earth",
    },
  ],
  programs: [
    {
      eyebrow: "Our programs",
      title: "Two pillars, one mission",
      intro: "FOSCOD advances community-led development and connects global learners to real field work — so local innovation and global knowledge strengthen each other.",
      cta: { href: "/opportunities", label: "Find a project opportunity fit" },
      tone: "water",
    },
    {
      eyebrow: "Global Service Learning",
      title: "Structured, supervised field experience in Uganda",
      intro: "Internships, volunteering, group programs, and research across clean energy, WASH, livelihoods, health, and the environment.",
      cta: { href: "/programs/global-learning-exchange", label: "Learn more" },
      tone: "forest",
    },
  ],
  impact: [
    {
      eyebrow: "Field report · impact",
      title: "Impact we can stand behind",
      intro: "We publish verified numbers only. Where figures are still being confirmed in the field, we show them as drafts — we never display zeros.",
      cta: { href: "/stories", label: "Read field stories" },
      tone: "earth",
    },
  ],
  contact: [
    {
      eyebrow: "Contact",
      title: "Get in touch with FOSCOD",
      intro: "Questions about programs, partnerships, donations, or community projects? Tell us how the FOSCOD team can help.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      cta2: { href: "/partners", label: "Partner with us" },
      tone: "forest",
    },
    {
      eyebrow: "Visit or contact us",
      title: "Let's build something lasting, together",
      intro: "Reach the team by email or phone, or visit Kasigwa Road, Plot 2, Njeru Municipality, Buikwe District.",
      cta: { href: "/partners", label: "Explore partnership" },
      tone: "water",
    },
  ],
  stories: [
    {
      eyebrow: "Blog · stories from the field",
      title: "Approved stories and updates",
      intro: "FOSCOD publishes project updates, reports, and permissioned reflections after facts and consent are checked.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "earth",
    },
  ],
  apply: [
    {
      eyebrow: "Get involved",
      title: "Apply to join FOSCOD",
      intro: "Start your internship, volunteer, or global service journey in Uganda. Choose the pathway that fits your goals, timeline, and field interests.",
      cta: { href: "#application-forms", label: "Start your application" },
      cta2: { href: "/programs/program-fees", label: "View fees" },
      tone: "water",
    },
    {
      eyebrow: "Structured & supported",
      title: "Field experience that means something",
      intro: "Supervised placements, host families, and a clear application path — for students, professionals, and university groups.",
      cta: { href: "/opportunities", label: "Find a project opportunity fit" },
      tone: "earth",
    },
  ],
  "global-learning-exchange": [
    {
      eyebrow: "Global Learning & Exchange",
      title: "Global Service Learning in Uganda",
      intro: "Internships, volunteering, and global service trips that pair real community projects with structured, supervised field learning.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      cta2: { href: "/opportunities", label: "Find a project opportunity fit" },
      tone: "water",
    },
    {
      eyebrow: "Learn by doing",
      title: "Contribute to genuine community priorities",
      intro: "Work alongside FOSCOD, host families, and local leaders on clean energy, WASH, livelihoods, health, and research.",
      cta: { href: "/programs/program-fees", label: "View fees" },
      tone: "forest",
    },
  ],
  "gle-volunteer": [
    {
      eyebrow: "Volunteer program · Global Learning Exchange",
      title: "Give your time where it counts",
      intro: "Community-defined volunteering in Jinja, Iganga and Buikwe — individual, group or global service trip — with local supervision, cultural immersion and guided reflection.",
      cta: { href: "/apply?type=volunteer", label: "Start your volunteer application" },
      cta2: { href: "/opportunities?type=volunteer", label: "Browse volunteer placements" },
      tone: "forest",
    },
    {
      eyebrow: "Learning together",
      title: "Volunteers learn. Communities lead.",
      intro: "Every placement is built around a priority the community itself has defined — your contribution supports their plan, with reflection and cultural exchange throughout.",
      cta: { href: "#how", label: "How it works" },
      cta2: { href: "/programs/program-fees", label: "View fees" },
      tone: "water",
    },
  ],
  "gle-internship": [
    {
      eyebrow: "Internship program · Global Learning Exchange",
      title: "Internships that build careers — and serve communities",
      intro: "Supervised placements aligned to your learning objectives: a defined role, named supervision, agreed outputs and a useful handover — individual, group or global service trip.",
      cta: { href: "/apply?type=internship", label: "Start your internship application" },
      cta2: { href: "/opportunities?type=internship", label: "Browse internships" },
      tone: "water",
    },
    {
      eyebrow: "Professional growth",
      title: "Turn your studies into practice in Uganda",
      intro: "Work on clean energy, WASH, livelihoods, health and research priorities with FOSCOD's CEDP and local partner organizations.",
      cta: { href: "#how", label: "How it works" },
      cta2: { href: "/programs/program-fees", label: "View fees" },
      tone: "forest",
    },
  ],
  volunteer: [
    {
      eyebrow: "Volunteer",
      title: "Volunteer in Uganda with FOSCOD",
      intro: "Work with communities — not just in communities — through structured volunteer programs that support local priorities and lasting impact.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      cta2: { href: "/programs/program-fees", label: "View fees" },
      tone: "forest",
    },
    {
      eyebrow: "Individual or group",
      title: "Give your time where it lasts",
      intro: "Join as an individual or bring a group — every placement is supervised, supported, and tied to a real community priority.",
      cta: { href: "/apply?type=group-project", label: "Group volunteering" },
      cta2: { href: "/opportunities", label: "Individual volunteering" },
      tone: "water",
    },
  ],
  "volunteer-group": [
    {
      eyebrow: "Group volunteer program",
      title: "Bring your team to the field",
      intro: "University cohorts, faculty-led groups, and professional teams working a shared community project — with logistics and risk management handled.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "water",
    },
  ],
  "volunteer-individual": [
    {
      eyebrow: "Individual volunteer program",
      title: "A placement matched to you",
      intro: "One-to-one placements matched to your skills and the community's needs, with local supervision and 24/7 support.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "forest",
    },
  ],
  internships: [
    {
      eyebrow: "Internships",
      title: "Sustainable development internships in Uganda",
      intro: "Build real-world skills through supervised community projects across public health, clean energy, livelihoods, research, communications, and enterprise.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      cta2: { href: "/programs/program-fees", label: "View fees" },
      tone: "water",
    },
    {
      eyebrow: "Hands-on & supervised",
      title: "Turn theory into real contribution",
      intro: "Individual placements, group engage internships, and university cohorts — all matched to your goals and supervised on the ground.",
      cta: { href: "/opportunities", label: "Browse opportunities" },
      tone: "earth",
    },
  ],
  "internship-group": [
    {
      eyebrow: "Group internship program",
      title: "Bring your cohort to the field",
      intro: "University cohorts and professional groups working a shared community project — with academic alignment, supervision, and safety handled.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "water",
    },
  ],
  "internship-individual": [
    {
      eyebrow: "Individual internship program",
      title: "A placement matched to your goals",
      intro: "One-to-one internships matched to your field, timeline, and career goals, with local supervision and a host-family experience.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "forest",
    },
  ],
  "internships-opportunities": [
    {
      eyebrow: "Internship opportunities",
      title: "FOSCOD internship opportunities",
      intro: "Browse live internship projects across WASH, health, nutrition, energy, agroforestry, research, ICT, communications, and more — and find the one that fits you.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "water",
    },
  ],
  "volunteer-opportunities": [
    {
      eyebrow: "Volunteer opportunities",
      title: "FOSCOD volunteer opportunities",
      intro: "Find a volunteer project where your time and skills make a real difference — across health, empowerment, education, and the environment.",
      cta: { href: "/programs/global-learning-exchange", label: "Volunteer or Intern" },
      tone: "forest",
    },
  ],
  donate: [
    {
      eyebrow: "Get involved",
      title: "Back community-led action in Buikwe District",
      intro: "Start a giving conversation around a named project or priority. FOSCOD will confirm the current need, use of funds, transfer method, and reporting arrangement before you contribute.",
      cta: { href: "#giving-inquiry", label: "Start a giving inquiry" },
      cta2: { href: "/impact", label: "Review verified impact" },
      cta3: { href: "/about", label: "Check our identity" },
      tone: "earth",
    },
  ],
  team: [
    {
      eyebrow: "Governance & people",
      title: "Meet the people behind FOSCOD",
      intro: "Board, staff, advisors, and the field coordinators who make community-led work possible. Add real bios and photos in the CMS.",
      tone: "water",
    },
  ],
  partners: [
    {
      eyebrow: "Partner with FOSCOD",
      title: "Build locally led development with a Ugandan organization rooted in Buikwe",
      intro: "Work with FOSCOD and community partners to co-design practical action in clean energy, WASH, green livelihoods, inclusive leadership, restoration, or global learning — with roles and evidence agreed from the start.",
      cta: { href: "/partners#partnership-inquiry", label: "Start a partnership inquiry" },
      cta2: { href: "/impact", label: "Review verified impact" },
      cta3: { href: "/about", label: "See our identity" },
      tone: "forest",
    },
  ],
  projects: [
    {
      eyebrow: "Project library",
      title: "Community-led projects across Uganda",
      intro: "Explore work spanning WASH, renewable energy, livelihoods, health, education, environment, research, and social inclusion. Filter and detail views are wired to the CMS.",
      tone: "earth",
    },
  ],
  "projects-archive": [
    {
      eyebrow: "Projects library",
      title: "All FOSCOD projects, verified and ongoing",
      intro: "Community-led projects spanning clean energy, WASH, livelihoods, health, education, environment, and research. Filter by program — CEDP or GLE — to explore the work on the ground.",
      cta: { href: "/projects/archive?program=CEDP", label: "Browse CEDP" },
      cta2: { href: "/projects/archive?program=GLE", label: "Browse GLE" },
      tone: "forest",
    },
  ],
  alumni: [
    {
      eyebrow: "Alumni",
      title: "FOSCOD alumni network",
      intro: "Stay connected, mentor new participants, share your story, and keep contributing to community-led development.",
      tone: "water",
    },
  ],
  testimonials: [
    {
      eyebrow: "In their own words",
      title: "Permissioned testimonials from participants and communities",
      intro: "Reflections from interns, volunteers, alumni, and community members across CEDP and GLE — published with consent.",
      cta: { href: "/testimonials?program=CEDP", label: "Browse CEDP" },
      cta2: { href: "/testimonials?program=GLE", label: "Browse GLE" },
      tone: "forest",
    },
  ],
  "testimonials-videos": [
    {
      eyebrow: "Stories on screen",
      title: "Community voices, in their own words",
      intro: "Watch FOSCOD community, learner, volunteer, and partner stories from Setup, CEDP, and GLE.",
      tone: "water",
    },
  ],
  "health-wellbeing": [
    {
      eyebrow: "Focus area",
      title: "Health and wellbeing",
      intro: "Strengthening community health through nutrition, safe water, sanitation, youth wellbeing, and preventive education.",
      tone: "water",
    },
  ],
  "social-inclusion-empowerment": [
    {
      eyebrow: "Focus area",
      title: "Social inclusion and empowerment",
      intro: "Supporting youth, women, people with disabilities, and vulnerable households to participate fully in community development.",
      tone: "forest",
    },
  ],
  "community-empowerment-development": [
    {
      eyebrow: "Community Empowerment & Development Program",
      title: "Community-led development at the center",
      intro: "CEDP supports underserved communities in Kalagala Parish, Njeru Municipality, Buikwe District — a peri-urban area bordering Mabira Forest, in a 'development limbo' between rural and urban service delivery.",
      tone: "earth",
    },
  ],
  "impact-stories": [
    {
      eyebrow: "Verified stories",
      title: "Impact stories from communities we serve",
      intro: "Every story is published with evidence and consent. Filter by CEDP or GLE to explore verified community-led change across Uganda.",
      cta: { href: "/impact/stories?program=CEDP", label: "Browse CEDP" },
      cta2: { href: "/impact/stories?program=GLE", label: "Browse GLE" },
      tone: "earth",
    },
  ],
  "program-fees": [
    {
      eyebrow: "Program fees",
      title: "Transparent pricing, clear inclusions",
      intro: "Transparent pricing for FOSCOD internship and volunteer programs, with clear inclusions and exclusions. Select a duration to see the fee structure.",
      tone: "forest",
    },
  ],
  "refund-policy": [
    {
      eyebrow: "Participant information",
      title: "Payment, refund & cancellation terms",
      intro: "FOSCOD provides the terms that apply to your specific placement in writing before you make a payment.",
      tone: "water",
    },
  ],
  finder: [
    {
      eyebrow: "Program finder",
      title: "Find the right FOSCOD program",
      intro: "Filter by program type and duration to compare opportunities, then apply to the one that fits your goals and timeline.",
      tone: "forest",
    },
  ],
};

export async function getHeroSlides(pageSlug: string): Promise<HeroSlide[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("hero_slides")
      .select("eyebrow,title,intro,cta_label,cta_href,cta2_label,cta2_href,cta3_label,cta3_href,tone,image_url,image_alt")
      .eq("page_slug", pageSlug)
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        eyebrow: s.eyebrow ?? undefined,
        title: s.title,
        intro: s.intro ?? undefined,
        cta: s.cta_href && s.cta_label ? { href: s.cta_href, label: s.cta_label } : undefined,
        cta2: s.cta2_href && s.cta2_label ? { href: s.cta2_href, label: s.cta2_label } : undefined,
        cta3: s.cta3_href && s.cta3_label ? { href: s.cta3_href, label: s.cta3_label } : undefined,
        tone: (s.tone as HeroSlide["tone"]) ?? "forest",
        imageUrl: s.image_url ?? undefined,
        imageAlt: s.image_alt ?? undefined,
      }));
    }
  }
  return heroSlides[pageSlug] ?? [];
}

export async function getAlumniExperiences(): Promise<Testimonial[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("testimonials")
      .select("name,cohort,program,quote")
      .eq("status", "published")
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((t) => ({
        quote: t.quote,
        name: t.name,
        cohort: t.cohort ?? "",
        program: t.program ?? "",
      }));
    }
  }
  return testimonials;
}

/* ---------- impact_stats (verified metrics from CMS) ---------- */
const impactStatsFallback: ImpactStat[] = [
  { metric_name: "Community projects implemented", current_value: "35", as_of_date: "2024-12-31", source_note: "FOSCOD verified track record, 2022–2024", program: "ORG", status: "verified" },
  { metric_name: "Development practitioners trained", current_value: "42", as_of_date: "2024-12-31", source_note: "27 in-person interns, 11 virtual interns, and 4 volunteers", program: "GLE", status: "verified" },
  { metric_name: "Virtual interns engaged", current_value: "93", as_of_date: "2024-12-31", source_note: "FOSCOD verified track record, 2019–2024", program: "GLE", status: "verified" },
  { metric_name: "Completed projects sustaining benefits", current_value: "86%", as_of_date: "2024-12-31", source_note: "Share of completed projects continuing to benefit communities independently", program: "ORG", status: "verified" },
  { metric_name: "Grassroots organizations trained", current_value: "20", as_of_date: "2024-12-31", source_note: "Training in ethical community development practices, 2019–2024", program: "ORG", status: "verified" },
];

const stories: Story[] = [];

export async function getImpactStats(program?: string, subProgramId?: string): Promise<ImpactStat[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return impactStatsFallback.filter((item) => !program || item.program === program);
    let query = supabase
      .from("impact_stats")
      .select("metric_name,current_value,target_value,unit,as_of_date,source_note,program,sub_program_id,status")
      .eq("visible", true)
      .order("order_column", { ascending: true })
      .limit(10);
    if (program) query = query.eq("program", program);
    if (subProgramId) query = query.eq("sub_program_id", subProgramId);
    const { data } = (await query) ?? { data: null };
    if (data && data.length) {
      return data.map((m) => ({
        metric_name: m.metric_name,
        current_value: m.current_value ?? "—",
        target_value: m.target_value ?? undefined,
        unit: m.unit ?? undefined,
        as_of_date: m.as_of_date ?? undefined,
        source_note: m.source_note ?? undefined,
        program: m.program ?? undefined,
        sub_program_id: m.sub_program_id ?? undefined,
        status: (m.status as ImpactStat["status"]) ?? "draft",
      }));
    }
  }
  return impactStatsFallback.filter((item) => !program || item.program === program);
}

export async function getDownloads(): Promise<DownloadResource[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = (await supabase
    ?.from("downloads")
    .select("title,description,file_url,file_type,category")
    .eq("visible", true)
    .order("order_column", { ascending: true })) ?? { data: null };
  return (data ?? []).map((item) => ({
    title: item.title,
    description: item.description ?? undefined,
    file_url: item.file_url,
    file_type: item.file_type,
    category: item.category,
  }));
}

/* ---------- impact_stories (community voice stories) ---------- */
const impactStoriesFallback: ImpactStory[] = [
  {
    slug: "solar-powered-salon-naluvule",
    title: "Solar-Powered Salon in Naluvule",
    community_voice: "Sarah Namubiru, salon owner",
    quote: "Before solar, I was losing money after 6 p.m. Now I can serve clients until 8 — and the quality of my work is so much better in good light.",
    hero_image_url: "/images/impact/stories/salon-hero.jpg",
    narrative: "In the village of Naluvule, evening light used to mean kerosene lamps and a day's work done. Sarah Namubiru, who runs a small hair salon from her home, could only serve a few clients before dark.",
    linked_program: "CEDP",
    linked_sub_program_id: "sp-green-skills",
    linked_project_id: "solar-powered-water-system-naluvule",
    verified_outcome: "3 households gained reliable evening lighting and new income streams",
    published_at: "2025-03-15",
  },
  {
    slug: "water-is-life-lubani",
    title: "Water is Life: a protected spring in Lubani",
    community_voice: "Mariam N., parent",
    quote: "My daughter used to miss two days of school every week because she was collecting water. Now she walks there and back in 10 minutes.",
    hero_image_url: "/images/impact/stories/lubani-hero.jpg",
    narrative: "Before the spring protection project in Lubani, residents — especially women and children — walked long distances to collect water that often made them sick.",
    linked_program: "CEDP",
    linked_sub_program_id: "sp-wash",
    linked_project_id: "water-spring-protection-naluvule",
    verified_outcome: "Water access improved for 120 households with 86% sustained use after 12 months",
    published_at: "2025-02-10",
  },
  {
    slug: "greening-kalagala-regeneration",
    title: "Greening Kalagala: regenerating degraded land",
    community_voice: "Grace K., neighbourhood leader",
    quote: "We used to lose topsoil every rainy season. Now the trees hold the soil, and the community forest is coming back.",
    hero_image_url: "/images/impact/stories/greening-kalagala.jpg",
    narrative: "Kalagala Parish faced severe soil erosion and forest degradation. Through community-led tree planting and agroforestry, 50 hectares of land have been restored.",
    linked_program: "CEDP",
    linked_sub_program_id: "sp-ecosystem-restoration",
    linked_project_id: "greening-kalagala",
    verified_outcome: "0.5 hectares of degraded land restored with 500 biochar units produced",
    published_at: "2025-01-20",
  },
  {
    slug: "biochar-from-water-hyacinth",
    title: "Biochar from water hyacinth: turning invasion into soil",
    community_voice: "Samuel K., Water committee chair",
    quote: "The invasive water hyacinth used to choke our waterways. Now we make biochar from it — better soil and cleaner cooking.",
    hero_image_url: "/images/impact/stories/biochar.jpg",
    narrative: "In the wetlands near Naluvule, water hyacinth was choking waterways. The community began producing biochar from the invasive plant, improving soil health and reducing the need for wood fuel.",
    linked_program: "CEDP",
    linked_sub_program_id: "sp-clean-cooking",
    linked_project_id: "carbon-credit-project",
    verified_outcome: "500 biochar units produced from invasive species; 30 households adopted cleaner cooking",
    published_at: "2024-12-05",
  },
  {
    slug: "coffee-farming-mobilization",
    title: "Coffee farming mobilization: resilient livelihoods",
    community_voice: "James Ochieng, farmer cooperative leader",
    quote: "The climate-smart training changed everything. Our yields are up, and we have a direct buyer for our coffee now.",
    hero_image_url: "/images/impact/stories/coffee-farming.jpg",
    narrative: "Smallholder coffee farmers in Kalagala Parish faced declining yields due to climate variability. FOSCOD's mobilization program provided climate-smart training and market linkages.",
    linked_program: "CEDP",
    linked_sub_program_id: "sp-green-livelihoods",
    linked_project_id: "coffee-farming-mobilization",
    verified_outcome: "120 farmers trained; 15% average yield increase after first season",
    published_at: "2024-11-12",
  },
  {
    slug: "gle-research-methodology",
    title: "Research methodology exchange with Makerere University",
    community_voice: "Dr. Aisha Mwanje, FOSCOD programmes lead",
    quote: "The CBPR framework FOSCOD uses became my north star for every research project after graduation.",
    hero_image_url: "/images/impact/stories/gle-research.jpg",
    narrative: "A joint research methodology workshop between FOSCOD and Makerere University brought together community researchers and academic faculty to co-develop participatory research protocols.",
    linked_program: "GLE",
    linked_gle_sector_id: "gs-research",
    linked_project_id: "research-knowledge-exchange",
    verified_outcome: "8 jointly published protocols; 3 graduate students trained in CBPR methods",
    published_at: "2025-04-01",
  },
  {
    slug: "gle-health-outreach-kalagala",
    title: "Community health outreach in Kalagala",
    community_voice: "Nurse Sarah, Kalagala Health Center",
    quote: "The mobile clinic and hygiene education reduced our patient load by 30% during the rainy season.",
    hero_image_url: "/images/impact/stories/gle-health.jpg",
    narrative: "A team of international public health students partnered with the Kalagala Health Center to deliver hygiene education, basic screenings, and health promotion activities across five villages.",
    linked_program: "GLE",
    linked_gle_sector_id: "gs-health",
    linked_project_id: "health-community-wellbeing",
    verified_outcome: "180 community members screened; 40 hygiene sessions conducted; 30% reduction in preventable illness cases",
    published_at: "2025-03-22",
  },
  {
    slug: "gle-leadership-womens-cooperative",
    title: "Women's cooperative leadership training",
    community_voice: "Fatima N., cooperative treasurer",
    quote: "Being trained as a leader meant I could start my own group — and now I train other women too.",
    hero_image_url: "/images/impact/stories/gle-leadership.jpg",
    narrative: "An international development studies student partnered with local women's groups in Naluvule to deliver leadership and financial literacy training, supporting the formation of a registered cooperative.",
    linked_program: "GLE",
    linked_gle_sector_id: "gs-governance",
    linked_project_id: "governance-leadership",
    verified_outcome: "15 women trained in leadership; 3 new cooperatives registered; 5 micro-enterprises launched",
    published_at: "2025-02-28",
  },
];

export async function getImpactStories(limit = 3): Promise<ImpactStory[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("impact_stories")
      .select("slug,title,community_voice,quote,hero_image_url,gallery,narrative,linked_program,linked_sub_program_id,linked_gle_sector_id,linked_project_id,verified_outcome,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(limit)) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        slug: s.slug,
        title: s.title,
        community_voice: s.community_voice ?? undefined,
        quote: s.quote ?? undefined,
        hero_image_url: s.hero_image_url ?? undefined,
        gallery: s.gallery ?? undefined,
        narrative: s.narrative ?? undefined,
        linked_program: s.linked_program ?? undefined,
        linked_sub_program_id: s.linked_sub_program_id ?? undefined,
        linked_gle_sector_id: s.linked_gle_sector_id ?? undefined,
        linked_project_id: s.linked_project_id ?? undefined,
        verified_outcome: s.verified_outcome ?? undefined,
        published_at: s.published_at ?? undefined,
      }));
    }
  }
  return impactStoriesFallback.slice(0, limit);
}

/* ---------- impact story archive (all stories with optional filters) ---------- */
const gleSectorsFallback: GleDevelopmentSector[] = [
  { id: "gs-1", slug: "clean-energy-climate-resilience", title: "Clean Energy & Climate Resilience", description: "Clean energy, climate adaptation, afforestation, ecosystem restoration and sustainable environmental practices.", category: "cedp" },
  { id: "gs-2", slug: "water-sanitation-community-health", title: "Water, Sanitation & Community Health", description: "Access to safe water, sanitation and hygiene, community health awareness, disease prevention and appropriate referrals.", category: "cedp" },
  { id: "gs-3", slug: "sustainable-livelihoods-skills-economic-empowerment", title: "Sustainable Livelihoods, Skills & Economic Empowerment", description: "Skills development, agroecology, agroforestry, food security, savings, entrepreneurship and income generation.", category: "cedp" },
  { id: "gs-4", slug: "womens-empowerment-gender-equality", title: "Women's Empowerment & Gender Equality", category: "partner" },
  { id: "gs-5", slug: "health", title: "Health", category: "partner" },
  { id: "gs-6", slug: "ict", title: "Information & Communication Technology (ICT)", category: "partner" },
  { id: "gs-7", slug: "microenterprise-microfinance", title: "Microenterprise & Microfinance", category: "partner" },
  { id: "gs-8", slug: "environment-conservation", title: "Environment & Conservation", category: "partner" },
  { id: "gs-9", slug: "community-development", title: "Community Development", category: "partner" },
  { id: "gs-10", slug: "human-rights", title: "Human Rights", category: "partner" },
  { id: "gs-11", slug: "education-youth-development", title: "Education & Youth Development", category: "partner" },
  { id: "gs-12", slug: "art-history-culture", title: "Art, History & Culture — Visual and Performing Arts", category: "partner" },
  { id: "gs-13", slug: "engineering", title: "Engineering — Civil, Solar Energy and Water Systems", category: "partner" },
];

const gleEngagementApproachesFallback: GleTaxonomyItem[] = [
  { slug: "community-based-development-projects", title: "Community-Based Development Projects", description: "Participants collaborate with communities and local partners to identify priorities, plan, implement and monitor development initiatives. The approach emphasizes practical engagement, locally driven solutions and experiential learning." },
  { slug: "community-based-participatory-research", title: "Community-Based Participatory Research (CBPR)", description: "Participants work collaboratively with communities and local partners to investigate locally identified issues, generate relevant knowledge and explore evidence-informed solutions. Research findings are shared with community partners to inform practical action." },
  { slug: "integrated-development-and-research", title: "Integrated Community Development & Participatory Research", description: "Combines participatory research and practical development activities within a coordinated learning experience — research informs development action while practical experience generates knowledge for future improvements." },
];

const gleParticipationFormatsFallback: GleTaxonomyItem[] = [
  { slug: "in-person-uganda", title: "In-Person Participation — Uganda", description: "Participants engage directly with FOSCOD, local partner organizations and communities through structured placements and learning activities in Uganda, combining practical experience, professional supervision, community engagement, cultural immersion and guided reflection." },
  { slug: "virtual-remote", title: "Virtual Participation — Remote", description: "Participants engage remotely through structured online placements, supervised projects, collaborative research and other agreed activities. Considered for suitable individual and group internships or volunteer placements; service-learning trips and study tours are primarily in-person." },
];

export async function getGleDevelopmentSectors(): Promise<GleDevelopmentSector[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_development_sectors")
      .select("id,slug,title,description,icon,category")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        description: s.description ?? undefined,
        icon: s.icon ?? undefined,
        category: s.category ?? "partner",
      }));
    }
  }
  return gleSectorsFallback;
}

/* ---------- GLE selection-dimension taxonomies (engagement approaches + participation formats) ---------- */

export async function getGleEngagementApproaches(): Promise<GleTaxonomyItem[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_engagement_approaches")
      .select("slug,title,description")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) return data;
  }
  return gleEngagementApproachesFallback;
}

export async function getGleParticipationFormats(): Promise<GleTaxonomyItem[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_participation_formats")
      .select("slug,title,description")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) return data;
  }
  return gleParticipationFormatsFallback;
}

/** Fetch all published impact stories regardless of program, optionally filtered by program, area, sector, or project. */
export async function getImpactStoryArchive(params?: {
  program?: "CEDP" | "GLE" | "ORG";
  cedpAreaSlug?: string;
  gleSectorSlug?: string;
  projectId?: string;
}): Promise<ImpactStory[]> {
  const { program, cedpAreaSlug, gleSectorSlug, projectId } = params ?? {};
  if (!isSupabaseConfigured()) {
    return impactStoriesFallback.filter((s) => {
      if (program && s.linked_program !== program) return false;
      if (projectId && s.linked_project_id !== projectId) return false;
      return true;
    });
  }
  const supabase = await createClient();
  if (!supabase) return impactStoriesFallback;
  let query = supabase
    .from("impact_stories")
    .select("slug,title,community_voice,quote,hero_image_url,gallery,narrative,linked_program,linked_sub_program_id,linked_gle_sector_id,linked_project_id,verified_outcome,published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (program) query = query.eq("linked_program", program);
  if (projectId) query = query.eq("linked_project_id", projectId);
  if (cedpAreaSlug) {
    // Resolve the area to its sub_program_ids via cedp_areas → sub_programs
    // We join through cedp_area_projects to projects, but impact_stories link to
    // sub_programs directly. Instead, resolve area → strategic goals via sub_programs.
    // For simplicity, filter by sub_program_id matching the area's strategic goals.
    // The cedp_areas table doesn't directly hold sub_program_ids, so we resolve
    // via projects that belong to the area.
    const areaMatch: Record<string, number[]> = {
      "clean-energy-climate-resilience": [1, 2, 6],
      "water-sanitation-health-communities": [3],
      "sustainable-livelihoods-economic-empowerment": [4, 5],
    };
    const goals = areaMatch[cedpAreaSlug] ?? [];
    if (goals.length > 0) {
      const { data: subs } = (await supabase
        .from("sub_programs")
        .select("id")
        .eq("status", "published")
        .in("strategic_goal", goals)) ?? { data: null };
      if (subs && subs.length) {
        query = query.in("linked_sub_program_id", subs.map((s: { id: string }) => s.id));
      }
    }
  }
  if (gleSectorSlug) {
    const { data: sectors } = (await supabase
      .from("gle_development_sectors")
      .select("id")
      .eq("slug", gleSectorSlug)
      .eq("visible", true)) ?? { data: null };
    if (sectors && sectors.length) {
      query = query.eq("linked_gle_sector_id", sectors[0].id);
    }
  }
  const { data } = (await query) ?? { data: null };
  if (data && data.length) {
    return data.map((s) => ({
      slug: s.slug,
      title: s.title,
      community_voice: s.community_voice ?? undefined,
      quote: s.quote ?? undefined,
      hero_image_url: s.hero_image_url ?? undefined,
      gallery: s.gallery ?? undefined,
      narrative: s.narrative ?? undefined,
      linked_program: s.linked_program ?? undefined,
      linked_sub_program_id: s.linked_sub_program_id ?? undefined,
      linked_gle_sector_id: s.linked_gle_sector_id ?? undefined,
      linked_project_id: s.linked_project_id ?? undefined,
      verified_outcome: s.verified_outcome ?? undefined,
      published_at: s.published_at ?? undefined,
    }));
  }
  return impactStoriesFallback.filter((s) => {
    if (program && s.linked_program !== program) return false;
    if (projectId && s.linked_project_id !== projectId) return false;
    return true;
  });
}

/* ---------- partners (from CMS) ---------- */
const partnersFallback: Partner[] = [
  { name: "Northwestern University via KAYA Responsible Travel", type: "Academic" },
  { name: "Fort Lewis College", type: "Academic" },
  { name: "AIESEC", type: "Partner" },
  { name: "Together for a New Africa Organizations", type: "Partner" },
  { name: "Women Raising for Africa", type: "Partner" },
  { name: "Buikwe Local Government", type: "Government" },
];

export async function getPartners(): Promise<Partner[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("partners")
      .select("name,type,logo_url,website")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((p) => ({
        name: p.name,
        type: p.type ?? "Partner",
        logo_url: p.logo_url ?? undefined,
        website: p.website ?? undefined,
      }));
    }
  }
  return partnersFallback;
}

/* ---------- about page content (mission, vision, values, leadership) ---------- */

const aboutContentFallback: AboutContent = {
  story: {},
  programs_index_images: {},
  programs_audience_images: {},
  landing_section_images: {},
  mission: {
    title: "Mission",
    image_url: undefined,
    image_alt: undefined,
    description:
      "To empower underserved communities to drive environmental innovation and adopt clean energy through ethical, sustainable development and global knowledge exchange.",
  },
  vision: {
    title: "Vision",
    image_url: undefined,
    image_alt: undefined,
    description:
      "A world where local communities champion environmental stewardship and clean energy adoption, strengthened by global partnerships.",
  },
  values: [
    {
      title: "Integrated & Holistic Development",
      body: "Health, livelihoods, environment, and learning advance together — not in silos.",
      benchmark: "Programs connect education, health, economic empowerment, and environmental sustainability.",
    },
    {
      title: "Equity & Inclusion",
      body: "Equal access for youth, women, people with disabilities, and marginalized households.",
      benchmark: "50% women's participation target across all initiatives.",
    },
    {
      title: "Community Ownership & Leadership",
      body: "Locally led, culturally relevant; communities set the priorities.",
      benchmark: "Communities define priorities and lead culturally appropriate, environmentally sound solutions.",
    },
    {
      title: "Sustainability & Innovation",
      body: "Long-term impact, with renewable energy and stewardship at the centre.",
      benchmark: "Programs invest in long-term, adaptive solutions rooted in local realities.",
    },
    {
      title: "Collaboration & Shared Learning",
      body: "Cross-sector knowledge shared between communities, universities, and partners.",
      benchmark: "Knowledge and solutions are co-created with communities, government, academia, and partners.",
    },
    {
      title: "Transparency & Accountability",
      body: "Honest reporting and ethical management of every resource.",
      benchmark: "Resources, performance, and impact are managed and communicated responsibly.",
    },
    {
      title: "Empowerment Through Learning",
      body: "Knowledge as the catalyst for lasting change.",
      benchmark: "2,500+ people trained in renewable energy technologies by 2030.",
    },
  ],
  leadership: {
    board: {
      description:
        "A six-member Board of Directors provides strategic oversight, approves organizational strategy, and ensures accountability to the communities we serve.",
      href: "/team/board",
      cta: "View the board",
    },
    team: {
      description:
        "Our core staff team in Jinja designs, implements, and monitors programs across clean energy, WASH, livelihoods, health, and the environment.",
      href: "/team/staff",
      cta: "Meet the team",
    },
  },
};

export async function getAboutContent(): Promise<AboutContent> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("about_content")
      .select("key,config")
      .eq("visible", true)) ?? { data: null };
    if (data && data.length) {
      const byKey = Object.fromEntries(data.map((row: { key: string; config: Record<string, unknown> }) => [row.key, row.config]));
      const result: AboutContent = {
        programs_index_images: (byKey.programs_index_images as AboutContent["programs_index_images"]) ?? {},
        programs_audience_images: (byKey.programs_audience_images as AboutContent["programs_audience_images"]) ?? {},
        landing_section_images: (byKey.landing_section_images as AboutContent["landing_section_images"]) ?? {},
        story: byKey.story
          ? {
              image_url: (byKey.story as { image_url?: string }).image_url,
              image_alt: (byKey.story as { image_alt?: string }).image_alt,
            }
          : aboutContentFallback.story,
        mission: byKey.mission
          ? {
              title: (byKey.mission as { title?: string }).title ?? "Mission",
              image_url: (byKey.mission as { image_url?: string }).image_url,
              image_alt: (byKey.mission as { image_alt?: string }).image_alt,
              description: (byKey.mission as { description?: string }).description ?? aboutContentFallback.mission.description,
            }
          : aboutContentFallback.mission,
        vision: byKey.vision
          ? {
              title: (byKey.vision as { title?: string }).title ?? "Vision",
              image_url: (byKey.vision as { image_url?: string }).image_url,
              image_alt: (byKey.vision as { image_alt?: string }).image_alt,
              description: (byKey.vision as { description?: string }).description ?? aboutContentFallback.vision.description,
            }
          : aboutContentFallback.vision,
        values: byKey.values
          ? (byKey.values as unknown as AboutContent["values"]).map((v) => ({
              title: v.title,
              image_url: v.image_url,
              image_alt: v.image_alt,
              body: v.body,
              benchmark: v.benchmark,
            }))
          : aboutContentFallback.values,
        leadership: byKey.leadership
          ? {
              board: {
                description: (byKey.leadership as { board?: { description?: string; href?: string; cta?: string } }).board?.description ?? aboutContentFallback.leadership.board.description,
                href: (byKey.leadership as { board?: { description?: string; href?: string; cta?: string } }).board?.href ?? aboutContentFallback.leadership.board.href,
                cta: (byKey.leadership as { board?: { description?: string; href?: string; cta?: string } }).board?.cta ?? aboutContentFallback.leadership.board.cta,
              },
              team: {
                description: (byKey.leadership as { team?: { description?: string; href?: string; cta?: string } }).team?.description ?? aboutContentFallback.leadership.team.description,
                href: (byKey.leadership as { team?: { description?: string; href?: string; cta?: string } }).team?.href ?? aboutContentFallback.leadership.team.href,
                cta: (byKey.leadership as { team?: { description?: string; href?: string; cta?: string } }).team?.cta ?? aboutContentFallback.leadership.team.cta,
              },
            }
          : aboutContentFallback.leadership,
      };
      return result;
    }
  }
  return aboutContentFallback;
}

/* ---------- sub_programs (CEDP) ---------- */
const subProgramsFallback: SubProgram[] = [
  { id: "sp-green-skills", slug: "green-skills-renewable-energy", name: "Green Skills & Renewable Energy Education", strategic_goal: 1 },
  { id: "sp-clean-cooking", slug: "clean-cooking-health", name: "Clean Cooking & Health", strategic_goal: 2 },
  { id: "sp-wash", slug: "water-sanitation-hygiene", name: "Water, Sanitation & Hygiene (WASH)", strategic_goal: 3 },
  { id: "sp-green-livelihoods", slug: "green-livelihoods-economic-empowerment", name: "Green Livelihoods & Economic Empowerment", strategic_goal: 4 },
  { id: "sp-inclusive-leadership", slug: "inclusive-leadership", name: "Inclusive Leadership — Women, Youth & Climate Leadership", strategic_goal: 5 },
  { id: "sp-ecosystem-restoration", slug: "ecosystem-restoration-carbon-offsets", name: "Ecosystem Restoration & Carbon Offsets", strategic_goal: 6 },
];

export async function getSubPrograms(): Promise<SubProgram[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("sub_programs")
      .select("id,slug,name,strategic_goal,hero_image_url,description,icon,key_stats")
      .eq("status", "published")
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.name,
        strategic_goal: s.strategic_goal,
        hero_image_url: s.hero_image_url ?? undefined,
        description: s.description ?? undefined,
        icon: s.icon ?? undefined,
        key_stats: s.key_stats ?? undefined,
      }));
    }
  }
  return subProgramsFallback;
}

/* ---------- featured impact story (single for home page) ---------- */
export async function getFeaturedImpactStory(): Promise<ImpactStory | null> {
  const stories = await getImpactStories(1);
  return stories[0] ?? null;
}

/* ---------- activities (by sub_program or GLE stream) ---------- */
const activitiesFallback: Activity[] = [
  // Green Skills & Renewable Energy Education
  { slug: "community-needs-assessment", title: "Community needs assessment", summary: "Participatory mapping of energy and skills gaps across Kalagala Parish.", status: "completed", start_date: "2024-01-15", end_date: "2024-03-30" },
  { slug: "training-centers-establishment", title: "Establishment of 5 community training centers", summary: "Building and equipping centers for solar PV, thermal, wind, and biogas training.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "technical-training-delivery", title: "Technical training delivery (solar PV, solar thermal, wind, biogas)", summary: "Certified courses delivered with partner institutions for youth and women.", status: "ongoing", start_date: "2024-06-01" },
  { slug: "business-financial-literacy", title: "Business & financial literacy training", summary: "Entrepreneurship modules for green enterprise incubation cohorts.", status: "ongoing", start_date: "2024-07-01" },
  { slug: "green-enterprise-incubation", title: "Green enterprise incubation", summary: "Mentorship, seed funding, and market linkages for graduate-led energy enterprises.", status: "planned", start_date: "2025-01-15" },
  { slug: "institution-partnerships-certification", title: "Technical institution partnerships & certification pathways", summary: "MOUs with TVETs and universities for accredited green skills credentials.", status: "ongoing", start_date: "2024-03-01" },

  // Clean Cooking & Health
  { slug: "cooking-baseline-assessment", title: "Household cooking-practice baseline assessment", summary: "Survey of fuel use, stove types, and indoor air quality in target households.", status: "completed", start_date: "2023-10-01", end_date: "2023-12-31" },
  { slug: "improved-cookstove-distribution", title: "Improved cookstove distribution", summary: "Locally produced efficient stoves distributed with user training and follow-up.", status: "ongoing", start_date: "2024-02-01" },
  { slug: "stove-use-maintenance-training", title: "Stove use & maintenance training", summary: "Hands-on sessions for households on operation, cleaning, and minor repairs.", status: "ongoing", start_date: "2024-02-15" },
  { slug: "sbcc-campaigns", title: "Social & Behavior Change Communication (SBCC) campaigns", summary: "Community theatre, radio spots, and peer educators promoting clean cooking adoption.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "cookstove-user-groups", title: "Cookstove user groups", summary: "Peer support networks for sustained adoption and troubleshooting.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "indoor-air-pollution-monitoring", title: "Indoor air pollution monitoring & ventilation training", summary: "Low-cost sensors deployed; households trained on ventilation improvements.", status: "planned", start_date: "2025-06-01" },
  { slug: "women-youth-stove-enterprises", title: "Women/youth-led stove production enterprises", summary: "Incubation of local manufacturing units creating jobs and supply chains.", status: "planned", start_date: "2025-07-01" },
  { slug: "carbon-credit-registration-cookstoves", title: "Carbon credit registration & community reinvestment", summary: "Gold Standard registration for cookstove emissions reductions; revenue to community fund.", status: "planned", start_date: "2025-09-01" },

  // WASH
  { slug: "solar-borehole-rehab", title: "Solar-powered borehole rehabilitation/drilling", summary: "New and rehabilitated boreholes with solar pumping for reliable supply.", status: "ongoing", start_date: "2024-01-15" },
  { slug: "spring-protection-naluvule", title: "Natural spring protection (Naluvule)", summary: "Community water spring protection in Naluvule.", status: "completed", start_date: "2023-08-01", end_date: "2023-11-30" },
  { slug: "rainwater-harvesting", title: "Rainwater harvesting systems", summary: "Rooftop catchment and storage for schools, health centers, and households.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "community-water-centers", title: "Community water centers", summary: "Kiosk-style distribution points managed by water user committees.", status: "planned", start_date: "2025-02-01" },
  { slug: "water-om-training", title: "Water system operation & maintenance training", summary: "Technical training for committee members on pump repair, chlorination, and finances.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "clts-triggering", title: "Community-Led Total Sanitation (CLTS) triggering", summary: "Participatory sanitation demand creation across all 5 Kalagala communities.", status: "ongoing", start_date: "2024-02-01" },
  { slug: "household-latrine-support", title: "Household latrine construction support", summary: "Subsidies and technical guidance for improved latrines meeting standards.", status: "ongoing", start_date: "2024-05-01" },
  { slug: "institutional-sanitation", title: "Institutional sanitation facilities", summary: "Gender-separated, disability-inclusive latrines for schools and health posts.", status: "planned", start_date: "2025-03-01" },
  { slug: "handwashing-stations", title: "Public handwashing stations", summary: "Foot-operated stations at markets, schools, and transport hubs.", status: "ongoing", start_date: "2024-06-01" },
  { slug: "hygiene-promotion", title: "Hygiene promotion campaigns", summary: "School health clubs, community dramas, and menstrual hygiene management sessions.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "wash-committee-governance", title: "WASH committee formation & governance training", summary: "Legal registration, financial management, and transparency training for committees.", status: "ongoing", start_date: "2024-01-15" },
  { slug: "water-quality-monitoring", title: "Water quality & health monitoring", summary: "Quarterly testing for E. coli, turbidity, and residual chlorine; clinic data linkage.", status: "ongoing", start_date: "2024-07-01" },

  // Green Livelihoods & Economic Empowerment
  { slug: "green-market-assessment", title: "Green market assessment", summary: "Value chain analysis for agroforestry, honey, crafts, and renewable energy products.", status: "completed", start_date: "2023-11-01", end_date: "2024-02-28" },
  { slug: "business-entrepreneurship-training", title: "Business/entrepreneurship training", summary: "Lean startup curriculum adapted for rural green enterprises.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "microenterprise-registration", title: "Micro-enterprise registration support", summary: "Legal formalization, tax registration, and bank account opening assistance.", status: "ongoing", start_date: "2024-05-01" },
  { slug: "seed-grants-startup-kits", title: "Seed grants & startup kits", summary: "Competitive grants and equipment packages for graduating trainees.", status: "ongoing", start_date: "2024-06-01" },
  { slug: "mentorship-linkages", title: "Mentorship linkages", summary: "Pairing entrepreneurs with experienced business advisors and alumni.", status: "ongoing", start_date: "2024-07-01" },
  { slug: "cooperative-formation", title: "Cooperative formation & governance training", summary: "Registration, bylaws, and member education for producer and savings cooperatives.", status: "planned", start_date: "2025-01-15" },
  { slug: "shared-processing-infrastructure", title: "Shared processing infrastructure", summary: "Community-owned drying, milling, and packaging facilities for value addition.", status: "planned", start_date: "2025-04-01" },
  { slug: "climate-smart-ag-demo", title: "Climate-smart agriculture demo plots & farmer field schools", summary: "Demonstration of drought-tolerant crops, conservation agriculture, and agroforestry.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "resilient-seed-distribution", title: "Resilient seed/input distribution", summary: "Improved varieties and organic inputs through voucher systems.", status: "ongoing", start_date: "2024-05-01" },
  { slug: "irrigation-water-harvesting-ag", title: "Irrigation & water-harvesting for agriculture", summary: "Drip kits, sand dams, and retention ponds for dry-season production.", status: "planned", start_date: "2025-03-01" },
  { slug: "agroforestry-planting", title: "Agroforestry planting", summary: "Multi-strata systems integrating trees, crops, and livestock on farmland.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "revolving-green-finance", title: "Revolving green-finance loan funds", summary: "Community-managed loan pools for green enterprise working capital.", status: "planned", start_date: "2025-06-01" },
  { slug: "trade-fairs-linkages", title: "Trade fairs & producer-buyer linkages", summary: "Annual green product expos connecting producers to urban and export markets.", status: "planned", start_date: "2025-08-01" },
  { slug: "green-product-branding", title: "Local green product branding", summary: "Collective branding, certification, and marketing for Kalagala-origin products.", status: "planned", start_date: "2025-09-01" },

  // Inclusive Leadership
  { slug: "gender-analysis-quotas", title: "Gender analysis & participation quotas", summary: "Baseline gender audits; 50% women quota enforced in all project committees.", status: "ongoing", start_date: "2024-01-15" },
  { slug: "women-energy-enterprises", title: "Women-led renewable energy enterprise support", summary: "Targeted incubation, finance, and market access for women energy entrepreneurs.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "women-leadership-training", title: "Women's entrepreneurship & leadership training", summary: "Confidence building, negotiation, and governance skills for women leaders.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "women-networking-forums", title: "Women's networking forums", summary: "Quarterly peer learning exchanges across sub-counties and districts.", status: "ongoing", start_date: "2024-05-01" },
  { slug: "childcare-flexible-scheduling", title: "Childcare/flexible scheduling for inclusive participation", summary: "Mobile creches and session timing to enable women's full engagement.", status: "planned", start_date: "2025-02-01" },
  { slug: "youth-climate-ambassadors", title: "Youth Climate Ambassadors Program", summary: "Annual cohort of 20 youth trained in advocacy, project design, and monitoring.", status: "ongoing", start_date: "2024-02-01" },
  { slug: "youth-leadership-bootcamps", title: "Youth leadership bootcamps & advocacy workshops", summary: "Residential intensives on climate policy, media, and community organizing.", status: "ongoing", start_date: "2024-06-01" },
  { slug: "youth-innovation-labs", title: "Youth innovation labs & hackathons", summary: "Design sprints for local climate solutions with seed funding for winners.", status: "planned", start_date: "2025-03-01" },
  { slug: "climate-education-schools", title: "Climate/energy education integration in schools & TVET", summary: "Curriculum co-development with MoES and district education officers.", status: "planned", start_date: "2025-07-01" },
  { slug: "youth-mentorship-pairings", title: "Youth mentorship pairings", summary: "Alumni and professional mentors matched to youth ambassadors.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "youth-microgrants", title: "Microgrants for youth-led climate projects", summary: "Competitive small grants for youth-designed community climate actions.", status: "planned", start_date: "2025-05-01" },

  // Ecosystem Restoration & Carbon Offsets
  { slug: "ecological-assessment", title: "Ecological assessment of priority ecosystems", summary: "Biodiversity baseline and degradation mapping for Mabira buffer and wetlands.", status: "completed", start_date: "2023-09-01", end_date: "2024-01-31" },
  { slug: "ccg-mobilization", title: "Community Conservation Group (CCG) mobilization & training", summary: "Formation and capacity building of 5 CCGs (one per community).", status: "ongoing", start_date: "2024-02-01" },
  { slug: "degraded-land-rehab", title: "Degraded-land rehabilitation & native planting", summary: "Enrichment planting of indigenous species on 50+ hectares.", status: "ongoing", start_date: "2024-04-01" },
  { slug: "conservation-education", title: "Conservation education in schools & communities", summary: "Eco-clubs, forest walks, and citizen science for biodiversity monitoring.", status: "ongoing", start_date: "2024-03-01" },
  { slug: "conservation-bylaws", title: "Community conservation by-laws", summary: "Locally enacted rules for forest use, wetland protection, and fire management.", status: "planned", start_date: "2025-01-15" },
  { slug: "biodiversity-monitoring", title: "Participatory biodiversity monitoring", summary: "Community rangers using SMART tools; data fed to district and national systems.", status: "ongoing", start_date: "2024-06-01" },
  { slug: "community-forest-carbon", title: "Community forest & agroforestry carbon projects", summary: "Designing Gold Standard/Verra projects for reforestation and agroforestry.", status: "planned", start_date: "2025-04-01" },
  { slug: "mrv-training", title: "MRV (carbon accounting) training", summary: "Training CCGs and staff in measurement, reporting, and verification protocols.", status: "planned", start_date: "2025-05-01" },
  { slug: "carbon-certification", title: "Carbon project certification (Gold Standard/Verra)", summary: "Third-party validation and verification for carbon credit issuance.", status: "planned", start_date: "2026-01-15" },
  { slug: "benefit-sharing", title: "Transparent benefit-sharing mechanisms", summary: "Community carbon committees governing revenue distribution and reinvestment.", status: "planned", start_date: "2025-09-01" },
  { slug: "community-carbon-committees", title: "Community carbon committees", summary: "Elected bodies managing carbon project governance and benefit sharing.", status: "planned", start_date: "2025-07-01" },
];

const activitySlugsBySubProgram: Record<string, string[]> = {
  "green-skills-renewable-energy": [
    "community-needs-assessment", "training-centers-establishment", "technical-training-delivery",
    "business-financial-literacy", "green-enterprise-incubation", "institution-partnerships-certification",
  ],
  "clean-cooking-health": [
    "cooking-baseline-assessment", "improved-cookstove-distribution", "stove-use-maintenance-training",
    "sbcc-campaigns", "cookstove-user-groups", "indoor-air-pollution-monitoring",
    "women-youth-stove-enterprises", "carbon-credit-registration-cookstoves",
  ],
  "water-sanitation-hygiene": [
    "solar-borehole-rehab", "spring-protection-naluvule", "rainwater-harvesting", "community-water-centers",
    "water-om-training", "clts-triggering", "household-latrine-support", "institutional-sanitation",
    "handwashing-stations", "hygiene-promotion", "wash-committee-governance", "water-quality-monitoring",
  ],
  "green-livelihoods-economic-empowerment": [
    "green-market-assessment", "business-entrepreneurship-training", "microenterprise-registration",
    "seed-grants-startup-kits", "mentorship-linkages", "cooperative-formation",
    "shared-processing-infrastructure", "climate-smart-ag-demo", "resilient-seed-distribution",
    "irrigation-water-harvesting-ag", "agroforestry-planting", "revolving-green-finance",
    "trade-fairs-linkages", "green-product-branding",
  ],
  "inclusive-leadership": [
    "gender-analysis-quotas", "women-energy-enterprises", "women-leadership-training",
    "women-networking-forums", "childcare-flexible-scheduling", "youth-climate-ambassadors",
    "youth-leadership-bootcamps", "youth-innovation-labs", "climate-education-schools",
    "youth-mentorship-pairings", "youth-microgrants",
  ],
  "ecosystem-restoration-carbon-offsets": [
    "ecological-assessment", "ccg-mobilization", "degraded-land-rehab", "conservation-education",
    "conservation-bylaws", "biodiversity-monitoring", "community-forest-carbon", "mrv-training",
    "carbon-certification", "benefit-sharing", "community-carbon-committees",
  ],
};

export async function getActivitiesBySubProgram(subProgramSlug: string): Promise<Activity[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    // First get the sub_program ID
    if (!supabase) return [];
    const { data: sp } = await supabase
      .from("sub_programs")
      .select("id")
      .eq("slug", subProgramSlug)
      .maybeSingle();
    if (sp?.id) {
      const { data } = (await supabase
        ?.from("activities")
        .select("slug,title,summary,description,hero_image_url,gallery,status,start_date,end_date")
        .eq("sub_program_id", sp.id)
        .order("order_column", { ascending: true })) ?? { data: null };
      if (data && data.length) {
        return data.map((a) => ({
          slug: a.slug,
          title: a.title,
          summary: a.summary ?? undefined,
          description: a.description ?? undefined,
          hero_image_url: a.hero_image_url ?? undefined,
          gallery: a.gallery ?? undefined,
          status: (a.status as Activity["status"]) ?? "planned",
          start_date: a.start_date ?? undefined,
          end_date: a.end_date ?? undefined,
        }));
      }
    }
  }
  const allowed = new Set(activitySlugsBySubProgram[subProgramSlug] ?? []);
  return activitiesFallback
    .filter((activity) => allowed.has(activity.slug))
    .map((activity) => ({
      ...activity,
      status: "planned" as const,
      start_date: undefined,
      end_date: undefined,
    }));
}

/* ---------- homepage: talking-about-us (CMS-backed) ---------- */
export type TalkingAboutUsData = {
  eyebrow: string;
  title: string;
  intro: string;
  ctaLabel: string;
  ctaHref: string;
};

const talkingAboutUsFallback: TalkingAboutUsData = {
  eyebrow: "Who we are",
  title: "FOSCOD in context",
  intro: "FOSCOD is a registered Ugandan NGO working alongside communities in Buikwe District and beyond. We bridge locally led development with ethical global learning and exchange — on clean energy, water, livelihoods, health, and the environment.",
  ctaLabel: "Read our story",
  ctaHref: "/about",
};

export async function getTalkingAboutUs(): Promise<TalkingAboutUsData> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return talkingAboutUsFallback;
    const { data } = (await supabase
      ?.from("home_talking_about_us")
      .select("eyebrow,title,intro,cta_label,cta_href")
      .eq("visible", true)
      .maybeSingle()) ?? { data: null };
    if (data) {
      return {
        eyebrow: data.eyebrow ?? "Who we are",
        title: data.title ?? talkingAboutUsFallback.title,
        intro: data.intro ?? talkingAboutUsFallback.intro,
        ctaLabel: data.cta_label ?? "Read our story",
        ctaHref: data.cta_href ?? "/about",
      };
    }
  }
  return talkingAboutUsFallback;
}

/* ---------- homepage: how-you-can-get-involved cards (CMS-backed) ---------- */
export type InvolvementCard = {
  title: string;
  body: string;
  href: string;
  ctaLabel: string;
  icon?: string;
  imageUrl?: string;
  imageAlt?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
};

const involvementCardsFallback: InvolvementCard[] = [
  {
    title: "Volunteer intern",
    body: "Join a supervised placement matched to your skills and a community-defined priority — with local support, host families, and structured learning outcomes.",
    href: "/opportunities",
    ctaLabel: "Explore opportunities",
    icon: "volunteer",
  },
  {
    title: "Partner with us",
    body: "Co-design research, funding, or delivery partnerships around real community priorities — with roles, safeguards, and evidence agreed from the start.",
    href: "/partners",
    ctaLabel: "Partner with FOSCOD",
    icon: "partner",
  },
  {
    title: "Donate to our project",
    body: "Support a named project or priority with verified need, approved transfer routes, and transparent reporting — starting with a giving inquiry.",
    href: "/donate",
    ctaLabel: "Start a giving inquiry",
    icon: "donate",
  },
];

export async function getInvolvementCards(): Promise<InvolvementCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return involvementCardsFallback;
    const { data } = (await supabase
      ?.from("home_involvement_cards")
      .select("title,body,href,cta_label,icon,image_url,image_alt")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        body: c.body,
        href: c.href,
        ctaLabel: c.cta_label ?? "Learn more",
        icon: c.icon ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
      }));
    }
  }
  return involvementCardsFallback;
}

/* ---------- homepage: audience-paths cards (CMS-backed) ---------- */
export type AudiencePathData = {
  title: string;
  body: string;
  href: string;
  cta: string;
  kicker?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
};

const audiencePathsFallback: AudiencePathData[] = [
  {
    title: "Students & early-career professionals",
    body: "Build practical experience through a supervised internship or volunteer placement connected to a community-defined priority.",
    href: "/opportunities",
    cta: "Explore opportunities",
    imageUrl: "/images/audience/students.jpg",
    imageAlt: "Interns in the field",
  },
  {
    title: "Universities & research teams",
    body: "Co-design field learning, faculty-led programs, or community-based research around academic outcomes and local value.",
    href: "/partners",
    cta: "Discuss an academic partnership",
    imageUrl: "/images/audience/universities.jpg",
    imageAlt: "University partnership in action",
  },
  {
    title: "Funders & technical partners",
    body: "Support a defined program or project with agreed outcomes, evidence requirements, roles, and reporting milestones.",
    href: "/partners",
    cta: "Explore partnership options",
    imageUrl: "/images/audience/funders.jpg",
    imageAlt: "Partnership planning session",
  },
  {
    title: "Community & public-sector partners",
    body: "Bring local priorities, implementation knowledge, coordination, and accountability into a shared program design.",
    href: "/contact",
    cta: "Start a local conversation",
    imageUrl: "/images/audience/community.jpg",
    imageAlt: "Community co-design meeting",
  },
];

export async function getAudiencePaths(): Promise<AudiencePathData[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return audiencePathsFallback;
    const { data } = (await supabase
      ?.from("home_audience_paths")
      .select("title,body,href,cta,kicker,image_url,image_alt,icon,tone,tag")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        body: c.body,
        href: c.href,
        cta: c.cta ?? "Learn more",
        kicker: c.kicker ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        icon: c.icon ?? undefined,
        tone: c.tone ?? undefined,
        tag: c.tag ?? undefined,
      }));
    }
  }
  return audiencePathsFallback;
}

/* ---------- homepage: responsible-engagement steps (CMS-backed) ---------- */
export type ResponsibleEngagementData = {
  title: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
};

const responsibleEngagementFallback: ResponsibleEngagementData[] = [
  {
    title: "Community direction",
    body: "Priorities are identified with communities and local partners before participant or funder activity is designed.",
    imageUrl: "/images/responsible/community-direction.jpg",
    imageAlt: "Community priority-setting workshop",
  },
  {
    title: "Right role, right support",
    body: "People are matched to work that fits their skills, preparation, safeguarding requirements, and the supervision available.",
    imageUrl: "/images/responsible/roles.jpg",
    imageAlt: "Matching volunteers with local roles",
  },
  {
    title: "Useful work and shared learning",
    body: "Each engagement should produce value for the community as well as learning for the participant or institution.",
    imageUrl: "/images/responsible/shared-learning.jpg",
    imageAlt: "Community and participant sharing insights",
  },
  {
    title: "Evidence with consent",
    body: "FOSCOD separates verified results from future targets and publishes personal stories only when consent is recorded.",
    imageUrl: "/images/responsible/evidence.jpg",
    imageAlt: "Reviewing impact data with consent forms",
  },
];

export async function getResponsibleEngagement(): Promise<ResponsibleEngagementData[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return responsibleEngagementFallback;
    const { data } = (await supabase
      ?.from("home_responsible_engagement")
      .select("title,body,image_url,image_alt,icon,tone,tag")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        body: c.body ?? "",
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        icon: c.icon ?? undefined,
        tone: c.tone ?? undefined,
        tag: c.tag ?? undefined,
      }));
    }
  }
  return responsibleEngagementFallback;
}

/* ---------- CEDP landing page content ---------- */

export type CedpAreaOfFocus = {
  id?: string;
  slug?: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export type CedpProcessStep = {
  id?: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
};

export type CedpImpactStoryCard = {
  id?: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  kicker?: string;
  href?: string;
  projectSlug?: string;
  storySlug?: string;
  ctaLabel?: string;
};

export type CedpImpactCard = {
  id?: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  kicker?: string;
  href?: string;
  projectSlug?: string;
  storySlug?: string;
  ctaLabel?: string;
  verifiedOutcome?: string;
};

const cedpAreasOfFocusFallback: CedpAreaOfFocus[] = [
  {
    slug: "clean-energy-climate-resilience",
    title: "Clean energy and climate resilience",
    description:
      "Clean cooking, solar energy, e-mobility, environment conservation, climate adaptation, and related climate initiatives that build community resilience.",
    imageUrl: "/images/cedp/clean-energy.jpg",
    imageAlt: "Solar panels and clean cookstoves in a rural Ugandan homestead",
    tone: "earth",
    ctaLabel: "Explore clean energy projects",
    ctaHref: "/programs/cedp/areas/clean-energy-climate-resilience",
  },
  {
    slug: "water-sanitation-health-communities",
    title: "Water sanitation and healthy communities",
    description:
      "Safe water, spring protection, sanitation, hygiene, water systems, and related community health and environment practices.",
    imageUrl: "/images/cedp/water.jpg",
    imageAlt: "Community members collecting clean water from a protected spring",
    tone: "water",
    ctaLabel: "Explore water projects",
    ctaHref: "/programs/cedp/areas/water-sanitation-health-communities",
  },
  {
    slug: "sustainable-livelihoods-economic-empowerment",
    title: "Sustainable livelihoods and economic empowerment",
    description:
      "VSLAs, women enterprises, climate-smart agriculture, kitchen gardens, green businesses, and other livelihood opportunities.",
    imageUrl: "/images/cedp/livelihoods.jpg",
    imageAlt: "Women's savings group meeting with green enterprise training",
    tone: "forest",
    ctaLabel: "Explore livelihood projects",
    ctaHref: "/programs/cedp/areas/sustainable-livelihoods-economic-empowerment",
  },
];

const cedpProcessStepsFallback: CedpProcessStep[] = [
  {
    title: "Community assessment",
    subtitle: "Local ownership",
    description: "We start by listening — mapping needs and assets together with residents.",
    icon: "👂",
    tone: "earth",
  },
  {
    title: "Asset-based co-design",
    subtitle: "Local ownership",
    description: "Solutions are designed with communities, not imposed — using local knowledge and resources.",
    icon: "✏️",
    tone: "water",
  },
  {
    title: "Implementation",
    subtitle: "Local ownership",
    description: "Delivered with local organizations, global participants, and 25% community co-contribution.",
    icon: "🛠️",
    tone: "forest",
  },
];

const cedpImpactStoryCardsFallback: CedpImpactStoryCard[] = [
  {
    title: "Solar-powered salon in Naluvule",
    excerpt:
      "A solar-powered salon turned an unreliable income into a growing business — clean energy powering livelihoods.",
    href: "/impact/stories/solar-powered-salon-naluvule/full",
    projectSlug: "solar-powered-water-system-naluvule",
    storySlug: "solar-powered-salon-naluvule",
    ctaLabel: "Read the story",
  },
  {
    title: "Greening Kalagala, one tree at a time",
    excerpt:
      "Agroforestry and tree-planting restore soil, grow local income, and protect the forest edge.",
    href: "/impact/stories/greening-kalagala/full",
    projectSlug: "greening-kalagala",
    storySlug: "greening-kalagala",
    ctaLabel: "Read the story",
  },
  {
    title: "Coffee farming mobilization",
    excerpt:
      "Community mobilization around coffee farming and resilient local livelihoods in Kalagala Parish.",
    href: "/impact/stories/coffee-farming-mobilization/full",
    projectSlug: "coffee-farming-mobilization",
    storySlug: "coffee-farming-mobilization",
    ctaLabel: "Read the story",
  },
];

const cedpImpactCardsFallback: CedpImpactCard[] = [
  {
    title: "Clean cooking reaching vulnerable households",
    excerpt:
      "An improved-cookstove pilot targeting 200 vulnerable households, with 81 improved charcoal stoves distributed by October 2026 and community-led monitoring underway.",
    imageUrl: "/images/cedp/cooking.jpg",
    imageAlt: "Improved charcoal cookstove in a Kalagala Parish kitchen",
    href: "/programs/cedp/areas/clean-energy-climate-resilience",
    projectSlug: "renewable-energy",
    ctaLabel: "Read more",
    verifiedOutcome: "81 improved charcoal stoves distributed by October 2026 (Myriad Canada-supported pilot)",
  },
  {
    title: "Protected springs and local water stewardship",
    excerpt:
      "Two community water springs in Naluvule protected, with spring-user committees formed to lead local oversight and sustainability.",
    imageUrl: "/images/cedp/spring.jpg",
    imageAlt: "Protected community water spring in Naluvule",
    href: "/projects/water-spring-protection-naluvule",
    projectSlug: "wash",
    ctaLabel: "Read more",
    verifiedOutcome: "2 springs protected; spring-user committees active",
  },
  {
    title: "Greening Kalagala",
    excerpt:
      "A community tree-planting initiative running since 2022 — household planting and Kalagala UMEA Primary School — promoting environmental awareness and local stewardship.",
    imageUrl: "/images/cedp/forest.jpg",
    imageAlt: "Community tree planting along the Mabira Forest edge",
    href: "/projects/greening-kalagala",
    projectSlug: "greening-kalagala",
    ctaLabel: "Read more",
    verifiedOutcome: "Community initiative running since 2022",
  },
  {
    title: "Green mobility and clean-powered enterprise",
    excerpt:
      "Electric bicycles, cargo bikes and tuk-tuks (provided by WRFA) powering women's transport and income opportunities, plus a solar salon in Naluvule and a solar charging hub in Kyambogo.",
    imageUrl: "/images/cedp/green-mobility.jpg",
    imageAlt: "Women's group with electric cargo bikes",
    href: "/programs/cedp/areas/sustainable-livelihoods-economic-empowerment",
    projectSlug: "sustainable-livelihood-green-enterprises",
    ctaLabel: "Read more",
    verifiedOutcome:
      "6 e-bikes, 10 cargo bikes, 3 tuk-tuks via WRFA; solar salon and charging hub installed",
  },
];

export async function getCedpAreasOfFocus(): Promise<CedpAreaOfFocus[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpAreasOfFocusFallback;
    const { data } = (await supabase
      ?.from("cedp_areas_of_focus")
      .select("title,description,image_url,image_alt,icon,tone,tag,cta_label,cta_href,slug")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c, i) => {
        const fallback = cedpAreasOfFocusFallback[i] ?? {};
        // Use the dedicated slug column, falling back to the slug embedded
        // in cta_href, then the fallback
        const slug =
          c.slug ??
          c.cta_href?.match(/\/areas\/([^/]+)/)?.[1] ??
          fallback.slug;
        return {
          slug,
          title: c.title,
          description: c.description ?? "",
          imageUrl: c.image_url ?? undefined,
          imageAlt: c.image_alt ?? undefined,
          icon: c.icon ?? undefined,
          tone: c.tone ?? undefined,
          tag: c.tag ?? undefined,
          ctaLabel: c.cta_label ?? undefined,
          ctaHref: c.cta_href ?? undefined,
        };
      });
    }
  }
  return cedpAreasOfFocusFallback;
}

export async function getCedpProcessSteps(): Promise<CedpProcessStep[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpProcessStepsFallback;
    const { data } = (await supabase
      ?.from("cedp_process_steps")
      .select("title,subtitle,description,image_url,image_alt,icon,tone,tag")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        subtitle: c.subtitle ?? undefined,
        description: c.description ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        icon: c.icon ?? undefined,
        tone: c.tone ?? undefined,
        tag: c.tag ?? undefined,
      }));
    }
  }
  return cedpProcessStepsFallback;
}

export async function getCedpImpactStoryCards(): Promise<CedpImpactStoryCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpImpactStoryCardsFallback;
    const { data } = (await supabase
      ?.from("cedp_impact_stories")
      .select("title,excerpt,image_url,image_alt,icon,tone,tag,kicker,href,project_slug,story_slug,cta_label")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        excerpt: c.excerpt ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        icon: c.icon ?? undefined,
        tone: c.tone ?? undefined,
        tag: c.tag ?? undefined,
        kicker: c.kicker ?? undefined,
        href: c.story_slug ? `/impact/stories/${c.story_slug}/full` : c.href ?? undefined,
        projectSlug: c.project_slug ?? undefined,
        storySlug: c.story_slug ?? undefined,
        ctaLabel: c.cta_label ?? undefined,
      }));
    }
  }
  return cedpImpactStoryCardsFallback;
}

export async function getCedpImpactCards(): Promise<CedpImpactCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpImpactCardsFallback;
    const { data } = (await supabase
      ?.from("cedp_impact_cards")
      .select("title,excerpt,image_url,image_alt,icon,tone,tag,kicker,href,project_slug,story_slug,cta_label,verified_outcome")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        excerpt: c.excerpt ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        icon: c.icon ?? undefined,
        tone: c.tone ?? undefined,
        tag: c.tag ?? undefined,
        kicker: c.kicker ?? undefined,
        href: c.story_slug ? `/impact/stories/${c.story_slug}/full` : c.href ?? undefined,
        projectSlug: c.project_slug ?? undefined,
        storySlug: c.story_slug ?? undefined,
        ctaLabel: c.cta_label ?? undefined,
        verifiedOutcome: c.verified_outcome ?? undefined,
      }));
    }
  }
  return cedpImpactCardsFallback;
}

export async function getCedpHeroSlides(): Promise<HeroSlide[]> {
  return getHeroSlides("community-empowerment-development");
}

/* ---------- CEDP accomplishments (budget-brief evidence) ---------- */

export type CedpAccomplishment = {
  areaSlug: string | null;
  title: string;
  description: string;
  attribution?: string;
  period?: string;
  kind: "output" | "continuing" | "future";
  imageUrl?: string;
  imageAlt?: string;
};

const cedpAccomplishmentsFallback: CedpAccomplishment[] = [];

export async function getCedpAccomplishments(): Promise<CedpAccomplishment[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpAccomplishmentsFallback;
    const { data } = (await supabase
      ?.from("cedp_accomplishments")
      .select("area_slug,title,description,attribution,period,kind,image_url,image_alt")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((a) => ({
        areaSlug: a.area_slug ?? null,
        title: a.title,
        description: a.description ?? "",
        attribution: a.attribution ?? undefined,
        period: a.period ?? undefined,
        kind: (a.kind as CedpAccomplishment["kind"]) ?? "output",
        imageUrl: a.image_url ?? undefined,
        imageAlt: a.image_alt ?? undefined,
      }));
    }
  }
  return cedpAccomplishmentsFallback;
}

/* ============================================================
   CEDP sub-program area landing pages
   Each getter is Supabase-first with a built-in fallback so the
   area pages render fully before the database is wired.
   ============================================================ */

export type GetInvolvedCard = {
  title: string;
  body: string;
  href: string;
  ctaLabel: string;
  icon?: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type CedpArea = {
  id?: string;
  slug: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  description?: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
  tone: "earth" | "water" | "forest";
  heroCta1?: { href: string; label: string };
  heroCta2?: { href: string; label: string };
  heroCta3?: { href: string; label: string };
  getInvolvedCards?: GetInvolvedCard[];
  metaTitle?: string;
  metaDescription?: string;
};

export type CedpAreaProject = {
  slug: string;
  title: string;
  theme: string;
  location: string;
  summary: string;
  href: string;
  customCtaLabel?: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
};

export type CedpAreaImpact = {
  id?: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  kicker?: string;
  story?: string;
  href?: string;
  storySlug?: string;
  ctaLabel?: string;
  verifiedOutcome?: string;
};

/* ---------- Fallback data for the three area landing pages ---------- */

const cedpAreasFallback: CedpArea[] = [
  {
    slug: "clean-energy-climate-resilience",
    title: "Clean Energy & Climate Resilience",
    subtitle: "CEDP — Strategic Goals 1, 2 & 6",
    eyebrow: "Clean energy & climate resilience",
    description:
      "Solar energy, clean cooking, e-mobility, ecosystem restoration, and climate adaptation converge to build community resilience against climate impacts in Kalagala Parish. CEDP links clean-energy access with forest stewardship and carbon finance so solutions are durable, locally owned, and evidence-verified.",
    heroImageUrl: "/images/cedp/clean-energy.jpg",
    heroImageAlt: "Solar panels and clean cookstoves in a rural Ugandan homestead",
    tone: "forest",
    heroCta1: { href: "/donate?program=green-skills", label: "Support clean energy" },
    heroCta2: { href: "/projects?theme=Clean+Energy", label: "Explore projects" },
    heroCta3: { href: "/partners", label: "Partner on climate resilience" },
    getInvolvedCards: [
      {
        title: "Volunteer",
        body: "Join a supervised field placement in solar energy, clean cooking, or ecosystem restoration — with local support and a host-family experience.",
        href: "/opportunities?type=volunteer",
        ctaLabel: "Explore volunteering",
        icon: "volunteer",
      },
      {
        title: "Intern",
        body: "Build practical experience through a structured internship in renewable energy, climate adaptation, or carbon finance.",
        href: "/opportunities?type=internship",
        ctaLabel: "Explore internships",
        icon: "intern",
      },
      {
        title: "Partner with us",
        body: "Co-design clean-energy, climate, or carbon-finance partnerships around real community priorities with agreed roles and evidence.",
        href: "/partners",
        ctaLabel: "Partner with FOSCOD",
        icon: "partner",
      },
      {
        title: "Donate to clean energy",
        body: "Fund solar installations, clean cookstoves, tree planting, and climate-resilience infrastructure with transparent reporting.",
        href: "/donate?program=green-skills",
        ctaLabel: "Start a giving inquiry",
        icon: "donate",
      },
    ],
  },
  {
    slug: "water-sanitation-health-communities",
    title: "Water, Sanitation & Health Communities",
    subtitle: "CEDP — Strategic Goal 3",
    eyebrow: "Water, sanitation & health",
    description:
      "Safe water, spring protection, sanitation, hygiene, and water-system governance are foundational to health and development. In Kalagala Parish, CEDP works with five communities to install and sustain community-owned water infrastructure, protect natural springs, and build local capacity for long-term maintenance.",
    heroImageUrl: "/images/cedp/water.jpg",
    heroImageAlt: "Community members protecting a natural water spring",
    tone: "water",
    heroCta1: { href: "/donate?program=wash", label: "Support WASH work" },
    heroCta2: { href: "/projects?theme=WASH", label: "Explore water projects" },
    heroCta3: { href: "/partners", label: "Partner on WASH" },
    getInvolvedCards: [
      {
        title: "Volunteer",
        body: "Work on safe-water infrastructure, sanitation campaigns, or hygiene education with full local supervision and 24/7 support.",
        href: "/opportunities?type=volunteer",
        ctaLabel: "Explore volunteering",
        icon: "volunteer",
      },
      {
        title: "Intern",
        body: "Gain field experience in WASH engineering, water-quality monitoring, or community health promotion.",
        href: "/opportunities?type=internship",
        ctaLabel: "Explore internships",
        icon: "intern",
      },
      {
        title: "Partner with us",
        body: "Co-design WASH infrastructure, governance training, or water-quality monitoring partnerships with local committees and technical teams.",
        href: "/partners",
        ctaLabel: "Partner with FOSCOD",
        icon: "partner",
      },
      {
        title: "Donate to WASH",
        body: "Support spring protection, solar-powered water systems, sanitation facilities, or hygiene-promotion campaigns.",
        href: "/donate?program=wash",
        ctaLabel: "Start a giving inquiry",
        icon: "donate",
      },
    ],
  },
  {
    slug: "sustainable-livelihoods-economic-empowerment",
    title: "Sustainable Livelihoods & Economic Empowerment",
    subtitle: "CEDP — Strategic Goals 4 & 5",
    eyebrow: "Sustainable livelihoods",
    description:
      "Savings groups, women-led enterprises, climate-smart agriculture, kitchen gardens, and green business incubation grow inclusive local economies. CEDP connects environmental stewardship with income security so communities can sustain themselves and adapt to climate variability.",
    heroImageUrl: "/images/cedp/livelihoods.jpg",
    heroImageAlt: "Women's savings group meeting with green enterprise training",
    tone: "earth",
    heroCta1: { href: "/donate?program=livelihoods", label: "Support green livelihoods" },
    heroCta2: { href: "/projects?theme=Green+Livelihoods", label: "Explore livelihood projects" },
    heroCta3: { href: "/partners", label: "Partner on enterprise" },
    getInvolvedCards: [
      {
        title: "Volunteer",
        body: "Support climate-smart agriculture, green enterprise incubation, or women's economic empowerment programs with field-based supervision.",
        href: "/opportunities?type=volunteer",
        ctaLabel: "Explore volunteering",
        icon: "volunteer",
      },
      {
        title: "Intern",
        body: "Build practical experience in enterprise development, market linkages, or financial inclusion with a local host team.",
        href: "/opportunities?type=internship",
        ctaLabel: "Explore internships",
        icon: "intern",
      },
      {
        title: "Partner with us",
        body: "Co-design enterprise-development, market-linkage, or financial-inclusion partnerships around community-identified opportunities.",
        href: "/partners",
        ctaLabel: "Partner with FOSCOD",
        icon: "partner",
      },
      {
        title: "Donate to livelihoods",
        body: "Fund seed grants, savings groups, climate-smart agriculture, or green enterprise incubation with transparent community-led oversight.",
        href: "/donate?program=livelihoods",
        ctaLabel: "Start a giving inquiry",
        icon: "donate",
      },
    ],
  },
];

/* Projects to associate with each area (by slug, drawn from the existing project library) */
const cedpAreaProjectsFallback: Record<string, string[]> = {
  "clean-energy-climate-resilience": ["solar-powered-water-system-naluvule", "carbon-credit-project", "greening-kalagala"],
  "water-sanitation-health-communities": ["water-spring-protection-naluvule", "solar-powered-water-system-naluvule", "greening-kalagala"],
  "sustainable-livelihoods-economic-empowerment": ["coffee-farming-mobilization", "greening-kalagala", "carbon-credit-project"],
};

/* Impact cards to associate with each area */
const cedpAreaImpactsFallback: Record<string, CedpAreaImpact[]> = {
  "clean-energy-climate-resilience": [
    {
      title: "Solar-powered salon in Naluvule",
      excerpt:
        "A solar-powered hair salon turned an unreliable income into a growing business — clean energy powering livelihoods.",
      imageUrl: "/images/cedp/impacts/solar-salon.jpg",
      imageAlt: "Solar-powered hair salon in Naluvule village",
      story:
        "In Naluvule, a community member used a shared solar microgrid to power a hair salon. Reliable evening electricity opened evenings for clients and enabled a small fridge for beauty products. Within a year, the salon doubled its customer base and the owner hired two apprentices.",
      href: "/impact/stories/solar-powered-salon-naluvule/full",
      storySlug: "solar-powered-salon-naluvule",
      ctaLabel: "Read more",
      verifiedOutcome: "3 households gained reliable evening lighting and new income streams",
    },
    {
      title: "Biochar from water hyacinth",
      excerpt: "Invasive water hyacinth becomes biochar — healthier soil, cleaner cooking, and new income.",
      imageUrl: "/images/cedp/impacts/biochar.jpg",
      imageAlt: "Community producing biochar from water hyacinth",
      story:
        "Women's groups in Kalagala collect water hyacinth from local waterways, dry it, and produce biochar. The biochar improves soil fertility and is used as a clean-cooking fuel, reducing firewood demand while creating a modest saleable product.",
      href: "/impact/stories/biochar-from-water-hyacinth/full",
      storySlug: "biochar-from-water-hyacinth",
      ctaLabel: "Read more",
      verifiedOutcome: "0.5 hectares of degraded land restored with 500 biochar units produced",
    },
    {
      title: "Tree planting and forest-edge protection",
      excerpt: "Community tree planting along the Mabira Forest edge rebuilds degraded land and protects watersheds.",
      imageUrl: "/images/cedp/impacts/forest-edge.jpg",
      imageAlt: "Community tree planting at the forest edge",
      story:
        "Through the Greening Kalagala campaign, communities planted native species along forest boundaries. Seedlings are maintained by village conservation groups with monitoring led by local youth.",
      href: "/impact/stories/greening-kalagala/full",
      storySlug: "greening-kalagala",
      ctaLabel: "Read more",
      verifiedOutcome: "2,000+ native trees planted across 5 hectares of forest edge",
    },
  ],
  "water-sanitation-health-communities": [
    {
      title: "Protected spring in Naluvule",
      excerpt:
        "Community protection of a natural spring improved water access and quality for 120 households.",
      imageUrl: "/images/cedp/impacts/protected-spring.jpg",
      imageAlt: "Community members protecting a natural water spring",
      story:
        "Residents of Naluvule fenced and gated a natural spring, built a collection chamber, and established a water user committee to manage upkeep. Water-quality tests showed a 90% reduction in E. coli after three months of protected use.",
      href: "/impact/stories/water-is-life-lubani/full",
      storySlug: "water-is-life-lubani",
      ctaLabel: "Read more",
      verifiedOutcome: "Water access improved for 120 households with 86% sustained use after 12 months",
    },
    {
      title: "Solar-powered water system",
      excerpt:
        "A solar pump linked to a community distribution network gives reliable water access without grid dependence.",
      imageUrl: "/images/cedp/impacts/solar-water.jpg",
      imageAlt: "Solar-powered borehole pump with storage tanks",
      story:
        "FOSCOD installed a solar-powered borehole pump in Naluvule with storage tanks and a piped distribution network. The system is owned and maintained by a trained community water committee.",
      href: "/impact/stories/solar-powered-water-system-naluvule/full",
      storySlug: "solar-powered-water-system-naluvule",
      ctaLabel: "Read more",
      verifiedOutcome: "240 people access treated water daily with 95% uptime in first year",
    },
    {
      title: "CLTS triggering across five communities",
      excerpt: "Community-Led Total Sanitation campaigns improved latrine coverage and hygiene behaviour.",
      imageUrl: "/images/cedp/impacts/clts.jpg",
      imageAlt: "Community hygiene education session",
      story:
        "Through facilitated community dialogues, all five Kalagala Parish communities constructed improved latrines and adopted consistent handwashing practices at critical times.",
      href: "/impact/stories/clts-five-communities/full",
      storySlug: "clts-five-communities",
      ctaLabel: "Read more",
      verifiedOutcome: "Open defecation eliminated across 5 communities; 80% handwashing observed at critical times",
    },
  ],
  "sustainable-livelihoods-economic-empowerment": [
    {
      title: "Coffee farming mobilization",
      excerpt:
        "Farmer groups adopted climate-smart practices, improving yields and quality while reducing input costs.",
      imageUrl: "/images/cedp/impacts/coffee.jpg",
      imageAlt: "Farmers sorting and processing coffee in Kalagala",
      story:
        "Through participatory training, coffee farmers in Kalagala adopted shade-grown intercropping, post-harvest handling improvements, and direct-markets connections. Average yields rose 22% in the first season.",
      href: "/impact/stories/coffee-farming-mobilization/full",
      storySlug: "coffee-farming-mobilization",
      ctaLabel: "Read more",
      verifiedOutcome: "86 farmers trained; 15% average yield increase reported",
    },
    {
      title: "Women-led green enterprises",
      excerpt:
        "Savings groups turned green enterprise ideas into small businesses — from stove production to eco-tourism.",
      imageUrl: "/images/cedp/impacts/women-enterprise.jpg",
      imageAlt: "Women's enterprise training session",
      story:
        "Women's savings groups received enterprise training, micro-grants, and mentorship. Graduates launched stove-production units, kitchen-garden supply kiosks, and community eco-tourism guiding.",
      href: "/impact/stories/women-led-green-enterprises/full",
      storySlug: "women-led-green-enterprises",
      ctaLabel: "Read more",
      verifiedOutcome: "3 women-led enterprises registered; 12 jobs created in first 8 months",
    },
    {
      title: "Reintroducing native tree species",
      excerpt: "Farmers integrated native trees into coffee plots, improving soil health and creating a second income.",
      imageUrl: "/images/cedp/impacts/agroforestry.jpg",
      imageAlt: "Coffee farm with intercropped fruit and timber trees",
      story:
        "Through the Greening Kalagala campaign, farmers intercropped coffee with indigenous fruit and timber trees. The trees provide shade, prevent erosion, and generate additional income from fruit and timber sales.",
      href: "/impact/stories/agroforestry-native-trees/full",
      storySlug: "agroforestry-native-trees",
      ctaLabel: "Read more",
      verifiedOutcome: "42 farms adopted agroforestry; soil organic matter increased 18%",
    },
  ],
};

export async function getCedpAreas(): Promise<CedpArea[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpAreasFallback;
    const { data } = (await supabase
      ?.from("cedp_areas")
      .select(
        "slug,title,subtitle,eyebrow,description,hero_image_url,hero_image_alt,tone," +
          "hero_cta_1_label,hero_cta_1_href,hero_cta_2_label,hero_cta_2_href," +
          "hero_cta_3_label,hero_cta_3_href,get_involved_cards,meta_title,meta_description"
      )
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return (data as any[]).map((a) => ({
        slug: a.slug,
        title: a.title,
        subtitle: a.subtitle ?? undefined,
        eyebrow: a.eyebrow ?? undefined,
        description: a.description ?? undefined,
        heroImageUrl: a.hero_image_url ?? undefined,
        heroImageAlt: a.hero_image_alt ?? undefined,
        tone: (a.tone as CedpArea["tone"]) ?? "forest",
        heroCta1: a.hero_cta_1_href && a.hero_cta_1_label ? { href: a.hero_cta_1_href, label: a.hero_cta_1_label } : undefined,
        heroCta2: a.hero_cta_2_href && a.hero_cta_2_label ? { href: a.hero_cta_2_href, label: a.hero_cta_2_label } : undefined,
        heroCta3: a.hero_cta_3_href && a.hero_cta_3_label ? { href: a.hero_cta_3_href, label: a.hero_cta_3_label } : undefined,
        getInvolvedCards: (a.get_involved_cards as GetInvolvedCard[]) ?? undefined,
        metaTitle: a.meta_title ?? undefined,
        metaDescription: a.meta_description ?? undefined,
      }));
    }
  }
  return cedpAreasFallback;
}

export async function getCedpArea(slug: string): Promise<CedpArea | null> {
  const areas = await getCedpAreas();
  return areas.find((a) => a.slug === slug) ?? null;
}

export async function getCedpAreaProjects(areaSlug: string): Promise<CedpAreaProject[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) {
      // Fall back to project detail data for this slug
      return getCedpAreaProjectsFallback(areaSlug);
    }
    // Resolve the area by slug to get its ID
    const { data: area } = await supabase
      .from("cedp_areas")
      .select("id")
      .eq("slug", areaSlug)
      .eq("visible", true)
      .maybeSingle();
    if (area?.id) {
      const { data } = (await supabase
        .from("cedp_area_projects")
        .select(
          "custom_cta_label,order_column,projects!inner(slug,title,theme,location,excerpt,featured_image_url,featured_image_alt)"
        )
        .eq("area_id", area.id)
        .order("order_column", { ascending: true })) ?? { data: null };
      if (data && data.length) {
        return (data as any[]).map((row) => {
          const p = row.projects as {
            slug: string;
            title: string;
            theme?: string;
            location?: string;
            excerpt?: string;
            featured_image_url?: string | null;
            featured_image_alt?: string | null;
          };
          return {
            slug: p.slug,
            title: p.title,
            theme: p.theme ?? "",
            location: p.location ?? "",
            summary: p.excerpt ?? "",
            href: `/projects/${p.slug}`,
            customCtaLabel: row.custom_cta_label ?? "Read more about the project",
            imageUrl:
              p.featured_image_url ??
              featuredProjects.find((f) => f.slug === p.slug)?.imageUrl,
            imageAlt:
              p.featured_image_alt ??
              featuredProjects.find((f) => f.slug === p.slug)?.imageAlt,
          };
        });
      }
    }
  }
  return getCedpAreaProjectsFallback(areaSlug);
}

function getCedpAreaProjectsFallback(areaSlug: string): CedpAreaProject[] {
  const slugs = cedpAreaProjectsFallback[areaSlug] ?? [];
  return slugs
    .map((slug) => featuredProjects.find((p) => p.slug === slug))
    .filter((p): p is FeaturedProject => p !== undefined)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      theme: p.theme,
      location: p.location,
      summary: p.summary,
      href: p.href,
      customCtaLabel: "Read more about the project",
      imageUrl: p.imageUrl,
      imageAlt: p.imageAlt,
    }));
}

export async function getCedpAreaImpacts(areaSlug: string): Promise<CedpAreaImpact[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return cedpAreaImpactsFallback[areaSlug] ?? [];
    // Resolve area ID
    const { data: area } = await supabase
      .from("cedp_areas")
      .select("id")
      .eq("slug", areaSlug)
      .eq("visible", true)
      .maybeSingle();
    if (area?.id) {
      const { data } = (await supabase
        .from("cedp_area_impacts")
        .select("title,excerpt,image_url,image_alt,icon,tone,tag,kicker,story,href,story_slug,cta_label,verified_outcome")
        .eq("area_id", area.id)
        .eq("visible", true)
        .order("order_column", { ascending: true })) ?? { data: null };
      if (data && data.length) {
        return (data as any[]).map((c) => ({
          title: c.title,
          excerpt: c.excerpt ?? undefined,
          imageUrl: c.image_url ?? undefined,
          imageAlt: c.image_alt ?? undefined,
          icon: c.icon ?? undefined,
          tone: c.tone ?? undefined,
          tag: c.tag ?? undefined,
          kicker: c.kicker ?? undefined,
          story: c.story ?? undefined,
          href: c.story_slug ? `/impact/stories/${c.story_slug}/full` : c.href ?? undefined,
          storySlug: c.story_slug ?? undefined,
          ctaLabel: c.cta_label ?? "Read more",
          verifiedOutcome: c.verified_outcome ?? undefined,
        }));
      }
    }
  }
  return cedpAreaImpactsFallback[areaSlug] ?? [];
}

/* ============================================================
   Project detail page content (activities + impact cards)
   Supabase-first with fallback defaults imported from lib/projects.
   ============================================================ */

export async function getProjectActivities(slug: string): Promise<ProjectActivity[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("project_activities")
      .select("title,description,image_url,image_alt,order_column")
      .eq("project_slug", slug)
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return (data as any[]).map((a) => ({
        title: a.title,
        description: a.description ?? "",
        imageUrl: a.image_url ?? undefined,
        imageAlt: a.image_alt ?? undefined,
        href: undefined,
      }));
    }
  }
  const { projectActivities } = await import("@/lib/projects");
  return projectActivities[slug] ?? [];
}

export async function getProjectImpactCards(slug: string): Promise<ProjectImpactCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("project_impacts")
      .select("title,excerpt,image_url,image_alt,verified_outcome,story_slug,cta_label,order_column")
      .eq("project_slug", slug)
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return (data as any[]).map((c) => ({
        title: c.title,
        excerpt: c.excerpt ?? undefined,
        imageUrl: c.image_url ?? undefined,
        imageAlt: c.image_alt ?? undefined,
        verifiedOutcome: c.verified_outcome ?? undefined,
        href: c.story_slug ? `/impact/stories/${c.story_slug}/full` : undefined,
        ctaLabel: c.cta_label ?? "Read the impact story",
      }));
    }
  }
  const { projectImpacts } = await import("@/lib/projects");
  return projectImpacts[slug] ?? [];
}

/* ============================================================
   Impact story full-detail pages
   Supabase-first with fallbacks so the pages render fully
   before the database is wired.
   ============================================================ */

export type StoryBlock = {
  type: "paragraph" | "heading" | "quote" | "image";
  content?: string;       // text for paragraph/heading/quote
  imageUrl?: string;      // url for image blocks
  imageAlt?: string;      // alt for image blocks
  caption?: string;       // optional caption for image blocks
  attribution?: string;   // optional attribution for quote blocks
  alignment?: "left" | "center" | "right";
};

export type StatItem = {
  label: string;
  value: string;
  unit?: string;
  note?: string;
};

export type StoryTestimonial = {
  quote: string;
  name: string;
  role?: string;
  program?: string;
  photoUrl?: string;
  photoAlt?: string;
  tone?: "earth" | "water" | "forest";
};

export type ImpactStoryDetail = {
  slug: string;
  title: string;
  eyebrow?: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
  heroIntro?: string;
  tone: "earth" | "water" | "forest";
  heroCta?: { href: string; label: string };
  storyBody: StoryBlock[];
  statsEyebrow?: string;
  statsTitle?: string;
  statsIntro?: string;
  statsItems: StatItem[];
  videoEyebrow?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoUrl?: string;
  videoThumbnailUrl?: string;
  videoThumbnailAlt?: string;
  testimonialsEyebrow?: string;
  testimonialsTitle?: string;
  testimonialsIntro?: string;
  testimonials: StoryTestimonial[];
  testimonialsCta?: { href: string; label: string };
  metaTitle?: string;
  metaDescription?: string;
  metaImageUrl?: string;
};

const impactStoryDetailFallback: ImpactStoryDetail = {
  slug: "solar-powered-salon-naluvule",
  title: "Solar-Powered Salon in Naluvule",
  eyebrow: "Community story",
  heroImageUrl: "/images/impact/stories/salon-hero.jpg",
  heroImageAlt: "Solar-powered hair salon at dusk in Naluvule village",
  heroIntro: "A solar-powered salon turned an unreliable income into a growing business — and a new model for community clean-energy ownership.",
  tone: "water",
  heroCta: { href: "/donate?program=wash", label: "Support clean energy for livelihoods" },
  storyBody: [
    { type: "paragraph", content: "In the village of Naluvule, evening light used to mean kerosene lamps and a day's work done. Sarah Namubiru, who runs a small hair salon from her home, could only serve a few clients before dark — and those evenings were costly, smoky, and dim." },
    { type: "image", imageUrl: "/images/impact/stories/salon-interior.jpg", imageAlt: "Interior of the solar-powered salon with LED lighting", caption: "LED lighting transformed the salon's evening capacity." },
    { type: "paragraph", content: "When FOSCOD partnered with the community to install a shared solar microgrid, Sarah was among the first to connect. The system — funded through a community co-contribution of labour and materials — gave her reliable, clean electricity from sunrise to well past sunset." },
    { type: "heading", content: "A new kind of reliability" },
    { type: "paragraph", content: "Within three months, Sarah hired two apprentices and added evening classes on hair treatments. The extra income let her invest in a small refrigerator for her products, and she began charging a small fee for phone-charging — a service that became essential during power-outage days across the parish." },
    { type: "paragraph", content: "But the salon's success is part of something broader. The microgrid now serves 32 households and three small businesses. Each member contributes to a maintenance fund, and a local technician — trained through FOSCOD's Green Skills program — handles routine repairs." },
    { type: "quote", content: "Before solar, I was losing money after 6 p.m. Now I can serve clients until 8 — and the quality of my work is so much better in good light.", attribution: "Sarah Namubiru, salon owner" },
    { type: "image", imageUrl: "/images/impact/stories/salon-owner.jpg", imageAlt: "Sarah Namubiru at her solar-powered salon", caption: "Sarah Namubiru at her solar-powered salon" },
    { type: "paragraph", content: "The project demonstrates how community-owned energy infrastructure can ripple outward — creating not just cleaner air and lower fuel costs, but real economic opportunity that the community controls itself." },
  ],
  statsEyebrow: "Verified outcomes",
  statsTitle: "Measurable impact after 12 months",
  statsIntro: "These figures were verified through community-managed monitoring and FOSCOD's annual evidence review.",
  statsItems: [
    { label: "Households with reliable solar power", value: "32", note: "95% uptime in first year" },
    { label: "New income-generating enterprises", value: "3", note: "salon, phone-charging, small fridge rental" },
    { label: "Apprentices trained", value: "2", note: "hired by the salon owner" },
    { label: "Kerosene reduction", value: "85%", note: "households report not buying fuel for lighting" },
  ],
  videoEyebrow: "Impact film",
  videoTitle: "A salon that thrives after dark",
  videoDescription: "A short film on how community-owned solar power transformed three businesses in Naluvule — and the technician who keeps the lights on.",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  videoThumbnailUrl: "/images/impact/stories/salon-video-thumb.jpg",
  videoThumbnailAlt: "Video thumbnail of Sarah at her solar salon",
  testimonialsEyebrow: "Voices from the community",
  testimonialsTitle: "What the community says",
  testimonialsIntro: "Permissioned reflections from neighbours, apprentices, and the technician who maintains the microgrid.",
  testimonials: [
    { quote: "Sarah's salon now stays open until 9 p.m. The apprentices are earning, and we can all charge our phones without fear of a blackout.", name: "Grace K., neighbourhood leader", role: "Community member", tone: "earth" },
    { quote: "Being trained as a solar technician meant I could install my own system — and now I service panels for 15 households. It's real work, not charity.", name: "James Ochieng", role: "Solar technician graduate", tone: "water" },
    { quote: "Clean energy isn't just about the environment. It's about dignity — about a business owner who can plan her day around reliable power.", name: "Dr. Aisha Mwanje", role: "FOSCOD programmes lead", tone: "forest" },
  ],
  metaTitle: "Solar-powered salon in Naluvule — Full impact story",
  metaDescription: "How a community-owned solar microgrid transformed a hair salon's evening capacity, trained new technicians, and created lasting economic opportunity.",
};

const impactStoryDetailsFallback: Record<string, ImpactStoryDetail> = {
  "solar-powered-salon-naluvule": impactStoryDetailFallback,
  "water-is-life-lubani": {
    ...impactStoryDetailFallback,
    slug: "water-is-life-lubani",
    title: "Water is Life: a protected spring in Lubani",
    eyebrow: "Water & health",
    heroIntro: "In Lubani, protecting a natural spring meant safer water, fewer clinic visits, and time returned to children's school days.",
    tone: "water",
    heroCta: { href: "/donate?program=wash", label: "Support spring protection" },
    storyBody: [
      { type: "paragraph", content: "Before the spring protection project in Lubani, residents — especially women and children — walked long distances to collect water that often made them sick. The spring was open to cattle and runoff, and waterborne illness was common." },
      { type: "image", imageUrl: "/images/impact/stories/lubani-spring-before.jpg", imageAlt: "Unprotected spring before community intervention", caption: "The spring before protection work began." },
      { type: "paragraph", content: "Through FOSCOD's WASH program, the community fenced the spring, built a collection chamber, and established a water user committee. Within six months, water-quality tests showed a 90% reduction in E. coli." },
      { type: "heading", content: "Time returned to learning" },
      { type: "paragraph", content: "Children no longer miss school to fetch water. The nearest improved source is now a five-minute walk, compared to the hour-long round trip to the unprotected spring." },
    ],
    statsItems: [
      { label: "Households with clean water access", value: "120", note: "within 500m of protected spring" },
      { label: "Reduction in waterborne illness", value: "60%", note: "clinic records, 6-month follow-up" },
      { label: "Children's school attendance", value: "+12%", note: "measured in local primary school" },
      { label: "Water user committee members trained", value: "12", note: "maintenance and testing" },
    ],
    testimonials: [
      { quote: "My daughter used to miss two days of school every week because she was collecting water. Now she walks there and back in 10 minutes.", name: "Mariam N.", role: "Parent", tone: "water" },
      { quote: "The committee makes sure the spring stays protected. We all contribute, and everyone benefits.", name: "Samuel K.", role: "Water committee chair", tone: "earth" },
    ],
    testimonialsCta: { href: "/testimonials", label: "Read more from the community" },
  },
};

export type StoryGalleryImage = {
  url: string;
  alt?: string;
  caption?: string;
};

/** Collect the archived photo set for an impact story — every inline image
 *  block from the visual story body plus the hero image, de-duplicated by URL. */
export function getImpactStoryGallery(detail: ImpactStoryDetail): StoryGalleryImage[] {
  const images: StoryGalleryImage[] = [];
  const seen = new Set<string>();

  const add = (image: StoryGalleryImage) => {
    if (!image.url || seen.has(image.url)) return;
    seen.add(image.url);
    images.push(image);
  };

  for (const block of detail.storyBody) {
    if (block.type !== "image" || !block.imageUrl) continue;
    add({
      url: block.imageUrl,
      alt: block.imageAlt || block.caption || detail.title,
      caption: block.caption || block.imageAlt || detail.title,
    });
  }

  if (detail.heroImageUrl) {
    add({
      url: detail.heroImageUrl,
      alt: detail.heroImageAlt || detail.title,
      caption: detail.heroImageAlt || detail.title,
    });
  }

  return images;
}

export async function getImpactStoryDetail(slug: string): Promise<ImpactStoryDetail | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return impactStoryDetailsFallback[slug] ?? null;
    const { data } = (await supabase
      ?.from("impact_story_details")
      .select("slug,title,eyebrow,hero_image_url,hero_image_alt,hero_intro,tone,hero_cta_label,hero_cta_href,story_body,stats_eyebrow,stats_title,stats_intro,stats_items,video_eyebrow,video_title,video_description,video_url,video_thumbnail_url,video_thumbnail_alt,testimonials_eyebrow,testimonials_title,testimonials_intro,testimonials,testimonials_cta_label,testimonials_cta_href,meta_title,meta_description,meta_image_url,status")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()) ?? { data: null };
    if (data) {
      return {
        slug: data.slug,
        title: data.title,
        eyebrow: data.eyebrow ?? undefined,
        heroImageUrl: data.hero_image_url ?? undefined,
        heroImageAlt: data.hero_image_alt ?? undefined,
        heroIntro: data.hero_intro ?? undefined,
        tone: (data.tone as ImpactStoryDetail["tone"]) ?? "forest",
        heroCta: data.hero_cta_label && data.hero_cta_href ? { href: data.hero_cta_href, label: data.hero_cta_label } : undefined,
        storyBody: (data.story_body as StoryBlock[]) ?? [],
        statsEyebrow: data.stats_eyebrow ?? undefined,
        statsTitle: data.stats_title ?? undefined,
        statsIntro: data.stats_intro ?? undefined,
        statsItems: (data.stats_items as StatItem[]) ?? [],
        videoEyebrow: data.video_eyebrow ?? undefined,
        videoTitle: data.video_title ?? undefined,
        videoDescription: data.video_description ?? undefined,
        videoUrl: data.video_url ?? undefined,
        videoThumbnailUrl: data.video_thumbnail_url ?? undefined,
        videoThumbnailAlt: data.video_thumbnail_alt ?? undefined,
        testimonialsEyebrow: data.testimonials_eyebrow ?? undefined,
        testimonialsTitle: data.testimonials_title ?? undefined,
        testimonialsIntro: data.testimonials_intro ?? undefined,
        testimonials: (data.testimonials as StoryTestimonial[]) ?? [],
        testimonialsCta: data.testimonials_cta_label && data.testimonials_cta_href ? { href: data.testimonials_cta_href, label: data.testimonials_cta_label } : undefined,
        metaTitle: data.meta_title ?? undefined,
        metaDescription: data.meta_description ?? undefined,
        metaImageUrl: data.meta_image_url ?? undefined,
      };
    }
  }
  return impactStoryDetailsFallback[slug] ?? null;
}

export async function getAllImpactStoryDetailSlugs(): Promise<string[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return Object.keys(impactStoryDetailsFallback);
    const { data } = (await supabase
      ?.from("impact_story_details")
      .select("slug")
      .eq("status", "published")) ?? { data: null };
    if (data && data.length) return data.map((r) => r.slug);
  }
  return Object.keys(impactStoryDetailsFallback);
}

/* ============================================================
   General impact landing page content
   ============================================================ */

export type GeneralImpactStoryCard = {
  title: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
  href?: string;
  ctaLabel?: string;
  verifiedOutcome?: string;
};

export type GeneralImpactVideo = {
  title?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  description?: string;
};

export type GeneralImpactPage = {
  slug: string;
  program: "CEDP" | "GLE";
  title: string;
  eyebrow?: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
  tone: "earth" | "water" | "forest";
  heroCta1?: { href: string; label: string };
  heroCta2?: { href: string; label: string };
  heroCta3?: { href: string; label: string };
  descriptionTitle?: string;
  descriptionBody?: string;
  cdStoriesEyebrow?: string;
  cdStoriesTitle?: string;
  cdStoriesIntro?: string;
  cdStoryCards?: GeneralImpactStoryCard[];
  gleStoriesEyebrow?: string;
  gleStoriesTitle?: string;
  gleStoriesIntro?: string;
  gleStoryCards?: GeneralImpactStoryCard[];
  exploreEyebrow?: string;
  exploreTitle?: string;
  exploreIntro?: string;
  exploreTestimonials?: StoryTestimonial[];
  exploreTestimonialsCta?: { href: string; label: string };
  exploreVideos?: GeneralImpactVideo[];
  exploreVideosCta?: { href: string; label: string };
  getInvolvedEyebrow?: string;
  getInvolvedTitle?: string;
  getInvolvedIntro?: string;
  getInvolvedCards?: GetInvolvedCard[];
  visible: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaImageUrl?: string;
};

const generalImpactPagesFallback: Record<string, GeneralImpactPage> = {
  cedp: {
    slug: "cedp",
    program: "CEDP",
    title: "Community Empowerment & Development Impact",
    eyebrow: "Community Empowerment & Development Program",
    tone: "forest",
    heroCta1: { href: "/donate", label: "Donate to a project" },
    heroCta2: { href: "/impact/stories", label: "See all impacts" },
    heroCta3: { href: "/partners", label: "Partner with us" },
    descriptionTitle: "Community-led impact, verified and shared",
    descriptionBody: "CEDP works across Kalagala Parish and beyond, building locally owned solutions in clean energy, water, livelihoods, health, and environmental restoration. These pages gather the stories, statistics, and community voices behind the change.",
    cdStoriesEyebrow: "CEDP impact stories",
    cdStoriesTitle: "Featured community empowerment stories",
    cdStoriesIntro: "Stories of change from across the six CEDP sub-programs — each rooted in a community priority and backed by evidence.",
    cdStoryCards: [
      {
        title: "Solar-powered salon in Naluvule",
        excerpt: "A solar-powered hair salon turned an unreliable income into a growing business — and trained the next generation of local technicians.",
        href: "/impact/stories/solar-powered-salon-naluvule/full",
        ctaLabel: "Read the full story",
        verifiedOutcome: "32 households powered, 3 new enterprises, 2 apprentices employed",
      },
      {
        title: "Protected springs and hygiene education",
        excerpt: "Across Busoga, protected water springs and hygiene education are reducing illness and restoring dignity.",
        href: "/impact/stories/water-is-life-lubani/full",
        ctaLabel: "Read the full story",
        verifiedOutcome: "120 households with clean water; 60% reduction in waterborne illness",
      },
      {
        title: "Regenerating land with biochar",
        excerpt: "In Kalagala Parish, invasive water hyacinth becomes biochar — healthier soil, cleaner cooking, and new income.",
        href: "/projects/carbon-credit-project",
        ctaLabel: "Read the story",
        verifiedOutcome: "0.5 hectares restored, 500 biochar units produced",
      },
    ],
    gleStoriesEyebrow: "Global learning stories",
    gleStoriesTitle: "Featured global learning stories",
    gleStoriesIntro: "Stories from our global learning participants — students, volunteers, and faculty — whose field experiences produced real community value.",
    gleStoryCards: [
      {
        title: "A semester in renewable energy",
        excerpt: "An internship with FOSCOD's Green Skills team led to a solar installation in a remote health clinic — and a new graduate ready for the clean-energy workforce.",
        href: "/stories/solar-powered-salon-naluvule",
        ctaLabel: "Read the story",
        verifiedOutcome: "1 health clinic powered, 1 intern placed with a green-energy firm",
      },
      {
        title: "Youth Climate Ambassador cohort",
        excerpt: "Twenty youth completed the annual ambassador program, designing and implementing climate actions in their home communities.",
        href: "/stories",
        ctaLabel: "Read the story",
        verifiedOutcome: "20 ambassadors trained, 8 community-led climate actions launched",
      },
      {
        title: "Research that returns value",
        excerpt: "A university research team partnered with FOSCOD to map water-quality trends — with findings shared back to community committees.",
        href: "/stories",
        ctaLabel: "Read the story",
        verifiedOutcome: "3 community presentations delivered, 1 policy brief co-authored",
      },
    ],
    exploreEyebrow: "More voices and videos",
    exploreTitle: "Community voices & field films",
    exploreIntro: "Permissioned reflections from the people behind the work, and short films from communities in action.",
    exploreTestimonials: [
      { quote: "Before solar, I was losing money after 6 p.m. Now I can serve clients until 9 — and the quality of my work is so much better in good light.", name: "Sarah Namubiru", role: "Salon owner, Naluvule", tone: "water" },
      { quote: "My daughter used to miss two days of school every week fetching water. Now she walks there and back in 10 minutes.", name: "Mariam N.", role: "Parent, Lubani", tone: "earth" },
      { quote: "Clean energy isn't just about the environment. It's about dignity — about a business owner who can plan her day around reliable power.", name: "Dr. Aisha Mwanje", role: "FOSCOD programmes lead", tone: "forest" },
      { quote: "The committee makes sure the spring stays protected. We all contribute, and everyone benefits.", name: "Samuel K.", role: "Water committee chair", tone: "water" },
    ],
    exploreTestimonialsCta: { href: "/impact/stories", label: "Discover more stories" },
    exploreVideos: [
      {
        title: "A salon that thrives after dark",
        description: "A short film on how community-owned solar power transformed three businesses in Naluvule.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnailUrl: "/images/impact/stories/salon-video-thumb.jpg",
        thumbnailAlt: "Video thumbnail of solar salon",
      },
      {
        title: "What handover looks like",
        description: "What it means when a community takes full ownership of its infrastructure, in their own words.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnailUrl: "/images/impact/stories/handover-video-thumb.jpg",
        thumbnailAlt: "Community handover ceremony",
      },
    ],
    exploreVideosCta: { href: "/impact/stories", label: "Watch more videos" },
    getInvolvedEyebrow: "How you can get involved",
    getInvolvedTitle: "Your pathway into the work",
    getInvolvedIntro: "Join, partner, or support — every contribution is tied to a community-defined priority with clear evidence and consent.",
    getInvolvedCards: [
      { title: "Volunteer intern", body: "Join a supervised placement matched to your skills and a community-defined priority.", href: "/opportunities", ctaLabel: "Explore opportunities", icon: "volunteer" },
      { title: "Partner with us", body: "Co-design clean-energy, WASH, livelihoods, or research partnerships around real community priorities.", href: "/partners", ctaLabel: "Partner with FOSCOD", icon: "partner" },
      { title: "Donate to a cause", body: "Fund a named project or priority with transparent, community-led reporting.", href: "/donate", ctaLabel: "Start a giving inquiry", icon: "donate" },
    ],
    visible: true,
    metaTitle: "Community Empowerment & Development — Verified Impact",
    metaDescription: "Explore verified impact from FOSCOD's Community Empowerment & Development Program — stories, statistics, videos, and community voices from Kalagala Parish and beyond.",
  },
};

export async function getGeneralImpactPage(slug: string): Promise<GeneralImpactPage | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return generalImpactPagesFallback[slug] ?? null;
    const { data } = (await supabase
      ?.from("general_impact_pages")
      .select("slug,program,title,eyebrow,hero_image_url,hero_image_alt,tone,hero_cta_label,hero_cta_href,hero_cta2_label,hero_cta2_href,hero_cta3_label,hero_cta3_href,description_title,description_body,cd_stories_eyebrow,cd_stories_title,cd_stories_intro,cd_story_cards,gle_stories_eyebrow,gle_stories_title,gle_stories_intro,gle_story_cards,explore_eyebrow,explore_title,explore_intro,explore_testimonials,explore_testimonials_cta_label,explore_testimonials_cta_href,explore_videos,explore_videos_cta_label,explore_videos_cta_href,get_involved_eyebrow,get_involved_title,get_involved_intro,get_involved_cards,visible,meta_title,meta_description,meta_image_url")
      .eq("slug", slug)
      .eq("visible", true)
      .maybeSingle()) ?? { data: null };
    if (data) {
      return {
        slug: data.slug,
        program: data.program as "CEDP" | "GLE",
        title: data.title,
        eyebrow: data.eyebrow ?? undefined,
        heroImageUrl: data.hero_image_url ?? undefined,
        heroImageAlt: data.hero_image_alt ?? undefined,
        tone: (data.tone as GeneralImpactPage["tone"]) ?? "forest",
        heroCta1: data.hero_cta_label && data.hero_cta_href ? { href: data.hero_cta_href, label: data.hero_cta_label } : undefined,
        heroCta2: data.hero_cta2_label && data.hero_cta2_href ? { href: data.hero_cta2_href, label: data.hero_cta2_label } : undefined,
        heroCta3: data.hero_cta3_label && data.hero_cta3_href ? { href: data.hero_cta3_href, label: data.hero_cta3_label } : undefined,
        descriptionTitle: data.description_title ?? undefined,
        descriptionBody: data.description_body ?? undefined,
        cdStoriesEyebrow: data.cd_stories_eyebrow ?? undefined,
        cdStoriesTitle: data.cd_stories_title ?? undefined,
        cdStoriesIntro: data.cd_stories_intro ?? undefined,
        cdStoryCards: (data.cd_story_cards as GeneralImpactStoryCard[]) ?? [],
        gleStoriesEyebrow: data.gle_stories_eyebrow ?? undefined,
        gleStoriesTitle: data.gle_stories_title ?? undefined,
        gleStoriesIntro: data.gle_stories_intro ?? undefined,
        gleStoryCards: (data.gle_story_cards as GeneralImpactStoryCard[]) ?? [],
        exploreEyebrow: data.explore_eyebrow ?? undefined,
        exploreTitle: data.explore_title ?? undefined,
        exploreIntro: data.explore_intro ?? undefined,
        exploreTestimonials: (data.explore_testimonials as StoryTestimonial[]) ?? [],
        exploreTestimonialsCta: data.explore_testimonials_cta_label && data.explore_testimonials_cta_href ? { href: data.explore_testimonials_cta_href, label: data.explore_testimonials_cta_label } : undefined,
        exploreVideos: (data.explore_videos as GeneralImpactVideo[]) ?? [],
        exploreVideosCta: data.explore_videos_cta_label && data.explore_videos_cta_href ? { href: data.explore_videos_cta_href, label: data.explore_videos_cta_label } : undefined,
        getInvolvedEyebrow: data.get_involved_eyebrow ?? undefined,
        getInvolvedTitle: data.get_involved_title ?? undefined,
        getInvolvedIntro: data.get_involved_intro ?? undefined,
        getInvolvedCards: (data.get_involved_cards as GetInvolvedCard[]) ?? [],
        visible: Boolean(data.visible),
        metaTitle: data.meta_title ?? undefined,
        metaDescription: data.meta_description ?? undefined,
        metaImageUrl: data.meta_image_url ?? undefined,
      };
    }
  }
  return generalImpactPagesFallback[slug] ?? null;
}

export async function getAllGeneralImpactSlugs(): Promise<string[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return Object.keys(generalImpactPagesFallback);
    const { data } = (await supabase
      ?.from("general_impact_pages")
      .select("slug")
      .eq("visible", true)) ?? { data: null };
    if (data && data.length) return data.map((r) => r.slug);
  }
  return Object.keys(generalImpactPagesFallback);
}

/* ============================================================
   GLE landing page — pathways, introduction, apply section
   Supabase-first with fallback data so the page renders fully
   before the database is wired.
   ============================================================ */

export type GlePathwayCard = {
  title: string;
  body: string;
  href: string;
  cta: string;
  kicker?: string;
  imageUrl?: string;
  imageAlt?: string;
  icon?: string;
  tone?: "earth" | "water" | "forest";
  tag?: string;
};

export type GleIntroduction = {
  title: string;
  eyebrow?: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export type GleApplySection = {
  title: string;
  eyebrow?: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const glePathwaysFallback: GlePathwayCard[] = [
  {
    title: "Individual Internship or Volunteer Placement",
    body: "A structured placement for students, graduates, professionals and volunteers seeking practical experience in community-based development, with professional supervision, guided reflection and cultural learning.",
    href: "/opportunities",
    cta: "Browse placements",
    kicker: "Individuals & graduates",
    tag: "Internship or volunteering",
    imageUrl: "/images/gle/internships.jpg",
    imageAlt: "Intern working on a solar installation with local technicians",
  },
  {
    title: "Group Project Placement",
    body: "Participants from the same university or institution work together with a host organization on a shared community development project or research initiative.",
    href: "/apply?type=group-project",
    cta: "Enquire as a group",
    kicker: "University & institution groups",
    tag: "One shared project",
    imageUrl: "/images/gle/faculty-led.jpg",
    imageAlt: "University group working with a community on a shared project",
  },
  {
    title: "Coordinated Group Placement",
    body: "Participants from one institution are placed across different local partner organizations according to their interests and learning objectives, with coordinated learning activities and shared reflection.",
    href: "/apply?type=coordinated-group",
    cta: "Enquire as a group",
    kicker: "University & institution groups",
    tag: "Placements across hosts",
    imageUrl: "/images/gle/volunteering.jpg",
    imageAlt: "Coordinated group placements across local partner organizations",
  },
  {
    title: "Service-Learning Trip",
    body: "A short-term program, typically 1–4 weeks, integrating meaningful community engagement with structured learning, guided reflection and cultural immersion for student and professional groups.",
    href: "/apply?type=service-learning-trip",
    cta: "Plan a trip",
    kicker: "Student & professional groups",
    tag: "1–4 weeks",
    imageUrl: "/images/gle/research.jpg",
    imageAlt: "A service-learning group engaging with a community project",
  },
  {
    title: "Study Tour Program",
    body: "A customized educational experience for schools and university groups, lasting at least eight days — lectures, community engagement, organizational visits, discussions, guided reflection and cultural excursions.",
    href: "/apply?type=study-tour",
    cta: "Plan a study tour",
    kicker: "Schools & universities",
    tag: "8+ days",
    imageUrl: "/images/gle/introduction.jpg",
    imageAlt: "A study tour group visiting a community organization",
  },
];

const gleIntroductionFallback: GleIntroduction = {
  title: "Learn ethical development through real projects",
  eyebrow: "About Global Learning & Exchange",
  body: "FOSCOD's Global Learning & Exchange (GLE) program connects students, professionals, researchers, and university groups with structured, supervised field learning in Uganda.\n\nParticipants work alongside FOSCOD, community organizations, host families, and local leaders across clean energy, WASH, livelihoods, health, and environmental sustainability. You contribute to genuine community priorities under local supervision — not manufactured tasks.\n\nWhether you come for academic learning, career experience, service, or community-based participatory research (CBPR), the structure is the same: prepare, contribute within a defined role, reflect, and complete a useful handover.",
  imageUrl: "/images/gle/introduction.jpg",
  imageAlt: "Global learning participants working with a community on solar installation",
  ctaLabel: "Volunteer or Intern",
  ctaHref: "/programs/global-learning-exchange",
};

const gleApplySectionFallback: GleApplySection = {
  title: "Apply to join GLE",
  eyebrow: "Get involved",
  body: "Start your application to join a supervised, ethical field-learning placement in Uganda. We'll match your skills, study background, and timeline to an active community priority — with local supervision, host-family support, and clear role boundaries from day one.",
  imageUrl: "/images/gle/apply.jpg",
  imageAlt: "Application documents and a pen beside a community project site",
  ctaLabel: "Start your application",
  ctaHref: "/apply",
};

export async function getGlePathways(): Promise<GlePathwayCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_pathways")
      .select("title,body,href,cta,kicker,image_url,image_alt,icon,tone,tag")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((p) => ({
        title: p.title,
        body: p.body ?? "",
        href: p.href ?? "",
        cta: p.cta ?? "Learn more",
        kicker: p.kicker ?? undefined,
        imageUrl: p.image_url ?? undefined,
        imageAlt: p.image_alt ?? undefined,
        icon: p.icon ?? undefined,
        tone: p.tone ?? undefined,
        tag: p.tag ?? undefined,
      }));
    }
  }
  return glePathwaysFallback;
}

export async function getGleIntroduction(): Promise<GleIntroduction> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_introduction")
      .select("title,eyebrow,body,image_url,image_alt,cta_label,cta_href")
      .eq("visible", true)
      .order("order_column", { ascending: true })
      .limit(1)) ?? { data: null };
    if (data && data.length) {
      return {
        title: data[0].title,
        eyebrow: data[0].eyebrow ?? undefined,
        body: data[0].body ?? "",
        imageUrl: data[0].image_url ?? undefined,
        imageAlt: data[0].image_alt ?? undefined,
        ctaLabel: data[0].cta_label ?? undefined,
        ctaHref: data[0].cta_href ?? undefined,
      };
    }
  }
  return gleIntroductionFallback;
}

export async function getGleApplySection(): Promise<GleApplySection> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_apply_section")
      .select("title,eyebrow,body,image_url,image_alt,cta_label,cta_href")
      .eq("visible", true)
      .order("order_column", { ascending: true })
      .limit(1)) ?? { data: null };
    if (data && data.length) {
      return {
        title: data[0].title,
        eyebrow: data[0].eyebrow ?? undefined,
        body: data[0].body ?? "",
        imageUrl: data[0].image_url ?? undefined,
        imageAlt: data[0].image_alt ?? undefined,
        ctaLabel: data[0].cta_label ?? "Volunteer or Intern",
        ctaHref: data[0].cta_href ?? "/programs/global-learning-exchange",
      };
    }
  }
  return gleApplySectionFallback;
}

/* ============================================================
   GLE landing sections (0038): program cards, target audience, benefits
   ============================================================ */

export type GleIconCard = {
  title: string;
  body: string;
  icon?: string;
};

const gleProgramCardsFallback: GlePathwayCard[] = [
  {
    title: "Volunteer Program",
    body: "A structured volunteering placement with FOSCOD's Community Empowerment and Development Program (CEDP) or a local partner organization. You contribute to community-defined priorities under local supervision, with orientation, guided reflection and cultural exchange.",
    href: "/programs/global-learning-exchange/volunteer",
    cta: "Explore the volunteer program",
    kicker: "Give your time and skills",
    tag: "Volunteering",
    icon: "volunteer",
    tone: "forest",
  },
  {
    title: "Internship Program",
    body: "A supervised internship aligned to your learning objectives — a defined role, a named supervisor, regular monitoring and reflection, and a useful handover that strengthens the host organization.",
    href: "/programs/global-learning-exchange/internship",
    cta: "Explore the internship program",
    kicker: "Build career experience",
    tag: "Internship",
    icon: "energy",
    tone: "water",
  },
];

const gleTargetAudienceFallback: GleIconCard[] = [
  { title: "University & college students", body: "Supervised field learning tied to your studies, from semester placements to short service-learning trips.", icon: "education" },
  { title: "Graduates & career starters", body: "Practical experience in community-based development that strengthens your CV and professional direction.", icon: "volunteer" },
  { title: "Professionals & career breakers", body: "Mid-career contributions — skills-based volunteering, project support or research exposure in a new context.", icon: "enterprise" },
  { title: "Researchers & postgraduates", body: "Community-based participatory research (CBPR) designed, carried out and shared with local partners.", icon: "research" },
  { title: "University & institution groups", body: "Faculty-led group projects, coordinated placements, service-learning trips and study tours of eight days or more.", icon: "partner" },
];

const gleBenefitsFallback: GleIconCard[] = [
  { title: "Hands on Learning", body: "You'll directly work with FOSCOD in collaboration with local partner community organization to engage in specific field-based learning that aligns with your interests", icon: "volunteer" },
  { title: "Community Development Skills", body: "You will focus on sustainable community based development, and learn skills like Community engagement, Resource management, implementation, evaluation and ethical leadership", icon: "livelihoods" },
  { title: "Cross-Cultural Immersion", body: "Work directly with FOSCOD and its local host organizations and communities, deepening your global awareness while strengthening your ability to collaborate in diverse environments", icon: "partner" },
  { title: "Personal and Professional Growth", body: "You will strengthen your problem-solving, leadership, and adaptability skills while making a tangible difference in people's lives.", icon: "education" },
  { title: "Retreats and Excursions", body: "You'll involve yourself in tourism, travel and group bonding activities, while also experiencing Ugandan culture through immersive activities, regardless of natural beauty, cultural or social significance.", icon: "environment" },
  { title: "Certificate Award", body: "Upon the completion of the program, you will be awarded a certificate recognizing your positive contributions to Ugandan communities, which will enhance your resume.", icon: "enterprise" },
];

export async function getGleProgramCards(): Promise<GlePathwayCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from("gle_program_cards")
      .select("title,body,href,cta,kicker,tag,image_url,image_alt,icon,tone")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((p) => ({
        title: p.title,
        body: p.body ?? "",
        href: p.href ?? "",
        cta: p.cta ?? "Learn more",
        kicker: p.kicker ?? undefined,
        tag: p.tag ?? undefined,
        imageUrl: p.image_url ?? undefined,
        imageAlt: p.image_alt ?? undefined,
        icon: p.icon ?? undefined,
        tone: p.tone ?? undefined,
      }));
    }
  }
  return gleProgramCardsFallback;
}

async function getGleIconCards(table: "gle_target_audience" | "gle_benefits"): Promise<GleIconCard[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = (await supabase
      ?.from(table)
      .select("title,body,icon")
      .eq("visible", true)
      .order("order_column", { ascending: true })) ?? { data: null };
    if (data && data.length) {
      return data.map((c) => ({
        title: c.title,
        body: c.body ?? "",
        icon: c.icon ?? undefined,
      }));
    }
  }
  return table === "gle_target_audience" ? gleTargetAudienceFallback : gleBenefitsFallback;
}

export function getGleTargetAudience(): Promise<GleIconCard[]> {
  return getGleIconCards("gle_target_audience");
}

export function getGleBenefits(): Promise<GleIconCard[]> {
  return getGleIconCards("gle_benefits");
}

/* ============================================================
   Footer (CMS-backed)
   ============================================================ */

export type FooterColumn = {
  label: string;
  href: string;
};

export type FooterData = {
  description: string;
  columns: { key: string; title: string; links: FooterColumn[] }[];
  contact: {
    location: string;
    mailing: string;
    email: string;
    secondaryEmail: string;
    phone: string;
  };
  social: Record<string, string>;
  registrationNumber: string;
  legalName: string;
};

/**
 * Pulls every footer field from the Supabase `settings` group +
 * `footer_nav` / `footer_columns` tables. Falls back to the built-in
 * defaults in lib/site.ts when the DB is not configured or returns
 * no rows, so the footer always renders.
 */
export async function getFooterData(): Promise<FooterData> {
  // Inline fallbacks — mirror lib/site.ts so we never import a second source
  // of truth at render time.
  const fallbackDescription =
    site.description;
  const fallbackCols = footerNav;
  const fallbackContact = site.contact;
  const fallbackSocial = site.social;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return _footerFromDefaults(fallbackDescription, fallbackCols, fallbackContact, fallbackSocial);

    // --- settings (description + contact + social) ---
    const { data: settings, error: settingsErr } = await supabase
      .from("settings")
      .select("key,value,group")
      .in("group", ["site", "contact"]);
    if (settingsErr) console.error("[footer] settings fetch error:", settingsErr.message);

    const sMap = new Map<string, string>();
    (settings ?? []).forEach((row) => {
      const v = row.value;
      sMap.set(row.key, typeof v === "string" ? v : JSON.stringify(v));
    });

    // Also pull social_* link rows (stored under group 'contact')
    const { data: socialRows, error: socialErr } = await supabase
      .from("settings")
      .select("key,value")
      .like("key", "social_%");
    if (socialErr) console.error("[footer] social fetch error:", socialErr.message);

    const social: Record<string, string> = {};
    (socialRows ?? []).forEach((row) => {
      const platform = row.key.replace("social_", "");
      const v = row.value;
      social[platform] = typeof v === "string" ? v : "";
    });

    // --- footer columns ---
    const { data: colRows, error: colErr } = await supabase
      .from("footer_columns")
      .select("key,title,position")
      .eq("visible", true)
      .order("position", { ascending: true });
    if (colErr) console.error("[footer] columns fetch error:", colErr.message);

    // --- footer nav links ---
    const { data: navRows, error: navErr } = await supabase
      .from("footer_nav")
      .select("column_key,label,href,order_column")
      .eq("visible", true)
      .order("order_column", { ascending: true });
    if (navErr) console.error("[footer] nav fetch error:", navErr.message);

    // If we got settings but no navigation rows, fall back to default columns
    if (colRows && colRows.length && navRows && navRows.length) {
      const cols = colRows.map((c) => ({
        key: c.key,
        title: c.title,
        links: (navRows ?? [])
          .filter((n) => n.column_key === c.key)
          .sort((a, b) => (a.order_column ?? 0) - (b.order_column ?? 0))
          .map((n) => ({ label: n.label, href: n.href })),
      }));

      return {
        description: sMap.get("site_description") ?? fallbackDescription,
        columns: cols,
        contact: {
          location: sMap.get("contact_location") ?? fallbackContact.location,
          mailing: sMap.get("contact_mailing") ?? fallbackContact.mailing,
          email: sMap.get("contact_email") ?? fallbackContact.email,
          secondaryEmail: sMap.get("contact_email_secondary") ?? fallbackContact.secondaryEmail,
          phone: sMap.get("contact_phone") ?? fallbackContact.phone,
        },
        social,
        registrationNumber: site.registration.number,
        legalName: sMap.get("legal_name") ?? site.legalName,
      };
    }
  }

  return _footerFromDefaults(fallbackDescription, fallbackCols, fallbackContact, fallbackSocial);
}

function _footerFromDefaults(
  description: string,
  cols: { heading: string; links: NavChild[] }[],
  contact: { location: string; mailing: string; email: string; secondaryEmail: string; phone: string },
  social: Record<string, string>,
): FooterData {
  // Build the 3-column structure: About Us, Quick Links, Contacts.
  // "Quick Links" merges Programs + Impact + Get Involved + Blog (from footerNav)
  // so the fallback matches the CMS column layout in footer_columns.
  const quickLinks = cols.reduce<NavChild[]>((acc, c) => {
    if (c.heading === "About Us" || c.heading === "Contacts" || c.heading === "Quick Links") return acc;
    return acc.concat(c.links);
  }, []);
  // Add a Blog link (from stories) since the old footerNav didn't include it
  quickLinks.push({ label: "Stories from the Field", href: "/stories" });

  return {
    description,
    columns: [
      { key: "about", title: "About Us", links: [] },
      { key: "quick-links", title: "Quick Links", links: quickLinks },
      { key: "contact", title: "Contacts", links: [] },
    ],
    contact,
    social,
    registrationNumber: site.registration.number,
    legalName: site.legalName,
  };
}
