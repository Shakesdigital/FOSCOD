import { HeroSlider } from "@/components/site/HeroSlider";
import { CTABand, FAQ, FeatureGrid, Steps } from "@/components/site/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SubmitForm, type Field } from "@/components/forms/SubmitForm";
import { pageMeta } from "@/lib/seo";
import { getHeroSlides } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Partner with FOSCOD",
  "Collaborate with a Ugandan community-based development organization to create practical, locally owned, and measurable change."
);

const types = [
  { title: "Local organizations — host participants", body: "Host FOSCOD-facilitated interns, volunteers or group placements in your sector, with roles, supervision and support agreed in writing.", kicker: "Hosting partnership" },
  { title: "Universities & educational institutions", body: "Co-design faculty-led learning, group placements, service-learning trips, study tours, or community-based research with academic and local value defined together.", kicker: "Knowledge partnership" },
  { title: "Development, funding & technical partners", body: "Support a theme- or project-specific concept with agreed outcomes, budget assumptions, safeguards, learning questions, and reporting milestones.", kicker: "Resource partnership" },
  { title: "Other collaboration proposals", body: "Bring another idea — consortium, referral, capacity strengthening, technology, market access, or coordination — into a clear and respectful conversation.", kicker: "Open conversation" },
];

const process = [
  { title: "Listen & assess fit", body: "Clarify the community priority, each partner's goals, constraints, and what useful collaboration would look like." },
  { title: "Co-design", body: "Agree the problem, people involved, activities, outcomes, learning questions, and decision-making process." },
  { title: "Document the partnership", body: "Confirm roles, budget, safeguarding, data, communications, risk, reporting, and review points in writing." },
  { title: "Deliver together", body: "Implement with local coordination, appropriate technical support, feedback, and clear responsibility." },
  { title: "Review, learn & report", body: "Compare results with the agreed evidence, hear partner and community feedback, and document what changes next." },
];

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
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Choose your partnership path</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Different partners bring different value—and need different answers</h2>
        </div>
        <div className="mt-10"><FeatureGrid items={types} columns={3} /></div>
      </section>

      <section className="bg-[var(--surface-2)] py-16 md:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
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
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>The partnership process</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">How it works</h2>
          </div>
          <div className="mt-10"><Steps steps={process} /></div>
        </div>
      </section>

      <section id="partnership-inquiry" className="scroll-mt-28 bg-[var(--surface-2)] py-12 md:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="text-center">
            <h2 className="text-[clamp(1.5rem,2.5vw,2rem)]">Start a partnership inquiry</h2>
            <p className="mt-3 text-[var(--muted)]">
              Tell us a little about your organization and goals. We'll follow up to
              arrange a discovery call.
            </p>
          </div>
          <SubmitForm
            formType="partner"
            fields={fields}
            submitLabel="Start partnership inquiry"
            successTitle="Inquiry received"
            successBody="We'll be in touch to arrange a discovery call."
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Partner FAQ</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Prepare for a useful first conversation</h2>
            </div>
            <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">Clear questions about governance, evidence, money, safeguards, roles, and learning are welcome.</p>
          </div>
          <FAQ items={partnerFaqs} />
        </div>
      </section>

      <section className="bg-[var(--surface-2)]">
        <CTABand
          title="Bring the goal. We will help test the fit."
          body="Start with a partnership inquiry. FOSCOD will review the request before proposing a concept, commitment, or public claim."
          actions={[
            { href: "#partnership-inquiry", label: "Start a partnership inquiry" },
            { href: "/impact", label: "Review verified impact", variant: "secondary" },
            { href: "/about", label: "See our identity", variant: "ghost" },
          ]}
          tightBottom
        />
      </section>
    </>
  );
}
