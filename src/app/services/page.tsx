import { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Photography, AI post-production, and creative direction services by ADMARA STUDIO.",
};

const services = [
  {
    title: "Glamour & Editorial Shoots",
    slug: "shoots",
    description:
      "High-end fashion, beauty, and editorial photography directed by industry veterans. We specialize in intimate, desire-driven imagery that tells a story.",
    details: [
      "Location and studio shoots",
      "Full creative direction and styling",
      "Model casting and management",
      "Professional retouching and color grading",
      "Concept development and mood boards",
    ],
  },
  {
    title: "AI Post-Production",
    slug: "ai",
    description:
      "Amplify your narrative with intelligent retouching, creative extensions, and conceptual variations powered by generative AI.",
    details: [
      "Intelligent skin retouching",
      "Creative concept variations",
      "Background and environment extensions",
      "Color grading and mood enhancement",
      "Batch processing for campaigns",
    ],
  },
  {
    title: "Creative Direction",
    slug: "direction",
    description:
      "Full concept development, mood boards, and art direction for fashion brands, beauty campaigns, and content creators.",
    details: [
      "Concept ideation and storyboarding",
      "Aesthetic and mood board development",
      "On-set direction and styling",
      "Creative strategy for content series",
      "Brand visual identity consultation",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        subtitle="From concept to final image, we deliver cinema-quality creative work across three disciplines."
      />

      <section className="py-24 px-6 bg-admara-black">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, i) => (
            <div key={service.slug} className={i % 2 === 1 ? "flex flex-col-reverse md:flex-row gap-12 items-center" : "flex flex-col md:flex-row gap-12 items-center"}>
              <ScrollReveal className="flex-1">
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <Image
                    src={`/images/services/${service.slug}-placeholder.svg`}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1} className="flex-1">
                <h3 className="font-display text-4xl font-light italic mb-6">{service.title}</h3>
                <p className="font-body text-lg text-admara-ivory/80 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="font-body text-admara-ivory/70 flex items-start gap-3">
                      <span className="text-admara-champagne mt-1">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
