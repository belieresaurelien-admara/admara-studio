import { siteConfig } from "@/lib/site";
import { MagneticButton } from "./magnetic-button";
import { ScrollReveal } from "./scroll-reveal";

export function LookbookCTA() {
  return (
    <section className="relative py-32 px-6 bg-admara-bordeaux">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-display text-5xl md:text-7xl font-light italic mb-8">
            See the full collection
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="font-body text-lg text-admara-ivory/80 mb-12 max-w-2xl mx-auto">
            Explore our complete creative portfolio, aesthetic direction, and mood boards in our live lookbook.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <MagneticButton
            href={siteConfig.lookbookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors inline-block"
          >
            Open the live lookbook
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
