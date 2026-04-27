import { Metadata } from "next";
import { CinematicHero } from "@/components/cinematic-hero";
import { DesireMarquee } from "@/components/desire-marquee";
import { ScrollReveal, ScrollStagger, ScrollItem } from "@/components/scroll-reveal";
import { LookbookCTA } from "@/components/lookbook-cta";
import { MagneticButton } from "@/components/magnetic-button";
import { pillars } from "@/lib/pillars";
import Image from "next/image";

export const metadata: Metadata = {
  title: "ADMARA STUDIO",
  description:
    "Where desire becomes art. ADMARA STUDIO connects elite photographers with creative visionaries to produce glamour, editorial, and artistic content.",
};

export default function HomePage() {
  const featuredPillars = pillars.slice(0, 4);
  const services = [
    {
      title: "Glamour & Editorial Shoots",
      description: "High-end fashion and beauty photography directed by industry veterans.",
      slug: "shoots",
    },
    {
      title: "AI Post-Production",
      description: "Amplify your narrative with intelligent retouching and creative extensions.",
      slug: "ai",
    },
    {
      title: "Creative Direction",
      description: "Full concept development, mood boards, and art direction for your vision.",
      slug: "direction",
    },
  ];

  return (
    <>
      <CinematicHero />

      <DesireMarquee text="Glamour. Editorial. Desire." className="border-t border-b border-admara-wine" />

      <section className="py-24 px-6 bg-admara-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-6xl font-light italic mb-8">
              Twelve principles guide every frame.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-admara-ivory/80 max-w-2xl mb-16">
              From light to studio, our aesthetic philosophy is a covenant with craft. Each pillar
              is a discipline. Together, they create the ADMARA image.
            </p>
          </ScrollReveal>

          <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPillars.map((pillar) => (
              <ScrollItem key={pillar.slug}>
                <div className="p-6 border border-admara-wine/30 hover:border-admara-champagne transition-colors group cursor-pointer">
                  <p className="font-caption text-xs tracking-widest uppercase text-admara-champagne mb-3">
                    {String(pillar.number).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-2xl font-light italic mb-3">{pillar.title}</h3>
                  <p className="font-body text-sm text-admara-ivory/70 leading-relaxed">
                    {pillar.catchphrase}
                  </p>
                </div>
              </ScrollItem>
            ))}
          </ScrollStagger>

          <ScrollReveal delay={0.2} className="text-center mt-12">
            <MagneticButton
              href="/manifesto"
              className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
            >
              Read the manifesto
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 px-6 bg-admara-soft-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-6xl font-light italic mb-16">
              Services
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, i) => (
              <ScrollReveal key={service.slug} delay={i * 0.1}>
                <div className="space-y-4">
                  <div className="relative aspect-video mb-6 overflow-hidden rounded-lg">
                    <Image
                      src={`/images/services/${service.slug}-placeholder.svg`}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-light italic">{service.title}</h3>
                  <p className="font-body text-admara-ivory/80 leading-relaxed">{service.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <LookbookCTA />

      <section className="relative min-h-[60vh] flex items-center justify-center py-32 px-6 bg-admara-black overflow-hidden">
        <ScrollReveal className="max-w-4xl text-center">
          <h2 className="font-display text-5xl md:text-7xl font-light italic mb-8">
            Ready to collaborate?
          </h2>
          <p className="font-body text-xl text-admara-ivory/80 mb-12 max-w-2xl mx-auto">
            Whether you're a photographer, model, or creative brand, let's craft something
            unforgettable together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton
              href="/photographers"
              className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
            >
              For photographers
            </MagneticButton>
            <MagneticButton
              href="/models"
              className="border border-admara-champagne text-admara-champagne px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-champagne/10 transition-colors"
            >
              For models
            </MagneticButton>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
