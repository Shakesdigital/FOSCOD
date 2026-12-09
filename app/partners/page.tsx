import { HeroSlider } from "@/components/site/HeroSlider";
import { CTABand, FAQ } from "@/components/site/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SubmitForm, type Field } from "@/components/forms/SubmitForm";
import { pageMeta } from "@/lib/seo";
import { getHeroSlides } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Partner with FOSCOD",
  "Collaborate with a Ugandan community-based development organization to create practical, locally owned, and measurable change."
);

const process = [
  { title: "Listen & assess fit", body: "Clarify the community priority, each partner's goals, constraints, and what useful collaboration would look like.", icon: "listen" },
  { title: "Co-design", body: "Agree the problem, people involved, activities, outcomes, learning questions, and decision-making process.", icon: "design" },
  { title: "Document the partnership", body: "Confirm roles, budget, safeguarding, data, communications, risk, reporting, and review points in writing.", icon: "document" },
  { title: "Deliver together", body: "Implement with local coordination, appropriate technical support, feedback, and clear responsibility.", icon: "deliver" },
  { title: "Review, learn & report", body: "Compare results with the agreed evidence, hear partner and community feedback, and document what changes next.", icon: "review" },
];

function ProcessIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" {...common}>
      {name === "listen" && <><path d="M8 18a3 3 0 0 1-3-3v-2a7 7 0 1 1 14 0v2a3 3 0 0 1-3 3" /><path d="M8 15v4a2 2 0 0 0 2 2h2M16 15v3M12 4v2M4.8 7l1.5 1M19.2 7l-1.5 1" /></>}
      {name === "design" && <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5" /></>}
      {name === "document" && <><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" /><path d="M14 3.5V8h4M9 12h6M9 16h6" /></>}
      {name === "deliver" && <><path d="m3 12 5-5 4 3 3-2 6 5-5 5-4-3-3 2-6-5Z" /><path d="m8 7 3-3 4 2M8 15l4 3M12 10l4 5" /></>}
      {name === "review" && <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7M16 6h4v4" /></>}
    </svg>
  );
}

function PartnershipTimeline() {
  return (
    <ol className="relative mx-auto mt-10 max-w-3xl space-y-5 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-[var(--border-strong)] md:space-y-6 md:before:left-1/2">
      {process.map((step, index) => {
        const left = index % 2 === 1;
        return (
          <li key={step.title} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-0">
            <div className={`col-start-2 row-start-1 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 md:row-start-1 ${left ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}>
              <h3 className="text-base font-semibold text-[var(--ink)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{step.body}</p>
            </div>
            <span className="z-10 col-start-1 row-start-1 mt-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[var(--surface-2)] bg-[var(--accent-700)] text-white md:col-start-2 md:mx-auto md:mt-0 md:h-12 md:w-12" aria-label={`Step ${index + 1}`}>
              <ProcessIcon name={step.icon} />
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const partnerFaqs = [
  { q: "What should we include in our first message?", a: "Share your organization, the problem or theme you care about, preferred geography, type of contribution, approximate timing, decision process, and any non-negotiable compliance or evidence requirements." },
  { q: "Can FOSCOD prepare a concept note?", a: "Yes, after an initial fit conversation. The concept should reflect a verified community priority, realistic delivery capacity, a clear budget basis, safeguards, and measurable outcomes." },
  { q: "What due-diligence information can we request?", a: `Begin with FOSCOD's legal identity (${site.registration.number}), governance, physical address, program track record, approved partner references, and Buikwe Local Government MoU. Current policies and financial documents are shared only after the team verifies the latest approved versions.` },
  { q: "How are roles and decision-making agreed?", a: "The partnership document should name who decides, delivers, supervises, holds data, communicates publicly, manages risks, receives funds, reports, and responds to feedback or complaints." },
  { q: "Can a partner make carbon or health claims?", a: "Not by default. Project claims must match the actual technology, monitoring evidence, methodology, verification status, authorization, and communications rules. Planned benefits are labelled as planned." },
];

const fields: Field[] = [
  { name: "org_name", label: "Organization", required: true },
  { name: "contact_name", label: "Contact name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone / WhatsApp (optional)", type: "tel" },
  { name: "partnership_type", label: "Partnership type", type: "select", required: true, options: ["Local organization interested in hosting participants", "University or educational institution", "Development, funding or technical partner", "Other collaboration proposal"] },
  { name: "interest", label: "Area of collaboration", type: "select", options: ["Hosting GLE participants", "Clean energy & climate resilience", "Water, sanitation & community health", "Sustainable livelihoods, skills & economic empowerment", "Research & learning collaboration", "Other"] },
  { name: "contribution", label: "What you would contribute — or need from FOSCOD", type: "textarea", required: true },
  { name: "location", label: "Location (yours / proposed work area)" },
  { name: "timeframe", label: "Timeframe" },
  { name: "message", label: "Tell us about your goals (optional)", type: "textarea" },
];

export default async function PartnersPage() {
  const heroSlides = await getHeroSlides("partners");
  return (
    <>
      <HeroSlider slides={heroSlides} />

      <section className="container-page py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Choose your partnership path</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Different partners bring different value—and need different answers</h2>
        </div>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <PhotoSlot tone="forest" ratio="4/3" caption="FOSCOD and partners working together" imageUrl={heroSlides[0]?.imageUrl} alt="FOSCOD working with community and institutional partners" />
          <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
            {heroSlides[0]?.intro ?? "FOSCOD partnerships bring local organizations, universities, development partners, and community leaders together to shape practical work around priorities identified by the people closest to them. We agree each partner's contribution, responsibilities, safeguards, learning goals, and evidence from the start so the work is locally grounded and accountable."}
          </p>
        </div>
      </section>

      <section className="bg-[var(--surface-2)] py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <Eyebrow>Working together</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Partnerships grounded in local responsibility</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-[var(--ink-soft)]">We bring local roots, documented results, and strong community relationships. Partners help shape the goals, resources, safeguards, and evidence from the outset.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-8">
            <div className="text-center">
              <Eyebrow>Why work with FOSCOD</Eyebrow>
              <h2 className="mt-4 text-2xl">Local presence with a documented track record</h2>
            </div>
            <ul className="mt-5 space-y-3 text-[var(--ink-soft)]">
              <li><strong>Registered in Uganda:</strong> {site.registration.number}</li>
              <li><strong>Located in Buikwe District:</strong> {site.contact.location}</li>
              <li><strong>Public-sector coordination:</strong> MoU with {site.mou.partner}</li>
              <li><strong>Verified 2019–2024 record:</strong> 16 completed community projects, 20 grassroots organizations trained, and 86% of completed projects continuing to benefit communities independently</li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-8">
            <Eyebrow>Partnership principle</Eyebrow>
            <h2 className="mt-4 text-2xl">Shared responsibility, not transferred risk</h2>
            <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
              A strong partnership makes local decision-making, realistic costs, safeguarding, data responsibilities, visibility, risk, and reporting explicit. FOSCOD uses the discovery and design stages to surface these questions before delivery begins.
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Practice context: <a className="text-[var(--accent-700)] underline" href="https://www.oecd.org/en/publications/practical-guidelines-for-supporting-locally-led-development_eaecf72b-en.html" target="_blank" rel="noreferrer">OECD guidance on locally led development</a> emphasizes local actors as co-decision-makers across priorities, implementation, accountability, and learning.
            </p>
          </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>The partnership process</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">How it works</h2>
          </div>
          <PartnershipTimeline />
        </div>
      </section>

      <section id="partnership-inquiry" className="scroll-mt-28 bg-[var(--surface-2)] py-12 md:py-16">
        <div className="container-page">
          <div className="mx-auto mb-9 max-w-3xl text-center">
            <Eyebrow>Partnership inquiry</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.5rem,2.5vw,2rem)]">Start a partnership inquiry</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">
              Tell us a little about your organization and goals. We'll follow up to
              arrange a discovery call.
            </p>
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <PhotoSlot tone="water" ratio="4/3" caption="Partners planning locally led work together" imageUrl={heroSlides[0]?.imageUrl} alt="Community and institutional partners planning development work together" />
            <SubmitForm
              formType="partner"
              fields={fields}
              submitLabel="Start partnership inquiry"
              successTitle="Inquiry received"
              successBody="We'll be in touch to arrange a discovery call."
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mb-10 max-w-3xl">
            <Eyebrow>Partner FAQ</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Prepare for a useful first conversation</h2>
            <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">Clear questions about governance, evidence, money, safeguards, roles, and learning are welcome.</p>
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <FAQ items={partnerFaqs} />
            <PhotoSlot tone="earth" ratio="4/3" caption="Partnerships built around shared priorities" imageUrl={heroSlides[0]?.imageUrl} alt="Partners sharing ideas around community development priorities" />
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-2)]">
        <CTABand
          title="Partner with FOSCOD"
          body="Start with a partnership inquiry. FOSCOD will review the request before proposing a concept, commitment, or public claim."
          actions={[
            { href: "/impact", label: "Review verified impact", variant: "secondary" },
            { href: "/about", label: "See our identity", variant: "ghost" },
          ]}
          tightBottom
        />
      </section>
    </>
  );
}
