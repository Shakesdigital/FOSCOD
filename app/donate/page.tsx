import { HeroSlider } from "@/components/site/HeroSlider";
import { FAQ, CTABand } from "@/components/site/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { ProcessTimeline, type ProcessStep } from "@/components/site/ProcessTimeline";
import { SubmitForm, type Field } from "@/components/forms/SubmitForm";
import { pageMeta } from "@/lib/seo";
import { getHeroSlides } from "@/lib/content";

export const metadata = pageMeta(
  "Donate to Community-Led Development in Uganda",
  "Help FOSCOD expand clean energy, WASH, livelihoods, health, and youth opportunities in underserved communities."
);

const faqs = [
  { q: "How are funds used?", a: "Before a contribution is finalized, FOSCOD should confirm the project or purpose, current budget basis, restrictions, transfer route, acknowledgement, and reporting arrangement. Approved support is then recorded through the organization's governance and monitoring processes." },
  { q: "Can I give once or regularly?", a: "Both are possible. One-time and recurring support can be arranged once a transfer route is confirmed; recurring support is reviewed together so it always matches a current, verified priority." },
  { q: "Can I support a specific project?", a: "Yes. Choose a named project or campaign and FOSCOD will confirm its current status, funding need, and what can be responsibly reported before accepting restricted support. You can also give as general support where most needed." },
  { q: "What proof can I review?", a: "Start with FOSCOD's Ugandan registration, physical address, leadership, Buikwe Local Government MoU, verified 2019–2024 figures, and approved project records. Current financial or policy documents are provided only after the team verifies the latest approved versions." },
  { q: "Can I claim a carbon offset by supporting the planned carbon project?", a: "No. The project is planned. An offset claim would require an eligible methodology, authorization where applicable, validation, monitoring, independent verification, issuance, transfer, and retirement of credits under the relevant rules." },
  { q: "Is online payment available now?", a: "Not yet. Online giving requires FOSCOD's payment provider account and credentials to be confirmed. Until then, the website records a giving enquiry and FOSCOD confirms an approved transfer method directly — do not send money through an unverified link or account." },
];

const stewardship: ProcessStep[] = [
  { title: "Confirm the priority", body: "Connect support to a current community or organizational priority and verify its status.", icon: "listen" },
  { title: "Agree the purpose", body: "Document the budget basis, restrictions, responsibilities, timeline, and evidence expected.", icon: "document" },
  { title: "Implement & monitor", body: "Track delivery with appropriate community participation, financial controls, and project indicators.", icon: "deliver" },
  { title: "Listen & adapt", body: "Use community and partner feedback to address problems and improve the work.", icon: "design" },
  { title: "Report honestly", body: "Separate completed activities, verified outcomes, limitations, and future targets.", icon: "review" },
];

const givingFaqs = [
  { q: "Can I give once or regularly?", a: "Both are possible. One-time and recurring support can be arranged once a transfer route is confirmed; recurring support is reviewed together so it always matches a current, verified priority." },
  { q: "Can I support a specific project?", a: "Yes. Choose a named project or campaign and FOSCOD will confirm its current status, funding need, and what can be responsibly reported before accepting restricted support. You can also give as general support." },
  { q: "When will online payment be available?", a: "Online giving is being set up and requires FOSCOD's payment provider account and credentials to be confirmed. Until then, use the giving enquiry and FOSCOD will confirm an approved transfer method directly — never send money through an unverified link or account." },
];

const fields: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "frequency", label: "Giving frequency", type: "select", required: true, options: ["One-time", "Recurring (e.g. monthly)"] },
  { name: "amount_range", label: "Contribution amount range (USD)", type: "select", required: true, options: ["Under $100", "$100-$499", "$500-$999", "$1,000-$4,999", "$5,000 or more", "Prefer to discuss"] },
  { name: "interest", label: "What would you like to support?", type: "select", required: true, options: ["Where most needed", "Water Spring Protection — Naluvule", "Solar-Powered Water System — Naluvule", "Greening Kalagala", "Coffee Farming Mobilization", "Planned Carbon Credit Project"] },
  { name: "message", label: "Message (optional)", type: "textarea" },
];

export default async function DonatePage() {
  const heroSlides = await getHeroSlides("donate");
  return (
    <>
      <HeroSlider slides={heroSlides} />

      <section className="container-page py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Choose what to support</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">Support community priorities with clarity</h2>
        </div>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <PhotoSlot tone="forest" ratio="4/3" caption="Community priorities guide each giving conversation" imageUrl={heroSlides[0]?.imageUrl} alt="FOSCOD and community partners discussing priorities for support" />
          <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
            {heroSlides[0]?.intro ?? "Choose a named community project, support work where it is most needed, or tell FOSCOD about the kind of change you want to support. We will confirm the current priority, funding need, approved transfer route, and reporting plan before any contribution is made. You can share a preferred giving range in the inquiry form, and the team will discuss a suitable option with you."}
          </p>
        </div>
      </section>

      <section className="bg-[var(--surface-2)] py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>How stewardship works</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">From community priority to honest reporting</h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-soft)]">A donation should have a clear purpose, a safe route, and evidence proportionate to the size and risk of the work.</p>
          </div>
          <ProcessTimeline steps={stewardship} />
        </div>
      </section>

      <section id="giving-inquiry" className="py-16 md:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <div className="text-center">
            <h2 className="text-[clamp(1.5rem,2.5vw,2rem)]">Donor FAQ</h2>
            <div className="mt-6"><FAQ items={faqs} /></div>
          </div>
          <div className="text-center">
            <h2 className="text-[clamp(1.5rem,2.5vw,2rem)]">Talk to us about giving</h2>
            <p className="mt-3 text-[var(--muted)]">
              Tell us what you would like to support and how — one-time or recurring — and FOSCOD will
              confirm the purpose, transfer route and reporting arrangement before any funds move.
            </p>
            <div className="mt-6">
              <SubmitForm
                formType="donor"
                fields={fields}
                submitLabel="Start a donation conversation"
                successTitle="Thank you"
                successBody="We'll be in touch about giving options."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-2)]">
        <CTABand
          title="Support begins with clarity"
          body="Tell FOSCOD which project or theme interests you. The team will confirm the current opportunity and approved giving route."
          actions={[
            { href: "/impact", label: "Review verified impact", variant: "secondary" },
            { href: "/about", label: "Check our identity", variant: "ghost" },
          ]}
          tightBottom
        />
      </section>
    </>
  );
}
