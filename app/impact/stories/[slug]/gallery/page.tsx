import { CTABand } from "@/components/site/blocks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { pageMeta } from "@/lib/seo";
import { getImpactStoryDetail, getAllImpactStoryDetailSlugs, getImpactStoryGallery } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllImpactStoryDetailSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = await getImpactStoryDetail(slug);
  if (!detail) return { title: "Gallery not found" };
  return pageMeta(
    `${detail.title} — Photo gallery`,
    `The full photo archive from FOSCOD's impact story: ${detail.title}.`
  );
}

export default async function ImpactStoryGalleryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = await getImpactStoryDetail(slug);
  if (!detail) notFound();

  const images = getImpactStoryGallery(detail);
  if (images.length === 0) notFound();

  return (
    <>
      {/* Header */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-[var(--measure-wide)] text-center">
            <Eyebrow>Photo gallery</Eyebrow>
            <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] font-medium leading-[1.06] text-[var(--ink)]">
              {detail.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-[var(--ink-soft)]">
              Every photograph archived from this impact story — published with community consent.
            </p>
            <Link
              href={`/impact/stories/${slug}/full`}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-700)] transition-colors hover:underline"
            >
              ← Back to the story
            </Link>
          </div>

          {/* Archived images */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, i) => (
              <PhotoSlot
                key={`${image.url}-${i}`}
                tone={detail.tone}
                ratio="4/3"
                imageUrl={image.url}
                alt={image.alt || image.caption || detail.title}
                caption={image.caption || image.alt || `${detail.title} — photo ${i + 1}`}
                className="shadow-[var(--shadow-sm)]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[var(--surface-2)] py-14 md:py-20">
        <div className="container-page">
          <CTABand
            title="Read more stories of change"
            body="Return to the full story, or explore the complete archive of verified impact stories."
            actions={[
              { href: `/impact/stories/${slug}/full`, label: "Back to the story" },
              { href: "/impact/stories", label: "See all impacts", variant: "secondary" },
            ]}
            tightBottom
          />
        </div>
      </section>
    </>
  );
}
