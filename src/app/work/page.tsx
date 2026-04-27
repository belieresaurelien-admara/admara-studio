import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MoodGallery } from "@/components/mood-gallery";
import { DesireMarquee } from "@/components/desire-marquee";

export const metadata: Metadata = {
  title: "Work",
  description: "Gallery of ADMARA STUDIO creative projects and mood photography.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Work"
        subtitle="A curated selection of our creative direction, mood photography, and editorial direction across the twelve pillars."
      />

      <DesireMarquee text="Glamour. Editorial. Desire." className="border-t border-b border-admara-wine" />

      <MoodGallery />

      <DesireMarquee text="Art. Desire. Image." className="border-t border-admara-wine" />
    </>
  );
}
