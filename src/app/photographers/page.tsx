import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { MagneticButton } from "@/components/magnetic-button";

export const metadata: Metadata = {
  title: "Photographers",
  description: "Join ADMARA STUDIO as an elite photographer. Code of conduct and opportunity.",
};

export default function PhotographersPage() {
  return (
    <>
      <PageHero
        title="Photographers"
        subtitle="We work with directors who understand that desire is a craft, not a transaction."
      />

      <section className="py-24 px-6 bg-admara-black">
        <div className="max-w-4xl mx-auto space-y-16">
          <ScrollReveal>
            <div>
              <h2 className="font-display text-4xl font-light italic mb-6 text-admara-champagne">
                What we expect
              </h2>
              <ul className="space-y-4">
                {[
                  "Mastery of light. Your primary language is illumination—how to sculpt a face, reveal texture, and create mood through one source or a thousand.",
                  "Aesthetic conviction. You have a point of view. You know the difference between a beautiful photo and a memorable one.",
                  "Respect for the body. You understand that desire is suggested, never shown. The most powerful frame is the one the viewer completes in their mind.",
                  "Professionalism under pressure. Shoots are intimate. You set the tone—calm, focused, consensual.",
                  "Technical excellence. Post-production is half the craft. You understand color grading, retouching philosophy, and final delivery specs.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="font-body text-admara-ivory/80 flex items-start gap-4 leading-relaxed"
                  >
                    <span className="text-admara-champagne mt-1 flex-shrink-0">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="border-t border-admara-wine/30 pt-12">
              <h2 className="font-display text-4xl font-light italic mb-6 text-admara-champagne">
                What we offer
              </h2>
              <ul className="space-y-4">
                {[
                  "Access to our roster of models—elite creators, editorial talent, and emerging voices.",
                  "Full production support: location scouting, lighting gear, styling, catering.",
                  "Post-production pipeline with AI enhancement and batch processing.",
                  "Distribution across our channels (25K+ engaged followers, partnerships with luxury brands).",
                  "Fair licensing and royalty structure.",
                  "Mentorship and continued collaboration on signature projects.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="font-body text-admara-ivory/80 flex items-start gap-4 leading-relaxed"
                  >
                    <span className="text-admara-bronze mt-1 flex-shrink-0">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="text-center pt-8">
            <MagneticButton
              href="/contact?role=photographer"
              className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
            >
              Apply
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
