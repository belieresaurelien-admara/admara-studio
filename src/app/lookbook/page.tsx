import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { siteConfig } from "@/lib/site";
import { pillars } from "@/lib/pillars";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "ADMARA STUDIO aesthetic direction, mood boards, and design system reference.",
};

export default function LookbookPage() {
  return (
    <>
      <PageHero
        title="Lookbook"
        subtitle="Our complete creative direction, mood boards, and visual reference library."
      />

      <section className="py-24 px-6 bg-admara-black">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            <ScrollReveal>
              <div>
                <h2 className="font-display text-4xl font-light italic mb-6 text-admara-champagne">
                  Live Lookbook
                </h2>
                <p className="font-body text-lg text-admara-ivory/80 mb-8 leading-relaxed">
                  Our evolving mood board, mood photography, direction notes, and creative references—all in one place.
                </p>
                <MagneticButton
                  href={siteConfig.lookbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
                >
                  Open the live lookbook
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="space-y-6">
                <div>
                  <p className="font-caption text-xs tracking-widest uppercase text-admara-champagne mb-2">
                    What's inside
                  </p>
                  <ul className="space-y-3">
                    {["Mood photography", "Aesthetic palettes", "Reference photography", "Direction notes"].map((item) => (
                      <li
                        key={item}
                        className="font-body text-admara-ivory/70 flex items-center gap-2"
                      >
                        <span className="text-admara-bronze">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="border-t border-admara-wine/30 pt-24">
            <ScrollReveal>
              <h2 className="font-display text-4xl font-light italic mb-12 text-admara-champagne">
                The twelve pillars
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar, i) => (
                <ScrollReveal key={pillar.slug} delay={i * 0.05}>
                  <div className="p-6 border border-admara-wine/30 hover:border-admara-champagne transition-colors">
                    <p className="font-caption text-xs tracking-widest uppercase text-admara-champagne mb-2">
                      {String(pillar.number).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-lg font-light italic mb-2">{pillar.title}</h3>
                    <p className="font-body text-sm text-admara-ivory/70 italic">{pillar.catchphrase}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
