import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PillarSection } from "@/components/pillar-section";
import { StickyPillarRail } from "@/components/sticky-pillar-rail";
import { DesireMarquee } from "@/components/desire-marquee";
import { pillars } from "@/lib/pillars";

export const metadata: Metadata = {
  title: "Manifesto",
  description: "The twelve pillars of ADMARA STUDIO creative philosophy.",
};

export default function ManifestoPage() {
  return (
    <>
      <PageHero
        title="Manifesto"
        subtitle="Twelve pillars. One covenant with craft. Each principle is a discipline; together, they define the ADMARA image."
      />

      <StickyPillarRail pillars={pillars} />

      {pillars.map((pillar, i) => (
        <div key={pillar.slug} data-pillar={pillar.number}>
          <PillarSection pillar={pillar} reversed={i % 2 === 1} />
        </div>
      ))}

      <DesireMarquee text="Art. Desire. Image." className="border-t border-admara-wine" />
    </>
  );
}
