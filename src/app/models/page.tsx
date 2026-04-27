import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal, ScrollStagger, ScrollItem } from "@/components/scroll-reveal";
import { MagneticButton } from "@/components/magnetic-button";

export const metadata: Metadata = {
  title: "Models",
  description: "Apply to ADMARA STUDIO. We work with models, creators, and visionaries.",
};

const castingSteps = [
  {
    number: "01",
    title: "Portfolio & Vision",
    description: "Share your portfolio, rates, and the aesthetic you want to explore with us.",
  },
  {
    number: "02",
    title: "Initial Chat",
    description: "We discuss your goals, boundaries, and what you're looking to achieve creatively.",
  },
  {
    number: "03",
    title: "Concept Development",
    description: "We develop a mood board, direction, and shooting plan aligned with your vision.",
  },
  {
    number: "04",
    title: "The Shoot",
    description: "A directed session with a photographer you trust, in a setting built for you.",
  },
  {
    number: "05",
    title: "Post & Distribution",
    description: "Final retouching, color grading, and usage rights negotiated upfront.",
  },
];

export default function ModelsPage() {
  return (
    <>
      <PageHero
        title="Models"
        subtitle="We shoot with models and creators who understand that this is art, not commerce."
      />

      <section className="py-24 px-6 bg-admara-black">
        <div className="max-w-4xl mx-auto mb-24">
          <ScrollReveal>
            <h2 className="font-display text-4xl font-light italic mb-8 text-admara-champagne">
              Our promise
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <ul className="space-y-6">
              {[
                "You set the boundaries. We respect every limit you communicate.",
                "Concept first. We develop direction together before any shoot.",
                "Professional crew. You work with experienced photographers, makeup, styling.",
                "Your body, your image. You own the final say on retouching and what's published.",
                "Fair compensation and usage rights.",
                "Full digital assets delivered on completion.",
              ].map((item, i) => (
                <li
                  key={i}
                  className="font-body text-lg text-admara-ivory/80 flex items-start gap-4 leading-relaxed"
                >
                  <span className="text-admara-champagne mt-1 flex-shrink-0 text-xl">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        <div>
          <ScrollReveal>
            <h2 className="font-display text-4xl font-light italic mb-12 text-admara-champagne">
              The casting process
            </h2>
          </ScrollReveal>

          <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {castingSteps.map((step, i) => (
              <ScrollItem key={step.number}>
                <div className="border border-admara-wine/30 p-6 hover:border-admara-champagne transition-colors">
                  <p className="font-caption text-xs tracking-widest uppercase text-admara-champagne mb-3">
                    Step {step.number}
                  </p>
                  <h3 className="font-display text-xl font-light italic mb-3">{step.title}</h3>
                  <p className="font-body text-sm text-admara-ivory/70">{step.description}</p>
                </div>
              </ScrollItem>
            ))}
          </ScrollStagger>
        </div>

        <ScrollReveal delay={0.2} className="text-center mt-16">
          <MagneticButton
            href="/contact?role=model"
            className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
          >
            Apply
          </MagneticButton>
        </ScrollReveal>
      </section>
    </>
  );
}
