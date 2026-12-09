import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import type { TalkingAboutUsData } from "@/lib/content";

/** TalkingAboutUs — brief editorial section after the hero on the homepage.
 *  Links to the About page for readers who want to know more about FOSCOD. */
export function TalkingAboutUs({ content, imageUrl, imageAlt }: { content: TalkingAboutUsData; imageUrl?: string; imageAlt?: string }) {
  return (
    <section className="bg-[var(--surface-2)] py-10 md:py-14">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.5rem)]">{content.title}</h2>
        </div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <PhotoSlot tone="forest" ratio="4/3" caption={imageAlt ?? "FOSCOD working with community members"} imageUrl={imageUrl} alt={imageAlt ?? "FOSCOD and community members discussing local priorities"} />
          <p className="text-lg leading-relaxed text-[var(--ink-soft)]">{content.intro}</p>
        </div>
        <div className="mt-8 flex justify-center">
          <Button href={content.ctaHref} variant="primary" size="lg">Read Our Story</Button>
        </div>
      </div>
    </section>
  );
}
